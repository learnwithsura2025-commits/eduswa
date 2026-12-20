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

function normOwnerRole(v) {
  return String(v || "").toLowerCase() === "parent" ? "parent" : "student";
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
  return [...new Set([record.ownerEmail, record.studentEmail, record.parent1Email, record.parent2Email].filter(Boolean))];
}

function resolveRoleLabel(record, email) {
  if (record.studentEmail && record.studentEmail === email) return "Student";
  if (record.parent1Email && record.parent1Email === email) return "Parent 1";
  if (record.parent2Email && record.parent2Email === email) return "Parent 2";
  return record.ownerRole === "parent" ? "Parent 1" : "Student";
}

function normalizeRecordMembers(rec) {
  const ownerRole = normOwnerRole(rec.ownerRole);
  let studentEmail = normEmail(rec.studentEmail);
  let parent1Email = normEmail(rec.parent1Email);
  let parent2Email = normEmail(rec.parent2Email);
  if (ownerRole === "student") {
    studentEmail = rec.ownerEmail;
  } else {
    parent1Email = rec.ownerEmail;
  }
  return { ownerRole, studentEmail, parent1Email, parent2Email };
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
        ownerRole: "student",
        isOwner: true,
        role: "Student",
        members: { studentEmail: user.email, parent1Email: "", parent2Email: "" },
        workspace: null
      });
    }

    const m = normalizeRecordMembers(rec);
    const isOwner = rec.ownerEmail === user.email;
    const role = resolveRoleLabel({ ...rec, ...m }, user.email);
    return json({
      found: true,
      ownerEmail: rec.ownerEmail,
      ownerRole: m.ownerRole,
      isOwner,
      role,
      members: {
        studentEmail: m.studentEmail,
        parent1Email: m.parent1Email,
        parent2Email: m.parent2Email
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

    let ownerRole = existing ? normOwnerRole(existing.ownerRole) : "student";
    let studentEmail = existing ? normEmail(existing.studentEmail) : (ownerRole === "student" ? ownerEmail : "");
    let parent1Email = existing ? normEmail(existing.parent1Email) : (ownerRole === "parent" ? ownerEmail : "");
    let parent2Email = existing ? normEmail(existing.parent2Email) : "";

    // Only the owner can change their own role (Student vs Parent) and manage invited member Gmails
    if (isOwner && body.members && typeof body.members === "object") {
      const oldMembers = new Set([studentEmail, parent1Email, parent2Email].filter(e => e && e !== ownerEmail));
      ownerRole = normOwnerRole(body.members.ownerRole || ownerRole);

      let nextStudent = normEmail(body.members.studentEmail);
      let nextP1 = normEmail(body.members.parent1Email);
      let nextP2 = normEmail(body.members.parent2Email);

      if (ownerRole === "student") {
        studentEmail = ownerEmail;
        parent1Email = nextP1 === ownerEmail ? "" : nextP1;
        parent2Email = (nextP2 === ownerEmail || nextP2 === parent1Email) ? "" : nextP2;
      } else {
        parent1Email = ownerEmail;
        studentEmail = nextStudent === ownerEmail ? "" : nextStudent;
        parent2Email = (nextP2 === ownerEmail || nextP2 === studentEmail) ? "" : nextP2;
      }

      const newMembers = new Set([studentEmail, parent1Email, parent2Email].filter(e => e && e !== ownerEmail));

      // Remove old pointers that are no longer part of this family
      for (const oldMail of oldMembers) {
        if (!newMembers.has(oldMail)) {
          const ptr = await env.EDUSWA_KV.get("member:" + oldMail, { type: "json" });
          if (ptr && ptr.ownerEmail === ownerEmail) {
            await env.EDUSWA_KV.delete("member:" + oldMail);
          }
        }
      }
      // Write pointers for all active invited members
      for (const mail of newMembers) {
        await env.EDUSWA_KV.put("member:" + mail, JSON.stringify({ ownerEmail }));
      }
    }

    // Ensure owner pointer always exists
    await env.EDUSWA_KV.put("member:" + ownerEmail, JSON.stringify({ ownerEmail }));

    const nextWorkspace = (body.workspace && typeof body.workspace === "object")
      ? body.workspace
      : (existing ? existing.workspace : null);

    if (nextWorkspace && nextWorkspace.profile) {
      nextWorkspace.profile.ownerRole = ownerRole;
      nextWorkspace.profile.studentEmail = studentEmail;
      nextWorkspace.profile.parent1Email = parent1Email;
      nextWorkspace.profile.parent2Email = parent2Email;
    }

    const updated = {
      ownerEmail,
      ownerRole,
      studentEmail,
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
      ownerRole,
      isOwner,
      role: resolveRoleLabel(updated, user.email),
      members: { studentEmail, parent1Email, parent2Email },
      updatedAt: updated.updatedAt,
      updatedBy: updated.updatedBy,
      updatedByEmail: updated.updatedByEmail,
      version: updated.version
    });
  } catch (err) {
    return json({ error: "Server error saving workspace: " + String(err && err.message || err) }, 500);
  }
}
