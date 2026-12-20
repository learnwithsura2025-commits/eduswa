// EduSwa Shared Family Workspace API (Cloudflare Pages Function + KV)
// Binding required in Cloudflare Pages: EDUSWA_KV (KV Namespace)
// Optional env var: GOOGLE_CLIENT_ID (defaults to EduSwa GIS Client ID)

const DEFAULT_CLIENT_ID = "1014874183222-ucq35vhmes2bab8bpi9hmo76g9mj1kgl.apps.googleusercontent.com";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function normEmail(v) {
  const s = String(v || "").trim().toLowerCase();
  if (!s) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return "";
  return s;
}

async function verifyGoogleToken(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) return { error: "Missing Authorization Bearer token", status: 401 };
  const idToken = match[1].trim();
  if (!idToken) return { error: "Empty token", status: 401 };

  const expectedAud = (env && env.GOOGLE_CLIENT_ID) ? String(env.GOOGLE_CLIENT_ID).trim() : DEFAULT_CLIENT_ID;
  const resp = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken));
  if (!resp.ok) return { error: "Google token invalid or expired. Please sign in again.", status: 401 };

  const info = await resp.json();
  if (expectedAud && info.aud !== expectedAud) {
    return { error: "Token audience mismatch", status: 401 };
  }
  if (String(info.email_verified) !== "true") {
    return { error: "Google email is not verified", status: 403 };
  }
  const nowSec = Math.floor(Date.now() / 1000);
  if (info.exp && Number(info.exp) < nowSec) {
    return { error: "Google session expired. Please sign in again.", status: 401 };
  }
  const email = normEmail(info.email);
  if (!email) return { error: "No valid email in token", status: 401 };

  return {
    email,
    name: String(info.name || email.split("@")[0])
  };
}

function allowedEmails(record) {
  return [record.ownerEmail, record.parent1Email, record.parent2Email].filter(Boolean);
}

async function resolveFamilyForUser(kv, callerEmail) {
  const pointer = await kv.get("member:" + callerEmail, { type: "json" });
  if (pointer && pointer.ownerEmail) {
    const ownerRec = await kv.get("family:" + pointer.ownerEmail, { type: "json" });
    if (ownerRec && allowedEmails(ownerRec).includes(callerEmail)) {
      return ownerRec;
    }
  }
  const ownRec = await kv.get("family:" + callerEmail, { type: "json" });
  return ownRec || null;
}

export async function onRequestGet({ request, env }) {
  try {
    if (!env || !env.EDUSWA_KV) {
      return json({ error: "EDUSWA_KV binding is not configured on Cloudflare Pages yet." }, 503);
    }
    const user = await verifyGoogleToken(request, env);
    if (user.error) return json({ error: user.error }, user.status);

    const rec = await resolveFamilyForUser(env.EDUSWA_KV, user.email);
    if (!rec) {
      return json({
        found: false,
        ownerEmail: user.email,
        isOwner: true,
        role: "owner",
        members: { studentEmail: user.email, parent1Email: "", parent2Email: "" },
        workspace: null
      });
    }

    const isOwner = rec.ownerEmail === user.email;
    const role = isOwner ? "owner" : (rec.parent1Email === user.email ? "parent1" : "parent2");
    return json({
      found: true,
      ownerEmail: rec.ownerEmail,
      isOwner,
      role,
      members: {
        studentEmail: rec.ownerEmail,
        parent1Email: rec.parent1Email || "",
        parent2Email: rec.parent2Email || ""
      },
      updatedAt: rec.updatedAt || null,
      updatedBy: rec.updatedBy || "",
      updatedByEmail: rec.updatedByEmail || "",
      version: rec.version || 1,
      workspace: rec.workspace || null
    });
  } catch (err) {
    return json({ error: "Server error reading workspace: " + String(err && err.message || err) }, 500);
  }
}

export async function onRequestPut({ request, env }) {
  try {
    if (!env || !env.EDUSWA_KV) {
      return json({ error: "EDUSWA_KV binding is not configured on Cloudflare Pages yet." }, 503);
    }
    const user = await verifyGoogleToken(request, env);
    if (user.error) return json({ error: user.error }, user.status);

    let body;
    try {
      body = await request.json();
    } catch (_) {
      return json({ error: "Invalid JSON body" }, 400);
    }

    const existing = await resolveFamilyForUser(env.EDUSWA_KV, user.email);
    const ownerEmail = existing ? existing.ownerEmail : user.email;
    const isOwner = ownerEmail === user.email;

    let parent1Email = existing ? (existing.parent1Email || "") : "";
    let parent2Email = existing ? (existing.parent2Email || "") : "";

    // Only the owner can add/change Parent 1 & Parent 2 Gmail access
    if (isOwner && body.members && typeof body.members === "object") {
      const nextP1 = normEmail(body.members.parent1Email);
      const nextP2 = normEmail(body.members.parent2Email);

      // Clean up old pointers if removed/changed
      for (const oldMail of [parent1Email, parent2Email]) {
        if (oldMail && oldMail !== ownerEmail && oldMail !== nextP1 && oldMail !== nextP2) {
          const ptr = await env.EDUSWA_KV.get("member:" + oldMail, { type: "json" });
          if (ptr && ptr.ownerEmail === ownerEmail) {
            await env.EDUSWA_KV.delete("member:" + oldMail);
          }
        }
      }

      parent1Email = nextP1 === ownerEmail ? "" : nextP1;
      parent2Email = nextP2 === ownerEmail || nextP2 === parent1Email ? "" : nextP2;

      if (parent1Email) {
        await env.EDUSWA_KV.put("member:" + parent1Email, JSON.stringify({ ownerEmail }));
      }
      if (parent2Email) {
        await env.EDUSWA_KV.put("member:" + parent2Email, JSON.stringify({ ownerEmail }));
      }
    }

    // Ensure owner pointer always exists
    await env.EDUSWA_KV.put("member:" + ownerEmail, JSON.stringify({ ownerEmail }));

    const nextWorkspace = (body.workspace && typeof body.workspace === "object")
      ? body.workspace
      : (existing ? existing.workspace : null);

    // Keep Parent emails mirrored inside profile for convenience
    if (nextWorkspace && nextWorkspace.profile) {
      nextWorkspace.profile.parent1Email = parent1Email;
      nextWorkspace.profile.parent2Email = parent2Email;
    }

    const updated = {
      ownerEmail,
      parent1Email,
      parent2Email,
      updatedAt: new Date().toISOString(),
      updatedBy: user.name,
      updatedByEmail: user.email,
      version: ((existing && existing.version) || 0) + 1,
      workspace: nextWorkspace
    };

    await env.EDUSWA_KV.put("family:" + ownerEmail, JSON.stringify(updated));

    return json({
      ok: true,
      ownerEmail,
      isOwner,
      role: isOwner ? "owner" : (parent1Email === user.email ? "parent1" : "parent2"),
      members: {
        studentEmail: ownerEmail,
        parent1Email,
        parent2Email
      },
      updatedAt: updated.updatedAt,
      updatedBy: updated.updatedBy,
      updatedByEmail: updated.updatedByEmail,
      version: updated.version
    });
  } catch (err) {
    return json({ error: "Server error saving workspace: " + String(err && err.message || err) }, 500);
  }
}
