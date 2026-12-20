// TNEA College Data Container
// INSTRUCTIONS:
// 1. Copy your FULL list of 3000+ colleges (from your spreadsheet/text file).
// 2. Paste it between the backticks (`) below, replacing the example data.
// 3. Ensure the format matches: BC  OC  MBC  SC  ST  Dept  Name  Code (Tab Separated)

const tnea_raw_data = `
Colleges Ranked By 2024 BC Cutoff
BC Cutoff	OC Cutoff	MBC Cutoff	SC Cutoff	ST Cutoff	Department	College Name	Councelling Code
199.5	200	199.5	197.5	191.5	COMPUTER SCIENCE AND ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
199	199.5	199	195.5		COMPUTER SCIENCE AND ENGINEERING (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
199	199.5	198.5	197		ELECTRONICS AND COMMUNICATION ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
198.5	198.5	197.5	194	180.5	ELECTRONICS AND COMMUNICATION ENGINEERING (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
198.5	199	197.5	195.5	194	COMPUTER SCIENCE AND ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
198	198.5	197.5	193.5	193	INFORMATION TECHNOLOGY (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
198	198.5	196.5	188.5		COMPUTER SCIENCE AND ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
198	198.5	196	190	181.5	ELECTRONICS AND COMMUNICATION ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
197.5	198	197	193.5		ARTIFICIAL INTELLIGENCE AND DATA SCIENCE (SS)	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
197.5	198	197	193	186.5	COMPUTER SCIENCE AND ENGINEERING (SS)	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
197.5	198	197	193.5	193.5	ELECTRONICS AND COMMUNICATION ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
197.5	198.5	196.5	191.5	178	COMPUTER SCIENCE AND ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
197	197.5	196.5	192	182.5	ELECTRONICS AND COMMUNICATION ENGINEERING (SS)	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
196.5	197.5	196	192.5	190	ELECTRICAL AND ELECTRONICS ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
196.5	197	195.5	191	164	Electronics Engineering (VLSI Design and Technology) (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
196.5	197.245	196.5	191.5	188.5	INFORMATION TECHNOLOGY (SS)	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
196.5	197	195.5	189.5		INFORMATION TECHNOLOGY	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
196.5	197	195.5	187.5		Computer Science and Engineering (Artificial Intelligence and Machine Learning) (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
196.5	197	195	187.5	176.5	ELECTRONICS AND COMMUNICATION ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
196.5	197.5	195	188.5	184	INFORMATION TECHNOLOGY (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
196	197	195	189	170.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
196	196	195	185.5	173.5	COMPUTER SCIENCE AND ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
196	197	195.5	191	186	COMPUTER SCIENCE AND ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
195.5	196	194.5	186.5	168	ELECTRICAL AND ELECTRONICS ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
195.5	196	194.5	187		ELECTRONICS AND COMMUNICATION ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
195.5	196.5	195	188		COMPUTER SCIENCE AND ENGINEERING	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
195	196	194.5	187.5	163	ELECTRONICS AND INSTRUMENTATION ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
195	195.5	193	185		ARTIFICIAL INTELLIGENCE AND DATA SCIENCE (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
195	195.5	194.5	185.5	180.5	INFORMATION TECHNOLOGY (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
195	195.5	193	187.5	175.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
194.5	195.5	193.5	187		ROBOTICS AND AUTOMATION (SS)	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
194.5	195	192.5	182	168.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
194.5	196	195	188.545		COMPUTER SCIENCE AND ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
194.5	196	193.5	181.5	171	COMPUTER SCIENCE AND ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
194	195	192.5	183		M.Tech. Computer Science and Engineering (Integrated 5 years)	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
194	195.5	193.5	187	189.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
194	195	193.5	185		ELECTRONICS AND COMMUNICATION ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
194	195	192.5	181.5	163	ELECTRONICS AND COMMUNICATION ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
193.5	196	194	191.5	168	AERONAUTICAL ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
193.5	195	193	186.5	190.5	INFORMATION TECHNOLOGY	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
193.5	195	192.5	184.5	168	Artificial Intelligence and Data Science	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
193	194.5	192	182	166	COMPUTER SCIENCE AND ENGINEERING (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
192.5	194.5	192.5	187	184.5	MECHANICAL ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
192.5	193.5	192	180		ELECTRICAL AND ELECTRONICS ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
192.5	194	191	177.5	171	COMPUTER SCIENCE AND ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
192	195	193	182.5		BIO MEDICAL ENGINEERING (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
192	195	193.5	186		CIVIL ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
192	194	190	177		ROBOTICS AND AUTOMATION (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
192	193	191	180.5	155.5	ELECTRONICS AND COMMUNICATION ENGINEERING (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
192	194	191	190		CHEMICAL AND ELECTRO CHEMICAL ENGINEERING (SS)	Central Electrochemical Research Institute CECRI) Karaikudi Sivagangai District 630006	5012
191.5	192.5	189.5	176.5		Artificial Intelligence and Data Science	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
191.5	193	190	172	140	ELECTRONICS AND COMMUNICATION ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
191.5	192.5	189.5	175	168.5	INFORMATION TECHNOLOGY	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
191.5	193	190.5	179	161	Computer Science and Engineering (Artificial Intelligence and Machine Learning) (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
191.5	193.5	189.5	179.5	157.5	INFORMATION TECHNOLOGY (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
191	194	188.5	172	140	COMPUTER SCIENCE AND ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
191	193	190	187	185.5	COMPUTER SCIENCE AND ENGINEERING	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
191	192.5	191	180.57		ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
191	193	190	179.5	181	MECHANICAL ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
191	193	188.5	175.5		ELECTRICAL AND ELECTRONICS ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
191	193	191.5	181	169	COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
191	192.5	190.5	179.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
190.5	192.5	189.5	181.5	159	CHEMICAL ENGINEERING	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
190.5	192	189.5	175.5	159.5	MECHANICAL ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
190.5	193	189	176	143.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
190.5	192	188.5	185		Artificial Intelligence and Data Science	Prince Dr. K. Vasudevan College of Engineering and Technology, Medavakkam-Mambakkam Road, Ponmar, Chennai-600127.	1442
190.5	192	189.5	176.5		ELECTRICAL AND ELECTRONICS ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
190	191	187.5	170	128	INFORMATION TECHNOLOGY	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
190	191.5	187.5	177		CIVIL ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
190	191.5	190.5	177.5	169	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
190	192	188	169.5	160.5	COMPUTER SCIENCE AND ENGINEERING	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
190	191.5	187	175	140.5	Computer Science and Business System (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
190	190.5	187	174.5		ELECTRICAL AND ELECTRONICS ENGINEERING (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
189.5	191.5	187	176.5	140	Artificial Intelligence and Data Science	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
189.5	191	188.5	180	121	INSTRUMENTATION AND CONTROL ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
189.5	190	188	175.5		MECHANICAL ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
189	191.5	187.5	179.5		AUTOMOBILE ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
189	191	187	167		BIO MEDICAL ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
189	190.5	186.5	171.5	142.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
189	190	187.5	170.5	138.5	COMPUTER SCIENCE AND BUSSINESS SYSTEM	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
189	190.5	186.5	174		Computer Science and Engineering (Cyber Security)	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
189	191	189	175.5		COMPUTER SCIENCE AND ENGINEERING	Alagappa Chettair Government College of Engineering and Technology (Autonomous) Karaikudi Sivagangai District 630004	5901
188.5	189.5	187	170		Electronics and Communication (Advanced Communication Technology)	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
188.5	192	188	121		INFORMATION TECHNOLOGY	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
188.5	190	184.5	170.5		ELECTRICAL AND ELECTRONICS (SANDWICH) (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
188.5	190	187	167.5	144	Artificial Intelligence and Data Science	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
188.5	190	186	162.5	149	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
188	191	186	177		GEO INFORMATICS	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
188	192	189	174		INDUSTRIAL BIO TECHNOLOGY	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
188	191.5	185.5	169	159.5	COMPUTER SCIENCE AND ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
188	190.5	186	169	153	COMPUTER SCIENCE AND ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
188	189	185.5	166.26		Electronics Engineering (VLSI Design and Technology)	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
188	190.5	189	173.5	160	ELECTRONICS AND INSTRUMENTATION ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
188	190	185.5	162	144	ELECTRICAL AND ELECTRONICS ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
188	189.5	186	160.5	149.5	INFORMATION TECHNOLOGY	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
188	191	181	156	155	COMPUTER SCIENCE AND ENGINEERING	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
188	192	186	183	154.5	COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering Tirunelveli District 627007	4974
188	189.5	188	178.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Alagappa Chettair Government College of Engineering and Technology (Autonomous) Karaikudi Sivagangai District 630004	5901
187.5	190.5	187.5	168.5	158	CHEMICAL ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
187.5	189	185	167.92	124	ELECTRICAL AND ELECTRONICS ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
187.5	192.5	184	163.5		BIO TECHNOLOGY (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
187.5	188.5	184.5	160	137.5	Computer Science and Engineering (Cyber Security)	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
187	190	186	177	148.5	CHEMICAL ENGINEERING (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
187	190.5	182	179.5		INDUSTRIAL BIO TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
186.5	191.5	189.5	181		MINING ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
186.5	187.5	184	160.5	125.5	INFORMATION TECHNOLOGY	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
186.5	190	183	161	178.5	BIO MEDICAL ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
186.5	188	179.5	142.5		INFORMATION TECHNOLOGY	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
186.5	190	183	163	148	COMPUTER SCIENCE AND ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
186.5	188	181.5	156		MECHATRONICS (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
186	190.5	185	176.5	167	INDUSTRIAL ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
186	189.5	185	175		MATERIAL SCIENCE AND ENGINEERING (SS)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
186	188.5	182.5	168	132.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
186	188.5	183	167.5	161	INFORMATION TECHNOLOGY	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
186	187.5	185	165.5		Mechatronics Engineering	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
186	188.5	186	173		ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
186	190.5	186.5	160.5	158.5	Artificial Intelligence and Data Science	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
186	187.5	183.5	156.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
186	188	184	169		MECHANICAL ENGINEERING	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
185.5	187	183	163		Artificial Intelligence and Data Science	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
185.5	188	181.5	164.5	128.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
185.5	188	182.5	170		MECHANICAL ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
185.5	189	184	160		COMPUTER SCIENCE AND ENGINEERING	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
185.5	187.5	180	155.5	158	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
185	188	182	168.5	156.5	Artificial Intelligence and Data Science	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
185	188.5	183	166.5		CIVIL ENGINEERING	Sri Sivasubramaniya Nadar College of Engineering (Autonomous), Rajiv Gandhi Salai (OMR), Kalavakkam,Kanchipuram District-603110.	1315
185	189	182.5	173	179	CHEMICAL ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
185	189	184	171.5		MECHANICAL ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
185	188	184	159		INSTRUMENTATION AND CONTROL ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
185	188.5	184	173.5	154	COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
185	186	183	152.5		COMPUTER SCIENCE AND DESIGN	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
184.5	187	181	165.5	156.5	Computer Science and Engineering (Cyber Security)	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
184.5	188	185	169		BIO MEDICAL ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
184.5	189	184.5	173.5	108	COMPUTER SCIENCE AND ENGINEERING	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
184.5	188	179.5	160.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
184.5	187	181	146.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
184.5	187	180.5	163.5	157	Artificial Intelligence and Data Science	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
184.5	186.5	179	158		ELECTRONICS AND COMMUNICATION ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
184	188.585	184.5	175	168.5	MANUFACTURING ENGINEERING	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
184	188	183	167.5		COMPUTER SCIENCE AND ENGINEERING	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
184	188.3333333	181	158.5	143.5	COMPUTER SCIENCE AND ENGINEERING	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
184	187.5	179	163		ELECTRONICS AND COMMUNICATION ENGINEERING	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
184	187	182.5	175		CIVIL ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
184	187	182	173		PRODUCTION ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
184	187.5	182.5	142.5	112	COMPUTER SCIENCE AND ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
184	187.5	179	149	130.5	Artificial Intelligence and Data Science	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
184	186	179	155.5	178.5	INFORMATION TECHNOLOGY	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
183.5	188.5	183	178.5		PRODUCTION ENGINEERING	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
183.5	185.5	180.5	161.5		Artificial Intelligence and Machine Learning	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
183.5	186	179.5	173		CHEMICAL ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
183.5	187	177.5	140.5	155.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
183.5	187.5	180.5	170.5	161	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering Tirunelveli District 627007	4974
183	185.5	180.5	155.5	126.5	COMPUTER SCIENCE AND BUSSINESS SYSTEM	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
183	186	182.5	170.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
183	187	184	173.5	151	CIVIL ENGINEERING	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
182.5	187.5	183.5	174	164	COMPUTER SCIENCE AND ENGINEERING	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
182.5	185	182	144	138.5	INFORMATION TECHNOLOGY	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
182.5	184	182	152.5	129	Computer Science and Engineering (Cyber Security)	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
182.5	185.5	179	151.5	114	M.Tech. Computer Science and Engineering (Integrated 5 years)	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
182.5	184	182.5	157.5		Artificial Intelligence and Data Science	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
182.5	184.5	178	159	140	MECHANICAL ENGINEERING (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
182.5	186	173	139.5		COMPUTER SCIENCE AND ENGINEERING	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
182	184.5	177.5	163.5	106	INFORMATION TECHNOLOGY	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
182	185.5	182	176.5	136	Artificial Intelligence and Data Science	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
182	184.5	181	171		INFORMATION TECHNOLOGY	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
182	186	179	168.5		MECHANICAL ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
182	184.5	179.5	164.5		MECHANICAL ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
182	184	176	135.5	134	INFORMATION TECHNOLOGY	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
182	185.5	175	139	146	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
182	185	177.5	163	161.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Alagappa Chettair Government College of Engineering and Technology (Autonomous) Karaikudi Sivagangai District 630004	5901
181.89	184	179.745	164.775	123.5	MECHANICAL ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
181.5	185.5	180	152.5		Artificial Intelligence and Data Science	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
181.5	184.5	175.5	162	139	ELECTRONICS AND COMMUNICATION ENGINEERING	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
181.5	182.5	179	157		COMPUTER SCIENCE AND DESIGN	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
181.5	183	179	157.5		PRODUCTION ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
181.5	189	181	176		Artificial Intelligence and Data Science	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
181.5	187	184	167		COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering (Autonomous) Bargur Krishnagiri District 635104	2603
181.5	184	176	136	119	ELECTRONICS AND COMMUNICATION ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
181.5	186	176	151	143.5	BIO TECHNOLOGY	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
181.5	185	177	150	127	COMPUTER SCIENCE AND ENGINEERING	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
181.5	183	178	152.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
181	182.5	178	157		ELECTRICAL AND ELECTRONICS ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
181	183.5	182	162.965		CIVIL ENGINEERING	Chennai Institute of Technology (Autonomous) Puduper Village Nandambakkam Post Kundrathur Chennai 600069	1399
181	186	178.5	160.5	107	COMPUTER SCIENCE AND ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
181	185	177	154.5	105.5	Artificial Intelligence and Data Science	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
181	183.5	175.5	132	118	Artificial Intelligence and Data Science	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
181	184	180	171		ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
181	187.5	182	176		INFORMATION TECHNOLOGY	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
181	183	180	151	124.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
181	184	175.5	139		Computer Science and Engineering (Cyber Security)	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
181	182	177	147.5		ELECTRICAL AND ELECTRONICS ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
180.5	184.5	177	154.5	104.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
180.5	185	176.5	135.5		COMPUTER SCIENCE AND ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
180.5	183	175.5	144.5	135	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
180.5	182.5	174.5	144		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
180	184.5	180	171.5		FOOD TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
180	182	171.5	144		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
180	182.5	173	166		AUTOMOBILE ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
180	184	177.5	162	144	MECHANICAL ENGINEERING (SANDWICH) (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
180	186.5	173.5	145.5		AERONAUTICAL ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
180	184	177	151.5	153.5	Artificial Intelligence and Data Science	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
180	181	176.5	138.5	152	COMPUTER AND COMMUNICATION ENGINEERING	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
180	184	168.5	144		COMPUTER SCIENCE AND ENGINEERING	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
179.5	187.5	179	163.5	158.5	MECHANICAL ENGINEERING (TAMIL MEDIUM)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
179.5	182.5	175	157		COMPUTER SCIENCE AND BUSSINESS SYSTEM	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
179.5	183.5	181	173		METALLURGICAL ENGINEERING	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
179.5	184.5	181	173.5		CIVIL ENGINEERING	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
179.5	184.5	173.5	145		Mechatronics Engineering	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
179.5	184.5	177	148.5	117.5	COMPUTER SCIENCE AND ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
179.5	181.5	176.5	146		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
179.5	182	176	144		Computer Science and Engineering (Cyber Security)	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
179.5	182	177.5	145	158	COMPUTER SCIENCE AND ENGINEERING	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
179.5	182.5	177.5	163		ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering Tirunelveli District 627007	4974
179	188.405	181.5	167		CIVIL ENGINEERING (TAMIL MEDIUM)	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
179	187	179	167		B.Plan	School of Architecture and Planning Anna University Chennai 600025	3
179	183	179	170	150.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
179	180.5	175	131.5		Artificial Intelligence and Machine Learning	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
179	181	175.5	135.5	104	COMPUTER SCIENCE AND BUSSINESS SYSTEM	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
179	182	173.5	128.5	133.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
179	183.5	174.5	146.5		Artificial Intelligence and Data Science	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
179	181	177	149.5	126	INFORMATION TECHNOLOGY	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
178.5	182	176.5	142.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
178.5	183	177	153		COMPUTER AND COMMUNICATION ENGINEERING	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
178.5	184.5	179	161	166	COMPUTER SCIENCE AND ENGINEERING	Thanthai Periyar Government Institute of Technology Bagayam Vellore District 632002	1516
178.5	181	173	133	111.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
178.5	179	174.5	139.5		Computer Science and Engineering (Internet of Things)	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
178.5	180.5	176.5	142.5		INFORMATION TECHNOLOGY	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
178	185.5	179.5	174.5	164	PETROLEUM ENGINEERING AND TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
178	181.5	169.5	143		Computer Science and Engineering (Cyber Security)	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
178	183.5	175.5	156		COMPUTER SCIENCE AND ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
178	183	179.5	170.5		CIVIL ENGINEERING (SS)	Coimbatore Institute of Technology (Autonomous) Civil Aerodrome Post Coimbatore District 641014	2007
178	182	179	162	154	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering (Autonomous) Bargur Krishnagiri District 635104	2603
178	181.5	174	129		Artificial Intelligence and Data Science	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
178	180	174.5	130	136	INFORMATION TECHNOLOGY	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
178	181	174	154	134.5	MECHANICAL ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
178	179	174.5	146.5		INFORMATION TECHNOLOGY	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
178	184.5	180	174	133	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
178	186.075	171.5	131		COMPUTER SCIENCE AND ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
177.5	185	176.5	150.5	151.5	COMPUTER SCIENCE AND ENGINEERING	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
177.5	182.5	172	149.5	116.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
177.5	183.5	170	120.5		COMPUTER SCIENCE AND ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
177.5	178.5	173	125.5		Artificial Intelligence and Machine Learning	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
177.5	179	172.5	139.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
177.5	185	178.5	164.5		COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering Srirangam Sethurappatti Tiruchirappalli District 620012	3465
177	179.5	170.5	143.5		ROBOTICS AND AUTOMATION	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
177	185	171	142	117	COMPUTER SCIENCE AND ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
177	181	176	157.5		METALLURGICAL ENGINEERING (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
177	180	169	117.5		INFORMATION TECHNOLOGY	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
177	181.5	168	137		ELECTRONICS AND COMMUNICATION ENGINEERING	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
177	179.5	170	126.5		INFORMATION TECHNOLOGY	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
177	181.5	175	151	120.5	CIVIL ENGINEERING (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
177	181.5	162	123.5		COMPUTER SCIENCE AND ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
176.5	184.5	173	167	167.5	PRINTING & PACKING TECHNOLOGY	University Departments of Anna University Chennai - CEG Campus Sardar Patel Road Guindy Chennai 600 025	1
176.5	181	174	150		COMPUTER SCIENCE AND ENGINEERING	R.M.D. Engineering College (Autonomous), R.S.M. Nagar, Gummidipoondi Taluk, Kavaraipettai, Thiruvallur-601206.	1112
176.5	179	172.5	151		Computer Science and Engineering (Cyber Security)	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
176.5	181.5	174	131.5		Electronics Engineering (VLSI Design and Technology)	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
176.5	179	167	128	125	ELECTRICAL AND ELECTRONICS ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
176.5	179	170	122		Artificial Intelligence and Data Science	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
176.5	181.5	169	144		COMPUTER SCIENCE AND ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
176	185	179	164.5		PHARMACEUTICAL TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
176	180.5	170.5	145.5		Electronics and Communication (Advanced Communication Technology)	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
176	181	174	154		Artificial Intelligence and Data Science	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
176	181	174.5	147		INFORMATION TECHNOLOGY	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
176	181	175.5	155.5		CIVIL ENGINEERING	PSG Institute of Technology and Applied Research, Avinashi Road,Neelambur, Sulur,Coimbatore -641062.	2377
176	181	173.5	137.5	145.5	COMPUTER SCIENCE AND ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
176	178.5	169	129.5	112	ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
176	180.5	168	138		Artificial Intelligence and Data Science	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
176	178.5	162	116.5		INFORMATION TECHNOLOGY	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
175.5	176.5	169.5	127		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
175.5	179.5	170	84	118	ELECTRONICS AND COMMUNICATION ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
175.5	177.5	169.5	108.5		COMPUTER SCIENCE AND DESIGN	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
175.5	180	168.5	120.5	88.5	COMPUTER SCIENCE AND ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
175.5	179.5	161	128.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
175.5	181	162.5	124.5		Artificial Intelligence and Data Science	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
175	178	174	139		COMPUTER SCIENCE AND DESIGN	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
175	180.5	171.3333333	146.5	115	Artificial Intelligence and Data Science	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
175	179.5	169	142.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
175	181.5	167.5	138		ELECTRONICS AND COMMUNICATION ENGINEERING	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
175	178.5	170.5	142.5		COMPUTER SCIENCE AND ENGINEERING	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
175	182.5	174.5	173	157	CIVIL ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
174.5	179	168	142	124	INFORMATION TECHNOLOGY	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
174.5	178.5	171.5	148	114.5	INFORMATION TECHNOLOGY	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
174.5	179	168.5	141.5	122	INFORMATION TECHNOLOGY	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
174.5	182	177	158		COMPUTER SCIENCE AND ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
174.5	178.5	158	147.5		TEXTILE TECHNOLOGY	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
174.5	178	172	161		Electronics Engineering (VLSI Design and Technology)	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
174.5	176.5	167.5	120.5		Computer Science and Engineering (Cyber Security)	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
174.5	177	164.5	141.5	154.5	CIVIL ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
174.5	177.5	163.5	133		M.Tech. Computer Science and Engineering (Integrated 5 years)	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
174	177	167.5	143		ELECTRONICS AND COMMUNICATION ENGINEERING	R.M.D. Engineering College (Autonomous), R.S.M. Nagar, Gummidipoondi Taluk, Kavaraipettai, Thiruvallur-601206.	1112
174	179.5	173	156		Mechatronics Engineering	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
174	178.5	170	153.5	112	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
174	179	172	144	122.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
174	179	175	154.5		Computer Science and Engineering (Cyber Security)	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
174	175.5	166	118		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
174	176.5	165.5	106.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
174	177.5	166.5	135.5	119	Mechatronics Engineering	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
174	178	172	156.5	139.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering Srirangam Sethurappatti Tiruchirappalli District 620012	3465
174	177	163.5	130		INFORMATION TECHNOLOGY	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
174	179	169	159		COMPUTER SCIENCE AND ENGINEERING	Anna University Regional Campus - Madurai Kanyakumari National Highway Keelakuilkudi Madurai District 625019	5010
173.5	181.33	171.5	165		RUBBER AND PLASTIC TECHNOLOGY	University Departments of Anna University Chennai - MIT Campus Chrompet Tambaram Taluk Chengalpattu District 600 044	4
173.5	179.5	165	164	133	COMPUTER SCIENCE AND ENGINEERING	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
173.5	179	168.5	145.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
173.5	179.5	169	157	175.5	INDUSTRIAL BIO TECHNOLOGY	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
173.5	187	151.5	127		ELECTRONICS AND COMMUNICATION ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
173.5	178.5	160.5	84		ELECTRONICS AND COMMUNICATION ENGINEERING	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
173.5	176.5	154	121.5		Computer Science and Engineering (Cyber Security)	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
173	175.5	165.275	137.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	R.M.D. Engineering College (Autonomous), R.S.M. Nagar, Gummidipoondi Taluk, Kavaraipettai, Thiruvallur-601206.	1112
173	177.5	170	139		INFORMATION TECHNOLOGY	R.M.D. Engineering College (Autonomous), R.S.M. Nagar, Gummidipoondi Taluk, Kavaraipettai, Thiruvallur-601206.	1112
173	176	167.5	141		Computer Science and Engineering (Cyber Security)	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
173	176.5	168.5	147	124	PRODUCTION ENGINEERING (SANDWICH) (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
173	176.5	166.5	133		AUTOMOBILE ENGINEERING	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
173	176	170.5	133	100	ELECTRONICS AND COMMUNICATION ENGINEERING	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
173	180.5	168	128.5		Artificial Intelligence and Data Science	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
173	181.5	166.5	102.5		Artificial Intelligence and Data Science	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
172.5	177	167	140	132	Artificial Intelligence and Machine Learning	R.M.D. Engineering College (Autonomous), R.S.M. Nagar, Gummidipoondi Taluk, Kavaraipettai, Thiruvallur-601206.	1112
172.5	178.545	167	140.5	138.5	Artificial Intelligence and Data Science	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
172.5	176.5	171	133.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
172.5	179.5	171.5	153		ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
172.5	177	165.5	133.5	136	MECHANICAL ENGINEERING	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
172.5	177	164.5	120		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
172.5	174.5	166.5	97	94	INFORMATION TECHNOLOGY	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
172.5	178.5	166	137		MECHANICAL ENGINEERING	Sri Eshwar College of Engineering (Autonomous), Kondampatti Post, Vadasithur Via, Coimbatore-641202.	2739
172.5	180.5	165.5	126	122	COMPUTER SCIENCE AND ENGINEERING	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
172.5	177.5	165	136		Mechatronics Engineering	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
172.5	181.5	173.5	167.5	140.5	INFORMATION TECHNOLOGY	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
172.5	178.5	170.5	160.5	152.5	COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering Gandarvakottai Road Sengipatti Thanjavur District 613402	3464
172.5	182.5	177	171.5		Artificial Intelligence and Data Science	Anna University Regional Campus - Tirunelveli Trivandrum Road Palayamkottai Tirunelveli District 627007	4020
172.5	177	161	118.5		Artificial Intelligence and Data Science	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
172.5	176	162.5	120.5		Artificial Intelligence and Data Science	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
172	179.5	172	150.5	150	Artificial Intelligence and Data Science	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
172	178.5	173.5	151.5	166	ELECTRONICS AND COMMUNICATION ENGINEERING	Thanthai Periyar Government Institute of Technology Bagayam Vellore District 632002	1516
172	178.5	168.5	157.5	176	PRODUCTION ENGINEERING	Government College of Technology (Autonomous) Thadagam Road Coimbatore District 641013	2005
172	176.5	166	156.5	172.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
172	177.5	170	122.5	124	Artificial Intelligence and Data Science	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
172	179	169.5	137	150	ELECTRICAL AND ELECTRONICS ENGINEERING	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
172	181.5	173	126.5		Electronics Engineering (VLSI Design and Technology)	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
172	175.5	164.5	119.5		Computer Science and Engineering (Cyber Security)	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
172	179	170	161.5	134	CIVIL ENGINEERING	Alagappa Chettair Government College of Engineering and Technology (Autonomous) Karaikudi Sivagangai District 630004	5901
171.5	173.5	169.5	146		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
171.5	176.5	166.5	135.5	105.5	Artificial Intelligence and Data Science	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
171.5	174.5	165.5	141.5		Computer Science and Engineering (Cyber Security)	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
171.5	176	169.5	151.5		INFORMATION TECHNOLOGY	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
171.5	174	162.5	163.5		MECHANICAL ENGINEERING	Loyola-ICAM College of Engineering and Technology, Loyola College Campus, Chennai-600034.	1450
171.5	179.5	173.5	156		COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering Chettikkarai Post Dharmapuri District 635704	2369
171.5	177.5	161.5	107.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
171.5	180	163.5	121		INFORMATION TECHNOLOGY	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
171.5	178.5	172.5	164.5	112.5	ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
171.5	180	166.5	161.5		COMPUTER SCIENCE AND ENGINEERING	Anna University Regional Campus - Tirunelveli Trivandrum Road Palayamkottai Tirunelveli District 627007	4020
171	179.5	170.5	140.5		ELECTRICAL AND ELECTRONICS ENGINEERING	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
171	177	170	139.5		Electronics Engineering (VLSI Design and Technology)	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
171	175.5	165.5	141.5	126.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
171	174.5	168	150.5	130.5	Artificial Intelligence and Data Science	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
171	174.5	168	142.5	114	INFORMATION TECHNOLOGY	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
171	177.5	168.5	140.5		Computer Science and Engineering (Internet of Things)	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
171	176.5	169	158.5	157	ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering (Autonomous) Bargur Krishnagiri District 635104	2603
171	175	170.5	126.5	134.5	INFORMATION TECHNOLOGY	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
171	176.5	160	121.5		Computer Science and Engineering (Cyber Security)	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
171	177	169	155	149.85	COMPUTER SCIENCE AND ENGINEERING	Government College of Engineering Melachokkanathapuram Bodinayakkanur Theni District 625582	5009
170.5	175	166	139.5		Computer Science and Engineering (Internet of Things)	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
170.5	176	157.5	133.5	110	FASHION TECHNOLOGY (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
170.5	177.5	164	151		METALLURGICAL ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
170.5	175.5	159	100.5	130	ELECTRONICS AND COMMUNICATION ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
170.5	179	164	136	149.5	BIO MEDICAL ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
170.5	176.5	167	144		Interior Design (SS)	Thiagarajar College of Engineering (Autonomous) Tirupparankundram Madurai District 625015	5008
170	180.5	172	163.5		AERONAUTICAL ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
170	175.5	166	144.5	111.5	MECHANICAL ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
170	179.5	162.5	143		BIO TECHNOLOGY	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
170	175.5	168.5	145.5		COMPUTER SCIENCE AND DESIGN	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
170	174.5	165	140		M.Tech. Computer Science and Engineering (Integrated 5 years)	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
170	179.315	162.5	140	161	Artificial Intelligence and Data Science	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
170	179	167.5	157.5	144.5	MECHANICAL ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
170	175	167	125	108	ELECTRONICS AND COMMUNICATION ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
170	173	165	113		Mechatronics Engineering	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
170	172.5	162	106		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
170	171	157.5	112		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
170	174.5	158	116		COMPUTER SCIENCE AND BUSSINESS SYSTEM	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
169.5	176	157	138	125	BIO TECHNOLOGY	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
169.5	174	164	140.5	141.5	Artificial Intelligence and Machine Learning	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
169.5	175	169.5	139.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
169.5	173	158.5	111.5		Electronics Engineering (VLSI Design and Technology)	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
169.5	176.5	159	110		ELECTRONICS AND COMMUNICATION ENGINEERING	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
169.5	174	162.5	130.5	141.5	MECHANICAL ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
169.5	179	160	144.5		COMPUTER SCIENCE AND ENGINEERING	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
169.23	170	162.165	140.5		MECHANICAL ENGINEERING	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
169	176	164	135		COMPUTER SCIENCE AND ENGINEERING	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
169	178	161	136.5		BIO MEDICAL ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
169	172.5	164.5	140.5		Artificial Intelligence and Machine Learning	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
169	174	166.5	142		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
169	172.5	149.5	138		TEXTILE TECHNOLOGY (SS)	PSG College of Technology (Autonomous) Peelamedu Coimbatore District 641004	2006
169	174.5	169	146.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering Chettikkarai Post Dharmapuri District 635704	2369
169	174.5	155.5	95.5		COMPUTER SCIENCE AND ENGINEERING	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
169	172.5	168.5	131.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
169	176	169.5	162.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
169	174.5	159.5	112.5		ELECTRONICS AND COMMUNICATION ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
169	173	158	123		INFORMATION TECHNOLOGY	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
168.5	173.5	163.5	139	120	COMPUTER SCIENCE AND ENGINEERING	R.M.K. College of Engineering and Technology (Autonomous), R.S.M. Nagar, Puduvoyal, Gummidipoondi Taluk, Thiruvallur District-601206.	1128
168.5	173	162.5	136.5		ELECTRONICS AND COMMUNICATION ENGINEERING	R.M.K. College of Engineering and Technology (Autonomous), R.S.M. Nagar, Puduvoyal, Gummidipoondi Taluk, Thiruvallur District-601206.	1128
168.5	175	166	145.5		Cyber Security	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
168.5	172	161.5	106		Electronics and Communication (Advanced Communication Technology)	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
168.5	172	164.5	139		CIVIL ENGINEERING	Sri Krishna College of Engineering and Technology (Autonomous), Sugunapuram, Kuniamuthur Post, Coimbatore-641008.	2718
168.5	175	166.5	150	142.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Anna University Regional Campus - Madurai Kanyakumari National Highway Keelakuilkudi Madurai District 625019	5010
168	174	165	157.5		MECHANICAL ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
168	171.5	163.5	134.5		Computer Science and Engineering (Internet of Things)	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
168	173.5	167	142.5		ELECTRONICS AND COMMUNICATION ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
168	174.5	158	135.5		BIO TECHNOLOGY	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
168	174	160	125.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
168	175	170.5	155		COMPUTER SCIENCE AND ENGINEERING (DATA SCIENCE)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
168	170.5	154.5	137.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
168	170	154.5	136.5		Computer Science and Engineering (Cyber Security)	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
167.5	173	161.5	138.5	102	Artificial Intelligence and Data Science	R.M.K. College of Engineering and Technology (Autonomous), R.S.M. Nagar, Puduvoyal, Gummidipoondi Taluk, Thiruvallur District-601206.	1128
167.5	173	150.5	136.5		ROBOTICS AND AUTOMATION	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
167.5	172.5	162.5	146.5	112	INFORMATION TECHNOLOGY	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
167.5	171	163	134		COMPUTER AND COMMUNICATION ENGINEERING	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
167.5	168	164	149		AGRICULTURAL ENGINEERING	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
167.5	170.5	164	118		COMPUTER SCIENCE AND DESIGN	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
167.5	171	160	122		MECHANICAL ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
167.5	175.5	161.5	149.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Anna University Regional Campus - Tirunelveli Trivandrum Road Palayamkottai Tirunelveli District 627007	4020
167	172	163.5	144		Computer Science and Engineering (Cyber Security)	R.M.K. College of Engineering and Technology (Autonomous), R.S.M. Nagar, Puduvoyal, Gummidipoondi Taluk, Thiruvallur District-601206.	1128
167	170	163	136.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
167	170.5	161	134.5		MECHANICAL ENGINEERING	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
167	172.5	165.5	151	134.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering Gandarvakottai Road Sengipatti Thanjavur District 613402	3464
166.5	175	168	149.5	175.5	CERAMIC TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
166.5	171	162.5	133		INFORMATION TECHNOLOGY	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
166.5	169	159.5	133		ELECTRICAL AND ELECTRONICS ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
166.5	172	163	143	149	ELECTRICAL AND ELECTRONICS ENGINEERING	Thanthai Periyar Government Institute of Technology Bagayam Vellore District 632002	1516
166.5	172.5	164	140	124.5	COMPUTER SCIENCE AND ENGINEERING	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
166.5	171	157.5	99		ELECTRICAL AND ELECTRONICS ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
166.5	173.5	168	123		AERONAUTICAL ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
166.5	172.5	159	129.5		ROBOTICS AND AUTOMATION	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
166.5	180	150.5	120.5	123	Artificial Intelligence and Data Science	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
166.5	172	160	142.5		INFORMATION TECHNOLOGY	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
166.5	170	152	112.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
166	178.5	173	160.5	132	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Kancheepuram Ponnerikarai Campus NH4 Chennai-Bangalore Highway Karaipettai Village & Post Kancheepuram District 631552	1026
166	172	163.5	142.5		Artificial Intelligence and Data Science	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
166	170	162.5	134.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
166	173	160	156	126	MECHANICAL ENGINEERING	Alagappa Chettair Government College of Engineering and Technology (Autonomous) Karaikudi Sivagangai District 630004	5901
166	169	138.5	101		COMPUTER SCIENCE AND ENGINEERING	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
166	171.5	144.5	113		ELECTRICAL AND ELECTRONICS ENGINEERING	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
165.5	181.5	168.5	153	149.5	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Villupuram Kakuppam Villupuram District 605103	1013
165.5	170	158.5	132.5		Electronics Engineering (VLSI Design and Technology)	R.M.K. College of Engineering and Technology (Autonomous), R.S.M. Nagar, Puduvoyal, Gummidipoondi Taluk, Thiruvallur District-601206.	1128
165.5	169.5	163	138		Artificial Intelligence and Data Science	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
165.5	171	163	126.5	116.5	ELECTRONICS AND COMMUNICATION ENGINEERING	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
165.5	171	160.5	135		ELECTRICAL AND ELECTRONICS ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
165.5	172.5	161.5	132		ELECTRONICS AND COMMUNICATION ENGINEERING	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
165.5	170	164	147	137.5	INFORMATION TECHNOLOGY	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
165.5	174	168	156.5	155	CIVIL ENGINEERING	Government College of Engineering (Autonomous) Karuppur Salem District 636011	2615
165.5	173	153	107.5		BIO TECHNOLOGY	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
165.5	183	165	140	123	Artificial Intelligence and Machine Learning	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
165.5	179	159.385	130		Artificial Intelligence and Data Science	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
165.5	173	154.5	132.5		CIVIL ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
165.5	172	156.5	132.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
165.5	173	166	118		ELECTRICAL AND ELECTRONICS ENGINEERING	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
165	170.5	162.5	137.5		Computer Science and Engineering (Cyber Security)	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
165	172.5	161.5	133.5	115	COMPUTER SCIENCE AND ENGINEERING	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
165	172.5	162	134.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
165	172.295	160.5	138.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
165	173	148	94	136	COMPUTER SCIENCE AND ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
165	173.5	161.5	134	132	COMPUTER SCIENCE AND ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
165	168	156	97.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
165	175	161.5	164		CIVIL ENGINEERING	Government College of Engineering Tirunelveli District 627007	4974
165	171	162.5	154.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Government College of Engineering Melachokkanathapuram Bodinayakkanur Theni District 625582	5009
164.5	170	160.5	145		AUTOMOBILE ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
164.5	172	163	141.5	118	FOOD TECHNOLOGY	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
164.5	172.5	159	123.5		COMPUTER SCIENCE AND ENGINEERING	Sri Ramakrishna Institute of Technology (Autonomous), Pachapalayam, Perur Chettipalayam, Coimbatore-641010.	2725
164.5	174	157.5	130		CHEMICAL ENGINEERING	KPR Institute of Engineering and Technology (Autonomous), SF:204/2 & 204/4, Kollupalayam Village, Arasur Panchayat, Coimbatore-641407.	2764
164.5	171.5	160	145.5	128	ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering Srirangam Sethurappatti Tiruchirappalli District 620012	3465
164.5	172.5	152.5	146.5		COMPUTER SCIENCE AND ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
164.5	175	153	132		Artificial Intelligence and Data Science	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
164.5	172.57	142.5	145	146	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
164	171.5	157.5	152.5	152.5	APPAREL TECHNOLOGY (SS)	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
164	175.5	160.5	164		TEXTILE TECHNOLOGY	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
164	168	159.5	138		Artificial Intelligence and Data Science	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
164	178.5	167.5	150.5		AEROSPACE ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
164	180	159.5	125.5		INFORMATION TECHNOLOGY	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
164	170.5	162	113.5	151.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Ramakrishna Institute of Technology (Autonomous), Pachapalayam, Perur Chettipalayam, Coimbatore-641010.	2725
164	173	158.5	114.5	166.5	COMPUTER SCIENCE AND ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
163.5	173	159	132	94.5	COMPUTER SCIENCE AND ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
163.5	165	157	130.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
163.5	177.315	152	120.5		AEROSPACE ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
163.5	169	159.5	135.5	142.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
163.5	170.5	157	142.5	119.5	MECHANICAL ENGINEERING	Government College of Engineering Tirunelveli District 627007	4974
163.5	170.5	152.5	107.5		Electronics Engineering (VLSI Design and Technology)	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
163	172	166	142		MECHANICAL ENGINEERING	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
163	169	157.5	146.5		CIVIL ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
163	167.5	156.5	130		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
163	171.5	158.5	144		ELECTRONICS AND COMMUNICATION ENGINEERING	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
163	171	161.5	121.5		INFORMATION TECHNOLOGY	Sri Ramakrishna Institute of Technology (Autonomous), Pachapalayam, Perur Chettipalayam, Coimbatore-641010.	2725
163	170	159	113		INFORMATION TECHNOLOGY	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
162.75	168.5	158	132.5		Computer Science and Engineering (Cyber Security)	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
162.5	170.5	160	128	118.5	Artificial Intelligence and Data Science	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
162.5	168.5	156.5	127	117.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
162.5	169.5	157.5	133.5	133.5	COMPUTER SCIENCE AND ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
162.5	165.5	158	143.5	147	MECHANICAL ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
162.5	172	148	158.5	92	BIO MEDICAL ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
162	171	158.5	157.5		LEATHER TECHNOLOGY	University Departments of Anna University Chennai - ACT Campus Sardar Patel Road Guindy Chennai 600 025	2
162	170	153	134		BIO TECHNOLOGY	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
162	169	159.5	134		Computer Science and Engineering (Cyber Security)	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
162	168	149	123		FASHION TECHNOLOGY	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
162	171	155.5	92		COMPUTER SCIENCE AND ENGINEERING	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
162	167.5	149.5	121		Artificial Intelligence and Data Science	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
161.5	168	159	130	90	INFORMATION TECHNOLOGY	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
161.5	174	165	153		CHEMICAL ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
161.5	172	154	125.5		MECHANICAL ENGINEERING	Rajalakshmi Institute of Technology (Autonomous), Bangalore Highway Road, Kuthambakkam, Chennai-600124.	1432
161.5	170	158	125		COMPUTER SCIENCE AND ENGINEERING	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
161.5	170	155	95		COMPUTER SCIENCE AND ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
161.5	177.5	157.5	120.5		COMPUTER SCIENCE AND ENGINEERING	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
161.5	170.5	154.5	135	116.5	COMPUTER SCIENCE AND ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
161.5	169	153.5	109		ELECTRICAL AND ELECTRONICS ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
161	167.5	159	131.5	155.5	Artificial Intelligence and Data Science	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
161	167	159	132		COMPUTER SCIENCE AND ENGINEERING	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
161	165.5	155	125.5		ELECTRICAL AND ELECTRONICS ENGINEERING	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
161	171.5	142	93.5		Artificial Intelligence and Data Science	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
161	167.5	159	109		MECHANICAL ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
161	166.5	153.5	82.5		Mechatronics Engineering	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
161	168	151	125		TEXTILE TECHNOLOGY	Kumaraguru College of Technology (Autonomous), Chinnavedampatti, Coimbatore-641049.	2712
161	166.5	155	81		ELECTRONICS AND COMMUNICATION ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
161	170.5	159	147		COMPUTER SCIENCE AND ENGINEERING	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
161	180	172.5	129		INFORMATION TECHNOLOGY	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
161	171.5	144.5	99		COMPUTER SCIENCE AND ENGINEERING	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
160.5	167.5	161	136	121.5	COMPUTER SCIENCE AND ENGINEERING	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
160.5	176.5	165	152.5		CHEMICAL ENGINEERING	Rajalakshmi Engineering College (Autonomous), Rajalakshmi Nagar, Thandalam, Kanchipuram, Chennai-602105.	1211
160.5	167	156	142.5		Computer Science and Engineering (Cyber Security)	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
160.5	167.5	147.5	111.5		INFORMATION TECHNOLOGY	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
160.5	165.5	159.5	121		ELECTRICAL AND ELECTRONICS ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
160.5	171.5	156	134		Artificial Intelligence and Data Science	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
160.5	168.5	127	123		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
160	168	157	128	112.5	INFORMATION TECHNOLOGY	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
160	166.5	156	126		Artificial Intelligence and Machine Learning	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
160	166	154	129		Artificial Intelligence and Data Science	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
160	165.5	155.5	137		INFORMATION TECHNOLOGY	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
160	165.5	154.5	122.5		Electronic Instrumentation and Control Engineering	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
160	171.64	159.5	122		COMPUTER SCIENCE AND ENGINEERING (TAMIL)	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
160	165.5	147.5	111		AGRICULTURAL ENGINEERING	Bannari Amman Institute of Technology (Autonomous), Sathy-Bhavani Road, (State Highway), Alathukombai Post, Sathyamangalam (Taluk), Erode District-638401.	2702
159.5	170	159	129		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Arni Arni to Devikapuram Road Thatchur Arni Thiruvannamalai District 632326	1015
159.5	164.5	156.5	135.5	146	ELECTRICAL AND ELECTRONICS ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
159.5	167	154	152.5	99.5	MECHANICAL ENGINEERING	Anna University Regional Campus - Coimbatore Maruthamalai Main Road Navavoor Bharathiyar University Post Somayampalayam Coimbatore District 641046	2025
159.5	170.5	160.5	121.5		COMPUTER SCIENCE AND ENGINEERING	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
159.5	166	148	127		CIVIL ENGINEERING	Sri Krishna College of Technology (Autonomous), Kovaipudur Post, Coimbatore-641042.	2722
159.5	168.5	144.5	88.5	101	COMPUTER SCIENCE AND ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
159.5	166	153	104.5		Artificial Intelligence and Machine Learning	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
159.5	166.5	155.5	92		Artificial Intelligence and Data Science	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
159.5	167	155.5	93		ELECTRONICS AND COMMUNICATION ENGINEERING	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
159.5	169.5	149.5	116.5		INFORMATION TECHNOLOGY	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
159	166	155.5	128.5		Computer Science and Engineering (Cyber Security)	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
159	173	148.5	132.5		BIO MEDICAL ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
159	169	155	132		BIO TECHNOLOGY	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
159	171	165.21	135	155	Mechatronics Engineering	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
159	168.5	148.5	101.5		Artificial Intelligence and Data Science	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
159	170	154.5	90	165.5	COMPUTER SCIENCE AND ENGINEERING	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
159	162.5	154	105		INFORMATION TECHNOLOGY	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
159	166.5	145	130		ELECTRONICS AND COMMUNICATION ENGINEERING	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
159	167	134.5	128.5		INFORMATION TECHNOLOGY	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
159	165	148.5	110.5		Electronics Engineering (VLSI Design and Technology)	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
158.5	167	158.5	151	137.5	CIVIL ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
158.5	175.5	157	122.5		INFORMATION TECHNOLOGY	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
158.5	175.5	149.5	103.5		COMPUTER SCIENCE AND ENGINEERING	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
158.5	167.5	143	116		COMPUTER SCIENCE AND ENGINEERING	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
158	166	154.5	118.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
158	163.5	155.5	120	103.5	COMPUTER SCIENCE AND BUSSINESS SYSTEM	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
158	165.5	149	123.5		AERONAUTICAL ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
158	165.5	155	124.5		ELECTRONICS AND COMMUNICATION ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
158	171.5	153.5	140.5		MANUFACTURING ENGINEERING	Central Institute of Petrochemicals Engineering and Technology (Formerly Central Institute of Plastics Engineering and Technology) (CIPET) Guindy Chennai 600032	1321
158	172.5	155.5	143	146	PLASTIC TECHNOLOGY	Central Institute of Petrochemicals Engineering and Technology (Formerly Central Institute of Plastics Engineering and Technology) (CIPET) Guindy Chennai 600032	1321
158	169	162.5	132		INFORMATION TECHNOLOGY	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
158	166.5	158.5	131.5	117.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
158	164.5	151	126		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
157.5	172.5	159	146.5		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Tindivanam Melpakkam Tindivanam Villupuram District 604001	1014
157.5	165	154.5	142.5		Artificial Intelligence and Data Science	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
157.5	170	157.5	111.5		CHEMICAL ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
157.5	166	153.5	130		MECHANICAL AND AUTOMATION ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
157.5	167.5	153.5	135.5		Mechatronics Engineering	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
157.5	165.5	157	100.5	110.5	Electronics and Computer Engineering	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
157.5	168.5	143	127.5	109.5	MECHANICAL ENGINEERING	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
157.5	165	147.5	89.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
157.5	169	140	91		COMPUTER SCIENCE AND ENGINEERING	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
157.5	166	147.5	83.5		ELECTRICAL AND ELECTRONICS ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
157	169.5	157.5	131.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Kancheepuram Ponnerikarai Campus NH4 Chennai-Bangalore Highway Karaipettai Village & Post Kancheepuram District 631552	1026
157	167	153.5	133		COMPUTER SCIENCE AND ENGINEERING	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
157	161.5	152	122.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
157	163	154.5	125		INFORMATION TECHNOLOGY	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
157	187	149.5	101.5		COMPUTER SCIENCE AND ENGINEERING	Prince Dr. K. Vasudevan College of Engineering and Technology, Medavakkam-Mambakkam Road, Ponmar, Chennai-600127.	1442
157	163.5	152.5	139	116.5	HANDLOOM AND TEXTILE TECHNOLOGY	Indian Institute of Handloom Technology Foulke's Compound Thillai Nagar Salem District 636001	2343
157	168	155	144.5	122.5	ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
157	168	144	112		COMPUTER SCIENCE AND ENGINEERING	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
157	171.5	151	139		Artificial Intelligence and Data Science	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
156.5	165	155	127.5		INFORMATION TECHNOLOGY	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
156.5	164	154.5	128		Computer Science and Engineering (Cyber Security)	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
156.5	165.5	150.5	128.5		COMPUTER SCIENCE AND ENGINEERING	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
156.5	165	143.5	118.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
156.5	165	148	122		MECHANICAL ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
156.5	168	153.5	119.5		Artificial Intelligence and Data Science	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
156.5	165.5	154	131.5	107	Artificial Intelligence and Data Science	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
156.5	163.5	151	137		Electronics Engineering (VLSI Design and Technology)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
156.5	164	146	132	116	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
156.5	162	124.5	91		Artificial Intelligence and Data Science	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
156	172.5	159	107		COMPUTER SCIENCE AND ENGINEERING	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
156	165	153.5	141		ELECTRONICS AND COMMUNICATION ENGINEERING	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
156	165.5	155.5	138	134.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering Chettikkarai Post Dharmapuri District 635704	2369
156	167.5	142.5	121	118	AERONAUTICAL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
156	160.5	149	105		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Ramakrishna Institute of Technology (Autonomous), Pachapalayam, Perur Chettipalayam, Coimbatore-641010.	2725
156	162.5	147	103		INFORMATION TECHNOLOGY	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
156	173.5	150.5	85	157	Computer Science and Engineering (Internet of Things and Cyber Security including Block Chain Technology)	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
156	163.5	147.5	132.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Anna University Regional Campus - Madurai Kanyakumari National Highway Keelakuilkudi Madurai District 625019	5010
155.5	174	153.5	157	156	COMPUTER SCIENCE AND ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
155.5	172.5	157.815	147.5		INFORMATION TECHNOLOGY	University College of Engineering Villupuram Kakuppam Villupuram District 605103	1013
155.5	163	152	139		Artificial Intelligence and Data Science	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
155.5	171.5	156.5	94.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
155.5	166	154.5	135.5		BIO MEDICAL ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
155.5	161	150	128.5		Mechanical Engineering (Automobile)	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
155.5	161.5	152	113.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
155.5	163	146	95		Artificial Intelligence and Data Science	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
155.5	164.5	146	121		COMPUTER SCIENCE AND ENGINEERING	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
155.5	163.5	144	124.5		INFORMATION TECHNOLOGY	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
155	159	149.5	111.5		ELECTRICAL AND ELECTRONICS ENGINEERING	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
155	169.5	155	106.5		Artificial Intelligence and Data Science	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
155	165.5	139	106		FOOD TECHNOLOGY	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
155	163.5	153.5	141.5	142	INFORMATION TECHNOLOGY	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
155	161	152	143	122.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering Gandarvakottai Road Sengipatti Thanjavur District 613402	3464
155	171.5	138	126		COMPUTER SCIENCE AND ENGINEERING	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
155	170	132	128		ELECTRONICS AND COMMUNICATION ENGINEERING	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
155	163.5	152.5	133.5	152.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Government College of Engineering Melachokkanathapuram Bodinayakkanur Theni District 625582	5009
155	165.5	145.5	130.5	120.5	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
154.5	159	148.5	98		INFORMATION TECHNOLOGY	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
154.5	162.5	149.5	119.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
154.5	165	152	86		Electrical and Computer Engineering	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
154.5	160.5	142	96.5		INFORMATION TECHNOLOGY	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
154.5	163.5	109.5			Artificial Intelligence and Data Science	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
154.5	161.5	139.5	106.5		ELECTRONICS AND COMMUNICATION ENGINEERING	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
154.5	164	126	95		INFORMATION TECHNOLOGY	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
154	160	150.5	127.5		INFORMATION TECHNOLOGY	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
154	160.5	146	117.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
154	167	150.5	130.5		CIVIL ENGINEERING	Karpagam College of Engineering (Autonomous), S.F.No.758,759,760 Othakkal Mandapam, Coimbatore -641032.	2710
154	159.5	150	106		Computer Science and Technology	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
154	164.5	151	117		ELECTRONICS AND COMMUNICATION ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
154	163	108.5	105		MECHANICAL ENGINEERING	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
153.5	162	149	124.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
153.5	165.5	148.5	114		Artificial Intelligence and Data Science	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
153.5	166	146	115.5		COMPUTER SCIENCE AND ENGINEERING	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
153.5	159	147.5	122		ELECTRICAL AND ELECTRONICS ENGINEERING	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
153.5	160	142.5	115		ELECTRICAL AND ELECTRONICS ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
153.5	158	148.5	112		Computer Science and Engineering (Cyber Security)	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
153.5	163	148.5	89.5	135	ELECTRONICS AND COMMUNICATION ENGINEERING	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
153.5	165	147	108		INFORMATION TECHNOLOGY	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
153	160.5	151	129.5	123	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
153	164	143.5	135		CIVIL ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
153	162	152.5	120.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
153	165.5	157.5	142		MECHANICAL ENGINEERING	Government College of Engineering (Autonomous) Bargur Krishnagiri District 635104	2603
153	158	149	115.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
153	158	150			AUTOMOBILE ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
153	163	152.5	120		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
153	168	142.5	151.5	122	BIO TECHNOLOGY	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
153	159.5	143	108		ELECTRONICS AND COMMUNICATION ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
153	158.5	132	113.5		ELECTRONICS AND COMMUNICATION ENGINEERING	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
152.5	171	155.5	129	121	INFORMATION TECHNOLOGY	University College of Engineering Tindivanam Melpakkam Tindivanam Villupuram District 604001	1014
152.5	155.5	148	114.5		Mechatronics Engineering	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
152.5	185	148.5	103		ELECTRONICS AND COMMUNICATION ENGINEERING	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
152.5	163.5	142	86		ELECTRONICS AND COMMUNICATION ENGINEERING	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
152.5	167.5	147	102		CHEMICAL ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
152.5	159	144.5	91		Artificial Intelligence and Machine Learning	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
152.5	159.5	143	96		Computer Science and Engineering (Cyber Security)	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
152.5	167	157	103.5		BIO MEDICAL ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
152.5	163.5	142.5	114		Artificial Intelligence and Data Science	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
152.5	163.5	150	114.5	126	COMPUTER SCIENCE AND ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
152.5	160.5	111			ELECTRONICS AND COMMUNICATION ENGINEERING	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
152.5	164	133	117		INFORMATION TECHNOLOGY	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
152.5	171	141.5	110.5		Artificial Intelligence and Data Science	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
152	162.5	141	93.5	117	INFORMATION TECHNOLOGY	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
152	160	139	90		COMPUTER SCIENCE AND BUSSINESS SYSTEM	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
152	164.5	131	106		ELECTRONICS AND COMMUNICATION ENGINEERING	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
151.5	168	151	131	99.5	ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Villupuram Kakuppam Villupuram District 605103	1013
151.5	159.5	144.5	141		CIVIL ENGINEERING	R.M.K. Engineering College (Autonomous), R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Thiruvallur-601206.	1113
151.5	162.5	145.5	89.5	114	INFORMATION TECHNOLOGY	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
151.5	168	147	118.5		CIVIL ENGINEERING	Kongu Engineering College (Autonomous), Perundurai Railway Station Road,Thoppupalayam,Perundurai, Erode-638052.	2711
151.5	160.5	151	119		COMPUTER SCIENCE AND BUSSINESS SYSTEM	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
151.5	156	141	122.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
151.5	162	147.5	134		INFORMATION TECHNOLOGY	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
151.5	163	133	120		ELECTRONICS AND COMMUNICATION ENGINEERING	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
151	167	148	142.5	129.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
151	158.5	142	117		Artificial Intelligence and Data Science	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
151	164	149	121		MECHANICAL ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
151	161.5	147	91		ELECTRONICS AND COMMUNICATION ENGINEERING	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
151	160.5	141.5	102		COMPUTER SCIENCE AND BUSSINESS SYSTEM	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
151	163	150	106	94.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
151	163	143	92	93	Artificial Intelligence and Data Science	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
151	161	149.5	118.5		COMPUTER SCIENCE AND DESIGN	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
151	160	139.5	109.5		ELECTRICAL AND ELECTRONICS ENGINEERING	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
151	161.5	142.5	111		INFORMATION TECHNOLOGY	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
151	158	143.5	97.5		ELECTRONICS AND COMMUNICATION ENGINEERING	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
151	165	144.5	119		Artificial Intelligence and Data Science	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
151	160	136	112		Artificial Intelligence and Data Science	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
151	161.5	135			ELECTRONICS AND COMMUNICATION ENGINEERING	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
151	162	133.5	89.5		INFORMATION TECHNOLOGY	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
150.5	160	148.5	122.5		COMPUTER SCIENCE AND ENGINEERING	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
150.5	168.5	96.5	111.5		AEROSPACE ENGINEERING	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
150.5	167.37	159.23	123.5	164.81	BIO TECHNOLOGY	Rathinam Technical Campus (Autonomous), Rathinam Techzone Campus, Pollachi Road, Eachanari, Coimbatore-641021.	2329
150.5	156.5	147.5	110.5		Mechatronics Engineering	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
150.5	163.5	147	98	109.5	Artificial Intelligence and Data Science	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
150.5	158.5	132.5	80		ELECTRONICS AND COMMUNICATION ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
150.5	157	144.5	107		ELECTRICAL AND ELECTRONICS ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
150.5	161	150.5	86.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
150.5	164.5	151.5	113.5	105.5	COMPUTER SCIENCE AND ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
150.5	159.5	141.5	110.5		Artificial Intelligence and Data Science	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
150.5	157	139.5	114.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
150	163	148	104		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
150	160	147.5	121		MECHANICAL ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
150	155	140	108.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
150	159.5	146.5	132		COMPUTER SCIENCE AND ENGINEERING	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
150	166.5	118	90.5		CHEMICAL ENGINEERING	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
150	159	143.5	98.5		MECHANICAL ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
150	159	149	128.5		AUTOMOBILE ENGINEERING	Government College of Engineering (Formerly Institute of Road and Transport Technology) Vasavi College Post Erode District 638316	2709
150	156.5	136	117.5		MECHANICAL ENGINEERING	Karpagam Institute of Technology (Autonomous), S.F. NO. 247,248, L&T Bypass Road, Seerapalayam Village, Bodipalayam Post, Coimbatore-641105.	2735
150	158.5	140.5	113		ELECTRONICS AND COMMUNICATION ENGINEERING	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
150	165	150	128.5	181	Artificial Intelligence and Data Science	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
150	160.5	146.5	116.5	121.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
150	156	123.5	105.5		Computer Science and Engineering (Cyber Security)	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
149.5	154	145	113.5		Artificial Intelligence and Data Science	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
149.5	160	146	117.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
149.5	165	151.5	118.5		Artificial Intelligence and Data Science	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
149.5	187	129.5	97		Computer Science and Engineering (Cyber Security)	Prince Dr. K. Vasudevan College of Engineering and Technology, Medavakkam-Mambakkam Road, Ponmar, Chennai-600127.	1442
149.5	164	137.5	91	112	Artificial Intelligence and Data Science	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
149.5	152	141.5	93.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
149	162.5	151	120.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
149	160	145	124.5	97.5	MECHANICAL ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
149	159.5	134.5	94.5	133	ELECTRONICS AND COMMUNICATION ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
149	160.5	149	86	129	INFORMATION TECHNOLOGY	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
149	155.5	147	102		ELECTRICAL AND ELECTRONICS ENGINEERING	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
149	157	145.5	111		ELECTRICAL AND ELECTRONICS ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
149	157	134.5	123.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
149	155.5	141.5			INFORMATION TECHNOLOGY	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
149	164.5	148	133		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
149	157.5	142.5	106		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
149	162	143	104.5		INFORMATION TECHNOLOGY	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
149	157	125			INFORMATION TECHNOLOGY	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
148.5	171	155.5	149.5	143	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
148.5	161	150.5	123.5		Artificial Intelligence and Data Science	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
148.5	154.5	121	108.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
148.5	154	120.5	88.5		CIVIL ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
148.5	157	145.5	113.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
148.5	156	132.5	118		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
148	157.5	138.5	114		CIVIL ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
148	155.5	142	110.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
148	160.5	142	91		COMPUTER SCIENCE AND ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
148	155	146.5	88.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
148	158	144.5			Artificial Intelligence and Data Science	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
147.5	158.5	143.5	109		COMPUTER SCIENCE AND ENGINEERING	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
147.5	158.5	145.5	131.5		BIO MEDICAL ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
147.5	157.5	143	89		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
147.5	159	142.5			COMPUTER SCIENCE AND ENGINEERING	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
147.5	157	147.67	116.5		COMPUTER SCIENCE AND ENGINEERING	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
147.5	162.5	136	89.5		BIO TECHNOLOGY	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
147	154.5	142.5	98		INFORMATION TECHNOLOGY	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
147	152.5	138.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
147	163	142.5	133		AERONAUTICAL ENGINEERING	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
147	161.5	129	94		MECHANICAL ENGINEERING	KGISL Institute of Technology, 365, KGISL Campus, Thudiyalur Road, Saravanampatti, Coimbatore-641035.	2751
146.5	156	144.5	127.5		INFORMATION TECHNOLOGY	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
146.5	153.5	143.5	96.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
146.5	155.5	147.5	124		INFORMATION TECHNOLOGY	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
146.5	160.5	147	126.5		Electrical and Computer Engineering	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
146.5	159.5	144	138.5		MECHANICAL ENGINEERING	Government College of Engineering Srirangam Sethurappatti Tiruchirappalli District 620012	3465
146.5	158.5	129	98.5		COMPUTER SCIENCE AND ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
146.5	158.5	145.5	150.5		Artificial Intelligence and Data Science	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
146	152.5	129	106.5		MECHANICAL ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
146	155.5	142	92.5		ELECTRONICS AND COMMUNICATION ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
146	154.5	136	96		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
146	152.5	141			ELECTRONICS AND COMMUNICATION ENGINEERING	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
146	155.5	138	116.5		COMPUTER SCIENCE AND ENGINEERING	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
146	158.5	143	80		Artificial Intelligence and Data Science	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
146	154	113.5	112		BIO MEDICAL ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
145.5	154	146	116.5		Computer Science and Engineering (Cyber Security)	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
145.5	155.5	146.5	103		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
145.5	158	142.5	108.5		INFORMATION TECHNOLOGY	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
145.5	159.5	134.5	101.5	123	COMPUTER SCIENCE AND ENGINEERING	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
145.5	166.5	144	118.5		Artificial Intelligence and Data Science	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
145.5	151	144.5	112		Electronics Engineering (VLSI Design and Technology)	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
145.5	162.5	154.5	130.5		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
145.5	151.5	129	102		ELECTRICAL AND ELECTRONICS ENGINEERING	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
145	156.5	144.5	122		INFORMATION TECHNOLOGY	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
145	152.5	142	81.5	101	INFORMATION TECHNOLOGY	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
145	156.5	130.5	90		COMPUTER SCIENCE AND ENGINEERING	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
145	158	142	127.5		MECHANICAL ENGINEERING	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
145	157.5	127	96.5		Artificial Intelligence and Data Science	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
144.5	156	145.5	118.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
144.5	151.5	141.5	113.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
144.5	155	139	125		INFORMATION TECHNOLOGY	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
144.5	149.5	127.5	122		BIO TECHNOLOGY	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
144.5	155	136.5	119		MECHANICAL AND AUTOMATION ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
144.5	160	143	83		Computer Science and Engineering (Cyber Security)	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
144.5	157.5	144.5	112.5	126.5	Computer Science and Engineering (Cyber Security)	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
144.5	156	136.5	117		INSTRUMENTATION AND CONTROL ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
144	164.5	151	144	147	INFORMATION TECHNOLOGY	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
144	154	142.5	113.5		ELECTRONICS AND COMMUNICATION ENGINEERING	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
144	151	142	114		Computer Science and Engineering (Cyber Security)	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
144	155	135	126		Computer Science and Engineering (Cyber Security)	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
144	155.5	142	106		ELECTRONICS AND COMMUNICATION ENGINEERING	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
144	155	143.5	122.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
144	147.5	139	110.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
144	151.5	132	112.5	106.5	COMPUTER SCIENCE AND ENGINEERING	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
144	150.5	132	119		CIVIL ENGINEERING	Sri Ramakrishna Engineering College (Autonomous), Vattamalaipalayam, NGGO Colony Post, Coimbatore-641022.	2719
144	159	143	98.5	106	Artificial Intelligence and Data Science	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
144	156.5	140	106.5	113.5	COMPUTER SCIENCE AND ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
144	155	113.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
143.5	157	143.5	118		Artificial Intelligence and Data Science	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
143.5	155	141	128		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
143.5	157	150.5	127.5		Artificial Intelligence and Data Science	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
143.5	153.5	143	112.5		Computer Science and Engineering (Cyber Security)	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
143.5	152.5	142.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
143.5	154.5	141	94.5		Artificial Intelligence and Data Science	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
143.5	155	89	117		COMPUTER SCIENCE AND ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
143.5	154	135.5	130		COMPUTER SCIENCE AND BUSSINESS SYSTEM	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
143.5	158	111.5	87.5		COMPUTER SCIENCE AND ENGINEERING	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
143.5	150	86			INFORMATION TECHNOLOGY	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
143.5	160.5	103.5	91.5		COMPUTER SCIENCE AND ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
143	158	147.5	125.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Arni Arni to Devikapuram Road Thatchur Arni Thiruvannamalai District 632326	1015
143	150.5	142.5	125		COMPUTER SCIENCE AND BUSSINESS SYSTEM	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
143	156	142	123		ELECTRONICS AND COMMUNICATION ENGINEERING	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
143	149.5	136.5	120		MECHANICAL ENGINEERING	Sri Sai Ram Institute of Technology (Autonomous), Sai Leo Nagar, Dharkast Road, West Tambaram, Kanchipuram, Chennai-600044.	1324
143	163	144.5	111		Artificial Intelligence and Data Science	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
143	149	143	90		COMPUTER SCIENCE AND BUSSINESS SYSTEM	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
143	153.5	142	90.5		MECHANICAL ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
143	163.5	131	86.5	119	COMPUTER SCIENCE AND ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
143	170.5	137.5	140.5		Artificial Intelligence and Data Science	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
143	154	132	93		ELECTRONICS AND COMMUNICATION ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
143	158.5	142	136		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
143	145.5	120	133.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
142.5	163.5	149.5	150.5		COMPUTER SCIENCE AND ENGINEERING (DATA SCIENCE)	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
142.5	164	147	126		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Tindivanam Melpakkam Tindivanam Villupuram District 604001	1014
142.5	167	129.5	83		ELECTRONICS AND COMMUNICATION ENGINEERING	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
142.5	164	151	114.5		COMPUTER SCIENCE AND ENGINEERING	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
142.5	154	136	112.5	92	MECHANICAL ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
142.5	160	144.5	119		Artificial Intelligence and Data Science	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
142.5	150	123	87		FASHION TECHNOLOGY	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
142.5	151	135.5	84.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
142.5	148.5	122	95.5		Mechatronics Engineering	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
142.5	157	132.5	140.5		MECHANICAL ENGINEERING	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
142.5	145.5	126.5	92		ELECTRICAL AND ELECTRONICS ENGINEERING	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
142.5	163.5	120	122		ELECTRONICS AND COMMUNICATION ENGINEERING	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
142.5	154.5	128.5	112.5		Artificial Intelligence and Data Science	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
142.5	170.5	116	144.5		COMPUTER SCIENCE AND ENGINEERING	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
142.5	160.5	133	118.5		BIO MEDICAL ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
142.5	156.5	133	115.5		CIVIL ENGINEERING	National Engineering College (Autonomous), K.R. Nagar, Nalattinputhur, Kovilpatti, Tuticorin District-628503.	4962
142	148.5	136.5	97.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
142	146	142	120		AUTOMOBILE ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
142	152	139	112		Computer Science and Engineering (Cyber Security)	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
142	158	135.5	111.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
142	155	128	116		CIVIL ENGINEERING	Sri Sai Ram Engineering College (Autonomous), Sai Leo Nagar, Poonthandalam Village, Dharkast Post, West Tambram, Kanchipuram, Chennai-600044.	1419
142	156	142	136.5	115	MECHANICAL ENGINEERING	Thanthai Periyar Government Institute of Technology Bagayam Vellore District 632002	1516
142	154	132	101.5	116	ELECTRONICS AND COMMUNICATION ENGINEERING	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
142	153	140.5	96.5		INFORMATION TECHNOLOGY	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
142	161	136	105.5		COMPUTER SCIENCE AND ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
142	150	141.5	87		ELECTRICAL AND ELECTRONICS ENGINEERING	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
142	145.5	139			Computer Science and Engineering (Internet of Things)	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
142	162	134	84.5		INFORMATION TECHNOLOGY	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
142	145.5	133.5	106		COMPUTER AND COMMUNICATION ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
142	147.5	132	104		ELECTRICAL AND ELECTRONICS ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
142	174.5	142.5	101.5		COMPUTER SCIENCE AND ENGINEERING	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
142	157.5	143	103.5		BIO MEDICAL ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
142	154.5	143			Electronics Engineering (VLSI Design and Technology)	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
142	150	139	110		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
142	144.5	125.5	101		ELECTRICAL AND ELECTRONICS ENGINEERING	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
142	147	121.5	104.5		ELECTRICAL AND ELECTRONICS ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
142	159.5	123.5	108		PHARMACEUTICAL TECHNOLOGY	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
142	149	141.5	108.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
142	157	137.5	108		COMPUTER SCIENCE AND ENGINEERING	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
142	150	105	105.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
142	155	139.5	104.5		COMPUTER SCIENCE AND ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
142	153	105			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
142	149	123.5			Computer Science and Engineering (Internet of Things)	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
141.5	157	142	136		Artificial Intelligence and Data Science	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
141.5	163.5	148	134.5		COMPUTER SCIENCE AND ENGINEERING	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
141.5	153.5	131	110	102.5	Artificial Intelligence and Data Science	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
141.5	143.5	141	108.5		COMPUTER SCIENCE AND DESIGN	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
141.5	154	130	106.5		Computer Science and Technology	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
141.5	156	129.5	90	126	MECHANICAL ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
141	150.5	134.5	107.5	142.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
141	155.5	141.5	118		Artificial Intelligence and Data Science	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
141	156	139.5	89		Artificial Intelligence and Data Science	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
141	156	136	92		COMPUTER SCIENCE AND ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
141	151	136	138	129.5	Artificial Intelligence and Data Science	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
141	152	119.5	105		ELECTRICAL AND ELECTRONICS ENGINEERING	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
141	149.5	122.5	100		Artificial Intelligence and Data Science	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
141	146	107.5	90		INFORMATION TECHNOLOGY	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
140.5	151	138.5	101.5		INFORMATION TECHNOLOGY	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
140.5	148.5	138	84		INFORMATION TECHNOLOGY	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
140.5	154.5	120.5	115		COMPUTER SCIENCE AND ENGINEERING	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
140.5	151	126.5	110		INFORMATION TECHNOLOGY	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
140.5	151	131.5	99.5		INFORMATION TECHNOLOGY	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
140	162	139.5	132.5		CIVIL ENGINEERING	Thanthai Periyar Government Institute of Technology Bagayam Vellore District 632002	1516
140	145	134.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
140	158	129.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
140	147.5	113.5			ELECTRICAL AND ELECTRONICS ENGINEERING	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
140	152	118.5	94.5		Artificial Intelligence and Data Science	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
139.5	156	142	125		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Kancheepuram Ponnerikarai Campus NH4 Chennai-Bangalore Highway Karaipettai Village & Post Kancheepuram District 631552	1026
139.5	154	134.5	112	97.5	COMPUTER SCIENCE AND ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
139.5	157	137	110	118	Artificial Intelligence and Data Science	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
139.5	151.5	130.5	127	107	COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
139.5	157.5	102	151.5		BIO TECHNOLOGY	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
139.5	146	130	128		ELECTRONICS AND COMMUNICATION ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
139.5	146.5	127.5	107.5		INFORMATION TECHNOLOGY	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
139.5	150	118	113		COMPUTER SCIENCE AND ENGINEERING	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
139	152.5	126	114.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
139	167	144.5	107		COMPUTER SCIENCE AND ENGINEERING	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
139	142.5	130	115		ELECTRICAL AND ELECTRONICS ENGINEERING	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
139	145	140.5			Electronics Engineering (VLSI Design and Technology)	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
139	146.5	138	111		ELECTRONICS AND COMMUNICATION ENGINEERING	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
139	147	123.5	96.5		Artificial Intelligence and Data Science	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
139	149	105			Artificial Intelligence and Data Science	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
139	149	102.5	96.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
139	158	131	116.5		COMPUTER SCIENCE AND ENGINEERING	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
138.5	152	143	124	126	MECHANICAL ENGINEERING	Government College of Engineering Chettikkarai Post Dharmapuri District 635704	2369
138.5	154.5	114.5	105.5		BIO MEDICAL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
138.5	147	134.5	103.5		Computer Science and Engineering (Cyber Security)	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
138.5	151	137.5	139	126.5	AERONAUTICAL ENGINEERING	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
138.5	148	130.5	85		Artificial Intelligence and Data Science	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
138.5	157	96.5	87.5		COMPUTER SCIENCE AND ENGINEERING	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
138.5	154.5	113.5	116.5		CIVIL ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
138	155	132.5	118.5		Artificial Intelligence and Data Science	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
138	170	135.5	128	114	BIO TECHNOLOGY	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
138	152.5	138.5	127		MECHANICAL ENGINEERING	Dr N.G.P. Institute of Technology (Autonomous), Dr. N.G.P. Nagar, Kalapatti Road, Coimbatore-641048.	2736
138	139		110.5		Artificial Intelligence and Data Science	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
138	158	120.5	125.5		Artificial Intelligence and Data Science	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
138	150	117.5	96		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
138	155.5	106	119		ELECTRONICS AND COMMUNICATION ENGINEERING	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
137.5	159.5	142.5	105.5		Artificial Intelligence and Data Science	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
137.5	150	127	109		MECHANICAL ENGINEERING	St. Joseph's College of Engineering (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1317
137.5	152	118.5			Electronics Engineering (VLSI Design and Technology)	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
137.5	151	131	110.5	105	ELECTRONICS AND COMMUNICATION ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
137.5	153.5	126	97		BIO MEDICAL ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
137.5	143.5	133	116	122	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
137.5	149.5	115	87.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Nandha College of Technology, 235, Chennimalaipalayam Road, Pitchandampalayam Post, Veppampalayam Village, Erode-638052.	2752
137.5	161.5	139	143	142.5	CIVIL ENGINEERING	Government College of Engineering Srirangam Sethurappatti Tiruchirappalli District 620012	3465
137.5	148	100	102.5		ELECTRONICS AND COMMUNICATION ENGINEERING	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
137.5	152.5	118			Computer Science and Engineering (Cyber Security)	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
137	144.5	137.5	111		INFORMATION TECHNOLOGY	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
137	153.5	138.5	84.5		COMPUTER SCIENCE AND ENGINEERING	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
137	143.5	116.5	96.5		MECHANICAL ENGINEERING	Sri Ramakrishna Institute of Technology (Autonomous), Pachapalayam, Perur Chettipalayam, Coimbatore-641010.	2725
137	147.5	130.5	97.5		COMPUTER SCIENCE AND ENGINEERING	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
137	150.5	128			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
136.5	158.5	138	113.5	131	Artificial Intelligence and Data Science	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
136.5	154	135.5	112		Artificial Intelligence and Data Science	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
136.5	145	132	116		INFORMATION TECHNOLOGY	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
136.5	145	120.5			ELECTRICAL AND ELECTRONICS ENGINEERING	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
136.5	161.5	141.5	101		ELECTRONICS AND COMMUNICATION ENGINEERING	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
136.5	147	138	129		AERONAUTICAL ENGINEERING	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
136.5	160	138	120.5	125	CIVIL ENGINEERING	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
136.5	153	140.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
136.5	149	122.5	115.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
136	152	134.5	103		COMPUTER SCIENCE AND ENGINEERING	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
136	143.5	124.5	92		COMPUTER SCIENCE AND ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
136	152	114.5	118.5		COMPUTER SCIENCE AND ENGINEERING	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
136	144	111	107.5		INFORMATION TECHNOLOGY	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
136	155.5	142	114		COMPUTER SCIENCE AND ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
136	161	130	106.5		COMPUTER SCIENCE AND ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
136	147.5	127	98		MECHANICAL ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
136	155	121.5	117.5		CHEMICAL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
136	144	119.5	114.5		Computer Science and Engineering (Cyber Security)	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
136	145.5	84.5	85		INFORMATION TECHNOLOGY	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
135.5	144	132.5	105.5		MECHANICAL ENGINEERING	Panimalar Engineering College (Autonomous), Bangalore Trunk Road, NazarathPet, Varadharajapuram, Poonamallee, Thiruvallur (DT), Chennai-600123.	1210
135.5	151	135.5	100		INFORMATION TECHNOLOGY	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
135.5	153	122.5	95		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
135.5	148.5	120.5	110.5		BIO TECHNOLOGY	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
135.5	153	130.5	116		Artificial Intelligence and Data Science	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
135	149	128.5	105.5		MECHANICAL ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
135	145.5	127.5	104		COMPUTER SCIENCE AND ENGINEERING	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
135	150.5	133	97		COMPUTER SCIENCE AND ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
135	146.5	119.5	110		ELECTRICAL AND ELECTRONICS ENGINEERING	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
135	145	117.5	87.5		INFORMATION TECHNOLOGY	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
135	155.5	114.5	126	101	MECHANICAL ENGINEERING	Anna University Regional Campus - Tirunelveli Trivandrum Road Palayamkottai Tirunelveli District 627007	4020
135	162.5	144	101		Artificial Intelligence and Data Science	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
134.5	155.5	132.5	101.5		COMPUTER SCIENCE AND ENGINEERING	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
134.5	145.5	129	105		Computer Science and Engineering (Cyber Security)	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
134.5	148.5	135	86.5		Artificial Intelligence and Data Science	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
134.5	168.5	138.5	101		Artificial Intelligence and Data Science	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
134.5	148	106	103.5		COMPUTER SCIENCE AND ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
134.5	148	115.5	94.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
134.5	148.5		119.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
134	150	133	106.5		INFORMATION TECHNOLOGY	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
134	145.5	115	83.5		Mechatronics Engineering	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
134	141	120.5	85.5		Mechatronics Engineering	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
134	145.5	117	81.5		Artificial Intelligence and Data Science	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
134	168.5	155.5	124.5		COMPUTER SCIENCE AND ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
134	144	113.5	108		INFORMATION TECHNOLOGY	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
134	153	108			INFORMATION TECHNOLOGY	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
133.5	144.5	120	87.5		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Arni Arni to Devikapuram Road Thatchur Arni Thiruvannamalai District 632326	1015
133.5	157.5	125	114		AGRICULTURAL ENGINEERING	Saveetha Engineering College (Autonomous), Saveetha Nagar, Thandalam Post, Sriperumbudur Taluk, Kancheepuram District-602105.	1216
133.5	146	94.5	129		Artificial Intelligence and Data Science	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
133.5	142	129.5			Artificial Intelligence and Data Science	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
133.5	148.5	132	98.5		Artificial Intelligence and Data Science	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
133.5	147.5	122	111.5		Computer Science and Engineering (Cyber Security)	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
133.5	144	107.5			ELECTRICAL AND ELECTRONICS ENGINEERING	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
133.5	154	96.5	83		ELECTRONICS AND COMMUNICATION ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
133	144.5	128	124.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
133	145.5	132.5	125.5	110.5	COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
133	142.5	117			Electronics Engineering (VLSI Design and Technology)	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
133	172.5	129	127		Artificial Intelligence and Data Science	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
133	158.5	83	134		INFORMATION TECHNOLOGY	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
133	145	114.5	125		INFORMATION TECHNOLOGY	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
133	151.5	143.5	118		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
133	143.5	125.5	121.5		MECHANICAL ENGINEERING	Government College of Engineering Melachokkanathapuram Bodinayakkanur Theni District 625582	5009
132.5	144.5	130	98.5		Artificial Intelligence and Data Science	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
132.5	153.5	135.5	115		CIVIL ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
132.5	144.5	125	92		CHEMICAL ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
132.5	145.5	116.5	115		MECHANICAL ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
132.5	143.5	137	108.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
132.5	155.5	128.5	117		COMPUTER SCIENCE AND ENGINEERING	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
132.5	156.5	100	100.5		COMPUTER SCIENCE AND ENGINEERING	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
132	152.5	136.5	89.5		Computer Science and Engineering (Cyber Security)	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
132	148	119	103		ELECTRICAL AND ELECTRONICS ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
132	154.5	119.5	90	118	COMPUTER SCIENCE AND ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
132	156.5	126	104.5		BIO TECHNOLOGY	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
132	143	125.5	83.5		COMPUTER SCIENCE AND ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
132	150	113.5	89		BIO MEDICAL ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
132	145.5	132.5	116.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
132	142	128	106.5		BIO MEDICAL ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
132	140	103	86.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
132	154	119	118	132	GEO INFORMATICS	Anna University Regional Campus - Tirunelveli Trivandrum Road Palayamkottai Tirunelveli District 627007	4020
132	145.5	114.5	117.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
131.5	163.5	143.5	93		Artificial Intelligence and Data Science	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
131.5	160	136.5	103		Artificial Intelligence and Data Science	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
131.5	147	132.5	90.5	108.5	COMPUTER SCIENCE AND ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
131.5	146.5	124	134.5	134	BIO MEDICAL ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
131.5	158	122.5	97		CIVIL ENGINEERING	V S B Engineering College (Autonomous), N.H.67, Covai Road, Karudayampalayam (Village & Post), Aravakurichi (TK), Karur-639111.	2622
131.5	151	138.5	112.5		Artificial Intelligence and Data Science	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
131.5	142.5	100.5	92.5		AUTOMOBILE ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
131.5	145	135.5			Computer Science and Engineering (Internet of Things)	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
131.5	153	130.5	97.5	129	PETRO CHEMICAL TECHNOLOGY	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
131.5	150.5	130.5	133.5		MECHANICAL ENGINEERING	Government College of Engineering Gandarvakottai Road Sengipatti Thanjavur District 613402	3464
131.5	148	95	95		CIVIL ENGINEERING	Velammal College of Engineering and Technology (Autonomous), Velammal Nagar, Viraganoor, Madurai -625009.	5986
131	159	114.5		88	CIVIL ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
131	148	129.5	103.5		COMPUTER SCIENCE AND ENGINEERING	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
131	142.5	136.5	102.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
131	158.5	144	112.5	122.5	Artificial Intelligence and Data Science	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
131	147	131.5	107		INFORMATION TECHNOLOGY	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
131	157	105.5	121.5	138	COMPUTER SCIENCE AND ENGINEERING	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
131	147.5	120.5	122.5		MECHANICAL ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
130.5	146.5	109	86.5		MECHANICAL ENGINEERING	Jeppiaar Institute of Technology (Autonomous), Jeppiaar Nagar, Kunnam Village,Sriperumbudur Taluk, Kanchipuram-631604.	1140
130.5	154.5	142.5	104		INFORMATION TECHNOLOGY	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
130.5	143	118.5	118.5	101	COMPUTER SCIENCE AND ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
130.5	144.5	138.5	89.5		COMPUTER SCIENCE AND ENGINEERING	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
130.5	149	108.5	111.5		CIVIL ENGINEERING	Mepco Schlenk Engineering College (Autonomous), Sivakasi,Mepco Engineering College Post,Virudhunagar District-626005.	4960
130	159	132	120		CIVIL ENGINEERING	Easwari Engineering College (Autonomous), Bharathi Salai, Ramapuram, Chennai-600089.	1304
130	146	107.5	119		ELECTRONICS AND COMMUNICATION ENGINEERING	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
130	154	124.5	110.5		Artificial Intelligence and Data Science	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
130	162.5	101	122.5		AGRICULTURAL ENGINEERING	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
130	144.5	140.5	107.5		Computer Science and Engineering (Cyber Security)	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
130	144	132.5	83.5	116.5	INFORMATION TECHNOLOGY	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
130	151	129.5	112.5		COMPUTER SCIENCE AND ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
130	145.5	117	89		Artificial Intelligence and Data Science	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
130	142	115			COMPUTER SCIENCE AND DESIGN	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
130	141	99			Computer Science and Engineering (Internet of Things)	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
130	148	108	96		MECHANICAL ENGINEERING	PSNA College of Engineering and Technology (Autonomous), Kothandaraman Nagar, Muthanampatti (PO), Dindigul-624622.	5910
129.5	150.5	118.5	113		Artificial Intelligence and Data Science	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
129.5	136	126.5	114		INFORMATION TECHNOLOGY	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
129.5	144	104.5	104		COMPUTER SCIENCE AND ENGINEERING	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
129	165.5	80.5	141		BIO MEDICAL ENGINEERING	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
129	151.5	129.5	104		INFORMATION TECHNOLOGY	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
129	147	106	108		ELECTRONICS AND COMMUNICATION ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
129	148.5	129.5	123.5	133.5	Computer Science and Engineering (Cyber Security)	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
129	147.5	116.5	107		CIVIL ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
129	143.5	123	116.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
129	144.5	123.99	112.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
128.5	163	132	101		ROBOTICS AND AUTOMATION	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
128.5	148	124.5	101		Artificial Intelligence and Data Science	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
128.5	156	129.5	102.5		Artificial Intelligence and Data Science	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
128.5	138	121.5	95		COMPUTER SCIENCE AND ENGINEERING	Nandha College of Technology, 235, Chennimalaipalayam Road, Pitchandampalayam Post, Veppampalayam Village, Erode-638052.	2752
128.5	144.5	126	107.5		ELECTRICAL AND ELECTRONICS ENGINEERING	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
128.5	138	124.5			COMPUTER SCIENCE AND BUSSINESS SYSTEM	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
128	142	118.5	98.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
128	148	131	89		ELECTRONICS AND COMMUNICATION ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
128	146.5	121	98		ELECTRONICS AND COMMUNICATION ENGINEERING	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
128	139	132	90		ELECTRICAL AND ELECTRONICS ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
128	142	129.5	89		Computer Science and Engineering (Cyber Security)	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
127.5	148.5	119.5	109		Artificial Intelligence and Data Science	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
127.5	153	122.5	117		Artificial Intelligence and Data Science	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
127.5	149	128	125		COMPUTER SCIENCE AND ENGINEERING	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
127.5	154.5	123.5	112.5		ELECTRONICS AND COMMUNICATION ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
127	141	118	116		Computer Science and Engineering (Cyber Security)	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
127	148	121.5	116.5		COMPUTER SCIENCE AND ENGINEERING	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
127	134.5	114	93.5		MECHANICAL ENGINEERING	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
127	153.5	100.5	125		BIO MEDICAL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
127	140	122	100		ELECTRICAL AND ELECTRONICS ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
127	172	169	140.5		BIO MEDICAL ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
127	147.5	140.5	110		ELECTRONICS AND COMMUNICATION ENGINEERING	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
127	142.5	96.5	100.5		Artificial Intelligence and Data Science	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
126.5	148.5	102.5	119.5		BIO MEDICAL ENGINEERING	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
126.5	143.5	113			ELECTRICAL AND ELECTRONICS ENGINEERING	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
126.5	147	125	107		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
126.5	146	110.5	105.5	111	Artificial Intelligence and Data Science	St. Joseph College of Engineering, Trinity Campus, Nemili B Beemanthangal Village, Sriperumbudur, Kancheepuram District, Chennai-602105.	1325
126.5	146	139.5	84.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
126.5	145	123.5	127	115	CIVIL ENGINEERING	Dr Mahalingam College of Engineering and Technology (Autonomous), Mackkinaickenpatti Post, Udumalai Road, Pollachi, Coimbatore-642003.	2706
126.5	148.5	126	119.5		BIO TECHNOLOGY	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
126.5	136	131	112.5		COMPUTER AND COMMUNICATION ENGINEERING	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
126.5	139.5	123.5	109.5	104	AERONAUTICAL ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
126.5	144.5	88.5	91		INFORMATION TECHNOLOGY	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
126.5	138	93.5			ELECTRONICS AND COMMUNICATION ENGINEERING	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
126	146.5	127.5	114		INFORMATION TECHNOLOGY	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
126	139	103	92		MECHANICAL ENGINEERING	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
125.5	146	129	118		ELECTRONICS AND COMMUNICATION ENGINEERING	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
125.5	152	138	104.5		Artificial Intelligence and Machine Learning	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
125.5	142	115	108.5		MEDICAL ELECTRONICS	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
125.5	141	132.5			COMPUTER SCIENCE AND BUSSINESS SYSTEM	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
125.5	143	123	110.5		INFORMATION TECHNOLOGY	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
125.5	139.5	126	91		ELECTRICAL AND ELECTRONICS ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
125.5	132.5	122	90		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
125.5	163	149	116.5		Artificial Intelligence and Data Science	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
125.5	163	143.5	83		INFORMATION TECHNOLOGY	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
125.5	149.5	101.5	91.5		Artificial Intelligence and Data Science	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
125.5	135.5	101	131		MECHANICAL ENGINEERING	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
125.5	144.5	114	112.5	99.5	MECHANICAL ENGINEERING	Anna University Regional Campus - Madurai Kanyakumari National Highway Keelakuilkudi Madurai District 625019	5010
125	145	113	97.5		BIO TECHNOLOGY	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
125	149	120.5	118.5		MECHANICAL ENGINEERING	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
125	140.5	127.5	108.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
125	151	130	125		INFORMATION TECHNOLOGY	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
125	139	123.5	91.5		INFORMATION TECHNOLOGY	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
125	142.5	111	114		Artificial Intelligence and Data Science	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
125	146	129	132		CIVIL ENGINEERING	Government College of Engineering Gandarvakottai Road Sengipatti Thanjavur District 613402	3464
125	165	145.5	105		COMPUTER SCIENCE AND ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
125	143	110	96		COMPUTER SCIENCE AND ENGINEERING	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
125	132.5	105.5			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
124.5	138	115.5	92.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
124.5	158.5	98	99		AUTOMOBILE ENGINEERING	Velammal Engineering College (Autonomous), Velammal Nagar, Ambattur-Redhills Road, Surapet, Thiruvallur, Chennai-600066.	1120
124.5	146.5	131	91.5		INFORMATION TECHNOLOGY	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
124.5	155	142.5	131		INFORMATION TECHNOLOGY	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
124.5	148.5	123.5	108		ELECTRONICS AND COMMUNICATION ENGINEERING	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
124.5	140.5	118.5	110	85.5	Mechatronics Engineering	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
124.5	159.5	146.5	127		Artificial Intelligence and Data Science	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
124.5	142	105.5	107.5		MECHANICAL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
124.5	131.5	121	109		Computer Science and Engineering (Cyber Security)	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
124.5	148	102	121.5		Computer Science and Engineering (Cyber Security)	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
124.5	135.5	109	87		ELECTRONICS AND COMMUNICATION ENGINEERING	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
124.5	133	121.5	104.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
124.5	137.5	105.5	103.5		COMPUTER SCIENCE AND ENGINEERING	P.S.R.R College of Engineering, Appayanaickenpatti, Sevalpatti, Sivakasi, Virudhunagar -626140.	4995
124.5	146	123.5	121	124	CIVIL ENGINEERING	Government College of Engineering Melachokkanathapuram Bodinayakkanur Theni District 625582	5009
124	146.5	116.5	106		INFORMATION TECHNOLOGY	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
124	145.5	122	107.5	94.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
124	144	134	114.5		BIO MEDICAL ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
124	142.5	93.5	116.5		COMPUTER SCIENCE AND ENGINEERING	Jayaraj Annapackiam CSI College of Engineering, Margoschis Nagar, Nazareth, Thoothukudi District-628617.	4957
123.5	141	85.5	107.5		Artificial Intelligence and Data Science	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
123.5	138.5	111			Mechatronics Engineering	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
123	162.5	125	114		COMPUTER SCIENCE AND ENGINEERING	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
123	142	130	94		ELECTRONICS AND COMMUNICATION ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
123	142.5	114	87		MECHANICAL ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
123	140	115			Computer Science and Engineering (Cyber Security)	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
122.5	153.5	142.5	133.5		CIVIL ENGINEERING	Government College of Engineering Chettikkarai Post Dharmapuri District 635704	2369
122.5	144.5	126.5	108.5		BIO TECHNOLOGY	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
122.5	132	106.5	98.5		MECHANICAL ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
122.5	144	106	121		ELECTRONICS AND COMMUNICATION ENGINEERING	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
122.5	143	99	86		COMPUTER SCIENCE AND ENGINEERING	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
122.5	136.5	107.5	112		Computer Science and Engineering (Cyber Security)	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
122	135	103	98		AUTOMOBILE ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
122	134.5	102	104		Computer Science and Engineering (Cyber Security)	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
122	149	133.5	120		CIVIL ENGINEERING	Sona College of Technology (Autonomous), Sona Nagar, Thiagarajar Polytechnic College Road, Suramangalam (P.O),Salem District-636005.	2618
122	151	130	111.5		INFORMATION TECHNOLOGY	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
122	136	119	111.5		MECHANICAL ENGINEERING	K. Ramakrishnan College of Engineering (Autonomous), Kariyamanickam Road, Samayapuram, Tiruchirappalli-621112.	3830
122	130.5	96	91.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
121.5	139	103	113.5		MECHANICAL ENGINEERING	University College of Engineering Kancheepuram Ponnerikarai Campus NH4 Chennai-Bangalore Highway Karaipettai Village & Post Kancheepuram District 631552	1026
121.5	137	119	103.5		MECHANICAL ENGINEERING	St. Joseph's Institute of Technology (Autonomous), Jeppiaar Nagar, Old Mamallapuram Road, Kanchipuram, Chennai-600119.	1149
121.5	146	137	90		Computer Science and Engineering (Cyber Security)	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
121.5	136	128	109.5	119.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
121.5	144	114	107		Mechatronics Engineering	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
121.5	129.5	119	85.5		Computer Science and Engineering (Cyber Security)	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
121.5	136.5	117	127.5		PETRO CHEMICAL TECHNOLOGY	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
121.5	141	102			ELECTRICAL AND ELECTRONICS ENGINEERING	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
121.5	138	95			Computer Science and Engineering (Cyber Security)	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
121.5	130	112.5	115		Artificial Intelligence and Data Science	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
121	142	110	91		Artificial Intelligence and Data Science	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
121	136	99	119.5		Artificial Intelligence and Data Science	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
121	125	107.5	115.5		BIO TECHNOLOGY	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
121	160	132.5	108.5		COMPUTER SCIENCE AND ENGINEERING	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
121	144	114	99.5	138.5	Artificial Intelligence and Data Science	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
121	144.5	113.5	95	85.5	COMPUTER SCIENCE AND ENGINEERING	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
120.5	146	117.5	115.5		ELECTRONICS AND COMMUNICATION ENGINEERING	St. Joseph College of Engineering, Trinity Campus, Nemili B Beemanthangal Village, Sriperumbudur, Kancheepuram District, Chennai-602105.	1325
120.5	137.5	101	99		INFORMATION TECHNOLOGY	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
120.5	158.5	123.5	97.5		INFORMATION TECHNOLOGY	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
120.5	135.5	115	128		AGRICULTURAL ENGINEERING	V.S.B. College of Engineering Technical Campus (Autonomous), S.F. No.91/2A,91/2B,252, 253/1, Solavampalayam Village, Kinathukadavu, Pollachi Taluk, Coimbatore District-642109.	2357
120.5	146.5	127.5	111	135.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
120.5	137	110			ELECTRICAL AND ELECTRONICS ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
120.5	142	105	109		COMPUTER SCIENCE AND ENGINEERING	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
120	144	114	105	98	COMPUTER SCIENCE AND ENGINEERING	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
120	142	126.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
120	143	112.5	116.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
120	144	124			ELECTRONICS AND COMMUNICATION ENGINEERING	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
119.5	134	109.5			FASHION TECHNOLOGY	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
119.5	144.5	113	106.5	124.5	Artificial Intelligence and Data Science	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
119.5	142	113.5	126		INFORMATION TECHNOLOGY	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
119.5	125.5		97		ELECTRICAL AND ELECTRONICS ENGINEERING	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
119.5	143.5		105		Artificial Intelligence and Data Science	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
119.5	146.5	128.5	128		CIVIL ENGINEERING	Anna University Regional Campus - Madurai Kanyakumari National Highway Keelakuilkudi Madurai District 625019	5010
119	127	114	105		CHEMICAL ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
119	141.5	102.5	106		MECHANICAL ENGINEERING	Nehru Institute of Engineering and Technology (Autonomous), Nehru Gardens, Thirumalayampalayam (Post), Coimbatore-641105.	2729
119	129	111	114		INFORMATION TECHNOLOGY	Nandha College of Technology, 235, Chennimalaipalayam Road, Pitchandampalayam Post, Veppampalayam Village, Erode-638052.	2752
119	142	118.5	103		Artificial Intelligence and Data Science	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
119	147.5	120.5	110.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
118.5	142	113.5	112.5		INFORMATION TECHNOLOGY	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
118.5	142	96.5	126.5		COMPUTER SCIENCE AND ENGINEERING	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
118.5	136.5	116	82.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
118.5	139.5	128.5	91.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
118.5	137	116.5	91.5		MEDICAL ELECTRONICS	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
118.5	154.5	118.5	88		INFORMATION TECHNOLOGY	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
118.5	132.5	104	97.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
118	143	126	87		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
118	120.5	101.5	116		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
118	131.5	93	107		ELECTRONICS AND COMMUNICATION ENGINEERING	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
118	124.5	116.5	85		Artificial Intelligence and Data Science	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
118	134.5	117.5	100.5		INFORMATION TECHNOLOGY	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
118	142.5	107	100.5		Artificial Intelligence and Data Science	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
118	143.5	123.5	132.5		COMPUTER SCIENCE AND ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
118	133.5	111	84	105.5	MECHANICAL ENGINEERING	Hindusthan Institute of Technology (Autonomous), Othakkalmandapam Post, Coimbatore-641032.	2740
118	148	106.5	111.5		AGRICULTURAL ENGINEERING	KIT - Kalaignarkarunanidhi Institute of Technology (Autonomous), S.F.No. 282,S.F.No. 283 Kannampalayam Post, Coimbatore-641402.	2750
118	140	121	96		ELECTRONICS AND COMMUNICATION ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
118	138.5	102	98		Mechanical Engineering (Automobile)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
118	137.5	106	105		INFORMATION TECHNOLOGY	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
118	134.5	111	85		COMPUTER SCIENCE AND ENGINEERING	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
117.5	140	114	115.5		MECHANICAL ENGINEERING	Vel Tech Multi Tech Dr Rangarajan Dr Sakunthala Engineering College (Autonomous), 42, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1118
117.5	141	104.5	83.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
117.5	142.5	122.5	101.5		Mechatronics Engineering	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
117.5	145.5	122	94.5	99	Artificial Intelligence and Data Science	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
117.5	129	86	121.5		INFORMATION TECHNOLOGY	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
117.5	135	109.5	106		ELECTRONICS AND COMMUNICATION ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
117.5	132.5	119			ELECTRONICS AND COMMUNICATION ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
117.5	141	126.5	83.5		ELECTRICAL AND ELECTRONICS ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
117.5	147	109.5	88.5		CIVIL ENGINEERING	Saranathan College of Engineering (Autonomous), Venkateswara Nagar, Edamalaipattipudur Post, Panjappur Village, Srirangam Taluk, Tiruchirappalli-620012.	3819
117.5	142	104.5			BIO MEDICAL ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
117.5	136.5	109.5	102		ELECTRONICS AND COMMUNICATION ENGINEERING	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
117.5	127	97.5			COMPUTER SCIENCE AND BUSSINESS SYSTEM	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
117.5	156	117.5	111.5		COMPUTER SCIENCE AND ENGINEERING	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
117	152.5	109.5	125		Artificial Intelligence and Data Science	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
117	120	109	91.5		Artificial Intelligence and Data Science	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
117	135	122	80		INFORMATION TECHNOLOGY	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
117	125	118			COMPUTER SCIENCE AND DESIGN	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
117	154.5	110.5	136		PETROLEUM ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
117	129	115.5	102.5		MECHANICAL ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
117	153.5	129	99.5		Artificial Intelligence and Data Science	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
117	140	121.5	102		ELECTRONICS AND COMMUNICATION ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
117	154.5	140	115.5		INFORMATION TECHNOLOGY	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
117	148	118	129.5		Artificial Intelligence and Data Science	Renganayagi Varatharaj College of Engineering, Salvarpatti Village & Post, Thayilpatti Via, Sivakasi Taluk, Virudhunagar-626128.	4676
116.5	118				CIVIL ENGINEERING	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
116.5	135.5	105			ELECTRONICS AND COMMUNICATION ENGINEERING	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
116.5	142	109.5	107		ELECTRONICS AND COMMUNICATION ENGINEERING	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
116.5	151.5	131.5	109.5		COMPUTER SCIENCE AND ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
116.5	138	119.5	92		INFORMATION TECHNOLOGY	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
116.5	144.5	135.5	115		INFORMATION TECHNOLOGY	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
116.5	132	91	90.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
116.5	146	107	95.5		COMPUTER SCIENCE AND ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
116.5	143	94	130.5		FOOD TECHNOLOGY	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
116.5	121	99	101		ROBOTICS AND AUTOMATION	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
116.5	144.5	118	124		COMPUTER SCIENCE AND ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
116.5	135	122.5	119	89.5	MECHANICAL ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
116.5	137.5	111.5	100		COMPUTER SCIENCE AND ENGINEERING	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
116.5	127	102.5	94		CIVIL ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
116.5	146	106.5	104		INFORMATION TECHNOLOGY	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
116	136.5	125.5	81.5		COMPUTER SCIENCE AND ENGINEERING	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
116	139	88	104		COMPUTER SCIENCE AND ENGINEERING	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
116	149	129.5	111.5		Artificial Intelligence and Data Science	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
116	143.5	126	116.5	134.5	Artificial Intelligence and Data Science	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
116	132.5	125.5	124		BIO MEDICAL ENGINEERING	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
116	145.5	92	93.5		INFORMATION TECHNOLOGY	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
116	134	97			INFORMATION TECHNOLOGY	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
116	124	94.5			CIVIL ENGINEERING	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
115.5	139	121	98		CIVIL ENGINEERING	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
115.5	137.5	103.5			BIO MEDICAL ENGINEERING	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
115.5	136	96	107		Computer Science and Engineering (Cyber Security)	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
115.5	143	112.5			ELECTRONICS AND COMMUNICATION ENGINEERING	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
115.5	133.5	125	85.5		MECHANICAL ENGINEERING	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
115.5	130	116	80.5	83	Cyber Security	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
115.5	142.5	87.5	88		COMPUTER SCIENCE AND ENGINEERING	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
115.5	155	137	134.5		Artificial Intelligence and Data Science	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
115.5	134.5	121	105.5		CIVIL ENGINEERING	Francis Xavier Engineering College (Autonomous), 103 G2, By Pass Road, Vannarpettai, Tirunelveli-627003.	4955
115.5	161	128.5	96		Artificial Intelligence and Data Science	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
115	135.7346939	112	106.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
115	141	128.5	95		INFORMATION TECHNOLOGY	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
115	115.5	84.5	92.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
115	122	100.5	102.5		COMPUTER SCIENCE AND ENGINEERING	J.K.K.Nataraja College of Engineering and Technology, Sf No. 147/1,2,4 Komarapalayam Amani, Thattankuttai Panchayat, Tiruchengode, Namakkal-638183.	2647
115	132	101	104		ELECTRONICS AND COMMUNICATION ENGINEERING	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
115	119				ELECTRICAL AND ELECTRONICS ENGINEERING	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
114.5	139	95	79.5		MECHANICAL ENGINEERING	University College of Engineering Arni Arni to Devikapuram Road Thatchur Arni Thiruvannamalai District 632326	1015
114.5	139	126.5	102.5		INFORMATION TECHNOLOGY	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
114.5	136.5	97	85		BIO MEDICAL ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
114.5	139	90	80.5	122	COMPUTER SCIENCE AND ENGINEERING	Bharathiyar Institute of Engineering for Women, 43/3, Deviyakurichi, Attur Taluk,Salem District-636112.	2643
114.5	136	92.5	104		FOOD TECHNOLOGY	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
114.5	142	121.5	90.5		Artificial Intelligence and Data Science	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
114.5	121	93			ELECTRONICS AND COMMUNICATION ENGINEERING	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
114	134	89	89		ELECTRONICS AND COMMUNICATION ENGINEERING	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
114	140.5	127.5	116		ELECTRONICS AND COMMUNICATION ENGINEERING	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
114	124.5	110.5	88.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
114	127.5	100	83		INFORMATION TECHNOLOGY	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
114	133	116	110		MECHANICAL ENGINEERING	Velalar College of Engineering and Technology (Autonomous), Perundurai Road Thindal Post, Erode-638012.	2723
114	139	122	97		Artificial Intelligence and Data Science	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
114	127	102	116.5		ELECTRICAL AND ELECTRONICS ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
114	132	89.5	107.5		MECHANICAL ENGINEERING	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
114	142	127.5	108.5		COMPUTER SCIENCE AND ENGINEERING	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
114	134	108.5	105.5		MECHANICAL ENGINEERING	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
114	137.5	90.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
114	133.5	83.5	89.5		ELECTRONICS AND COMMUNICATION ENGINEERING	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
113.5	134	99.5	104		COMPUTER SCIENCE AND ENGINEERING	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
113.5	145	104	88	111.5	COMPUTER SCIENCE AND ENGINEERING	St. Joseph College of Engineering, Trinity Campus, Nemili B Beemanthangal Village, Sriperumbudur, Kancheepuram District, Chennai-602105.	1325
113.5	141.5	103	102		INFORMATION TECHNOLOGY	St. Joseph College of Engineering, Trinity Campus, Nemili B Beemanthangal Village, Sriperumbudur, Kancheepuram District, Chennai-602105.	1325
113.5	125.5	101			MECHANICAL ENGINEERING	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
113.5	133	104	113		Artificial Intelligence and Data Science	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
113.5	144	133.5	100.5		INFORMATION TECHNOLOGY	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
113.5	132.5	119	104		MECHANICAL ENGINEERING	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
113.5	129	95	118		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
113.5	138	110.5	87.5		COMPUTER SCIENCE AND ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
113.5	134.5	86.5	100.5		MECHANICAL ENGINEERING	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
113	140	120	105		Electronics Engineering (VLSI Design and Technology)	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
113	144	107.5	125		Electronics Engineering (VLSI Design and Technology)	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
113	147	139	107	108	ELECTRONICS AND COMMUNICATION ENGINEERING	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
113	117.5	98			Computer Science and Engineering (Cyber Security)	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
113	134.5	102.5			MECHANICAL ENGINEERING	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
113	140	123	91		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
113	144	103.5	104		ELECTRONICS AND COMMUNICATION ENGINEERING	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
113	138.5	92.5	101.5		COMPUTER SCIENCE AND ENGINEERING	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
113	129.5	103.5			COMPUTER SCIENCE AND ENGINEERING	Arunachala Hitech Engineering College (formerly Lourdes Mount College of Engineering and Technology), Marthandam-Karungal Road, Chundavilai Mullanganavilai, Nattalam Post, Nattalam, Kanyakumari -629195.	4677
113	145.5	118.5	100		COMPUTER SCIENCE AND ENGINEERING	SACS M.A.V.M.M. Engineering College, 446, Melur - Alagarkoil Road, Kidaripatti (PO), Alagarkoil Via, Melur Taluk, Madurai-625301.	5915
112.5	139.5	130	126		Artificial Intelligence and Data Science	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
112.5	126.5	94.5	95		Computer Science and Engineering (Cyber Security)	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
112.5	138.5	128.5	100		Artificial Intelligence and Data Science	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
112.5	135.5	100	102.5		INFORMATION TECHNOLOGY	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
112.5	129.5	115.5	114		ELECTRICAL AND ELECTRONICS ENGINEERING	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
112.5	144	127.5	103		ELECTRICAL AND ELECTRONICS ENGINEERING	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
112.5	130.5	116	92.5		ELECTRICAL AND ELECTRONICS ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
112.5	154	86.5	110.5		COMPUTER SCIENCE AND ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
112	135.5	114	101		MECHANICAL ENGINEERING	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
112	144.5	126.5	108.5		Artificial Intelligence and Data Science	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
112	140	113.5	104		Computer Science and Engineering (Cyber Security)	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
112	129.5	107.5	92.5		COMPUTER SCIENCE AND ENGINEERING	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
112	136	110.5	104.5		MECHANICAL ENGINEERING	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
112	127.5	117	85		ELECTRICAL AND ELECTRONICS ENGINEERING	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
112	146.5	110	100		Artificial Intelligence and Data Science	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
112	138		121		ELECTRICAL AND ELECTRONICS ENGINEERING	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
112	135.5	98.5	96		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
111.5	154	93.5	122	132	CHEMICAL ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
111.5	167	160	120.5		INFORMATION TECHNOLOGY	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
111.5	148.5		92		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
111.5	150.5	133	111.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
111.5	143.5	108.5	101.5	82.5	Artificial Intelligence and Data Science	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
111.5	132	89			Mechanical and Mechatronics Engineering (Additive Manufacturing)	SNS College of Engineering (Autonomous), Sathy Main Road, Kurumbapalayam Post, Coimbatore-641107.	2734
111.5	121	109.5	103		BIO TECHNOLOGY	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
111.5	137.5	112.5	113	113.5	AGRICULTURAL ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
111.5	137	116.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
111.5	145				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
111	146	113	112		Artificial Intelligence and Data Science	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
111	127.5	110			Computer Science and Engineering (Cyber Security)	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
111	133	99.5	98		Artificial Intelligence and Data Science	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
111	137	123.5	107	89.5	CIVIL ENGINEERING	Builders Engineering College (Autonomous), EBET Knowledge Park, Erode Road Nathakadaiyur, Kangeyam, Tiruppur-638108.	2656
111	124.5	94	90.5		MECHANICAL ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
111	140	115	91	99.5	COMPUTER SCIENCE AND ENGINEERING	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
111	135	111.5	100.5		CIVIL ENGINEERING	Kongunadu College of Engineering and Technology (Autonomous), Tholurpatti, Thottiam, Tiruchirappalli-621215.	3826
110.5	119	113			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
110.5	122.5	107.5	101		ELECTRICAL AND ELECTRONICS ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
110.5	114				MECHANICAL AND AUTOMATION ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
110.5	134.5	106	113		ELECTRONICS AND COMMUNICATION ENGINEERING	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
110.5	137	111	92.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
110.5	164	145	127		INFORMATION TECHNOLOGY	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
110.5	128.5	92.5	108.5		INFORMATION TECHNOLOGY	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
110.5	147	121	93		Artificial Intelligence and Data Science	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
110	127	84	95		CIVIL AND STRUCTUTURAL ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
110	142.5	108.5			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
110	128.5	119	113.5		AGRICULTURAL ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
110	131	121.5	96.5		INFORMATION TECHNOLOGY	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
110	139.5	121	115		Artificial Intelligence and Data Science	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
110	126.5	102	102.5		INFORMATION TECHNOLOGY	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
110	126.5	120.5			Mechatronics Engineering	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
110	125	106.5	104		ELECTRONICS AND COMMUNICATION ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
109.5	143	99	103		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
109.5	117.5	90.5	96.5		ELECTRONICS AND COMMUNICATION ENGINEERING	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
109.5	132.5	125	96		COMPUTER SCIENCE AND ENGINEERING	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
109.5	131	86.5			FOOD TECHNOLOGY	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
109.5	133	104.5	95.5		M.Tech. Computer Science and Engineering (Integrated 5 years)	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
109.5	139.5	111	107		BIO MEDICAL ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
109.5	123.5	91.5	80.5		ELECTRICAL AND ELECTRONICS ENGINEERING	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
109.5	155	124.5	134		Artificial Intelligence and Data Science	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
109.5	118		105.5		INFORMATION TECHNOLOGY	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
109	142.5	84	113		CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Tindivanam Melpakkam Tindivanam Villupuram District 604001	1014
109	111.5	102	97		AERONAUTICAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
109	123	110	109.5		CIVIL ENGINEERING	Vivekanandha College of Engineering for Women (Autonomous), Sathiyanaickenpalayam Village, Elayampalayam, Tiruchengode, Namakkal District-637205.	2620
109	135	114.5	97		COMPUTER SCIENCE AND ENGINEERING	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
109	138.5	126.5	91		Artificial Intelligence and Data Science	Arunachala Hitech Engineering College (formerly Lourdes Mount College of Engineering and Technology), Marthandam-Karungal Road, Chundavilai Mullanganavilai, Nattalam Post, Nattalam, Kanyakumari -629195.	4677
109	130.5	95	83.5		Artificial Intelligence and Data Science	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
109	142.5	107	86		Artificial Intelligence and Data Science	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
108.5	120	103.5	83		INFORMATION TECHNOLOGY	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
108.5	128.5	95.5	105		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
108.5	114	91.5	112.5		Artificial Intelligence and Data Science	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
108.5	110.5	102	89		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
108.5	137.5	133.5	112.5		COMPUTER SCIENCE AND ENGINEERING	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
108.5	132	110	115.5		Mechatronics Engineering	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
108.5	130.5	110			COMPUTER SCIENCE AND BUSSINESS SYSTEM	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
108.5	121.5	91.5	92.5		BIO MEDICAL ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
108.5	112	95	91		MECHANICAL ENGINEERING	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
108.5	123	96	96.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
108.5	127.5	100			Artificial Intelligence and Data Science	P.S.R.R College of Engineering, Appayanaickenpatti, Sevalpatti, Sivakasi, Virudhunagar -626140.	4995
108.5	135.5	127.5	127		Artificial Intelligence and Data Science	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
108	126	107.5	118.5		Artificial Intelligence and Data Science	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
108	131	118.5			MECHANICAL ENGINEERING	Loyola Institute of Technology, Palanchur, Mevalurkuppam, B village, Nazarathpet Post, Sriperumpudur Taluk, Kanchipuram District, Chennai-600123.	1225
108	125	95.5	110		ELECTRONICS AND COMMUNICATION ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
108	152	92.5	102		COMPUTER SCIENCE AND ENGINEERING	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
108	118	97.5	101		Artificial Intelligence and Data Science	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
108	120	95	110	107.5	INFORMATION TECHNOLOGY	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
108	114	94.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
108	139	119.5	87		COMPUTER SCIENCE AND ENGINEERING	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
108	132.5	102.5			INFORMATION TECHNOLOGY	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
108	133.5	115.5	102.5		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
108	138	104.5	99.5		ELECTRICAL AND ELECTRONICS ENGINEERING	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
108	114	103			BIO TECHNOLOGY	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
108	137	97.5			COMPUTER SCIENCE AND ENGINEERING	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
108	124	114.5	98		ELECTRONICS AND COMMUNICATION ENGINEERING	St. Mother Theresa Engineering College, Vagaikulam, Mudivaithanendal Post, Tuticorin District-628102.	4933
108	126	107	87.5		ELECTRICAL AND ELECTRONICS ENGINEERING	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
107.5	110	109.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
107.5	137.5	115.5	128.5		INFORMATION TECHNOLOGY	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
107.5	142.5	111.5	108		COMPUTER SCIENCE AND ENGINEERING	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
107.5	146.5	111	110.5		CIVIL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
107.5	109	88			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
107	126	109.5	110.5		COMPUTER SCIENCE AND ENGINEERING	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
107	128.5	104.5	103		INFORMATION TECHNOLOGY	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
107	129	106.5	108.5		CIVIL ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
107	139	113	102	107.5	Artificial Intelligence and Data Science	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
107	143.5	124	112		CIVIL ENGINEERING	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
107	120.5	109.5	89.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
107	128	86	97.5		MECHANICAL ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
107	111	85			CIVIL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
107	119		114		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
107	132.5	112.5			CIVIL ENGINEERING	Kamaraj College of Engineering and Technology (Autonomous), S.P.G.C.Nagar Post Box12, K.Vellakulam, Virudhunagar-626001.	4959
107	131.5	96	99.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
107	127		102		BIO MEDICAL ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
107	109.5	84	84		INFORMATION TECHNOLOGY	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
106.5	144.5	125	109		COMPUTER SCIENCE AND ENGINEERING	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
106.5	139	112	80.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
106.5	140	109.5	93.5		COMPUTER SCIENCE AND ENGINEERING	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
106.5	132.5	92.5	119.5		INFORMATION TECHNOLOGY	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
106.5	142.5	93	101.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
106.5	123	104	110.5		INFORMATION TECHNOLOGY	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
106.5	109	100.5			AGRICULTURAL ENGINEERING	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
106.5	133	98.5	114		Artificial Intelligence and Data Science	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
106.5	130.5	108	125.5		CIVIL ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
106.5	131.5	131	116.5		BIO MEDICAL ENGINEERING	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
106.5	116	85			MECHANICAL ENGINEERING	Renganayagi Varatharaj College of Engineering, Salvarpatti Village & Post, Thayilpatti Via, Sivakasi Taluk, Virudhunagar-626128.	4676
106	137.5	126	108		Computer Science and Engineering (Cyber Security)	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
106	128	120.5	118		Artificial Intelligence and Data Science	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
106	127	108.5	91		ELECTRICAL AND ELECTRONICS ENGINEERING	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
106	143.5	121.5	89.5		Artificial Intelligence and Data Science	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
106	126	102.5	85		COMPUTER SCIENCE AND ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
106	136.5	133	93.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
106	137	92	116.5	111	Artificial Intelligence and Data Science	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
106	112	93	80		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
106	149	122.5	132.5		Artificial Intelligence and Data Science	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
106	138	98	124		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
106	128.5	103	106		COMPUTER SCIENCE AND BUSSINESS SYSTEM	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
106	142.5	138	105.5		ELECTRONICS AND COMMUNICATION ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
106	133.5	106	93.5		MECHANICAL ENGINEERING	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
106	115	106			ELECTRICAL AND ELECTRONICS ENGINEERING	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
105.5	142.5	130.5	87		INFORMATION TECHNOLOGY	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
105.5	135	95	103		Artificial Intelligence and Data Science	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
105.5	112	87.5	86.5		COMPUTER SCIENCE AND ENGINEERING	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
105.5	124.5	112			ELECTRONICS AND COMMUNICATION ENGINEERING	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
105.5	138.5	127.5	91		ELECTRONICS AND COMMUNICATION ENGINEERING	Mahendra College of Engineering, 12th KM Attur Main Road, Minnampalli, Salem-636106.	2623
105.5	108.5	98	108		MECHANICAL ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
105.5	132.5	116.5	82		COMPUTER SCIENCE AND ENGINEERING	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
105.5	139.5	117	108.5		COMPUTER SCIENCE AND ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
105.5	126.5	101	86		ELECTRICAL AND ELECTRONICS ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
105.5	145	117	98.5		BIO MEDICAL ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
105.5	151.5	132	132.5		INFORMATION TECHNOLOGY	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
105	138.5	103.5	106		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
105	146.5	91.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
105	149.5	145	98		ELECTRONICS AND COMMUNICATION ENGINEERING	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
105	128	97.5	104.5		CIVIL ENGINEERING	Meenakshi Sundararajan Engineering College (Autonomous), C/O I.I.E.T Society No.363, Arcot Road, Kodambakkam, Chennai-600024.	1309
105	129.5	105	98		ELECTRICAL AND ELECTRONICS ENGINEERING	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
105	142	109	93		COMPUTER SCIENCE AND ENGINEERING	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
105	114.5	89.5			Computer Science and Engineering (Cyber Security)	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
105	127.5	91			CIVIL ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
105	134.5	123	118.5	132	Artificial Intelligence and Data Science	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
105	136.5	121.5	98.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
105	134.5	89	121.5		Artificial Intelligence and Data Science	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
105	108	98	90.5		MECHANICAL ENGINEERING	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
104.5	130	114	87		COMPUTER SCIENCE AND ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
104.5	119	91	93		COMPUTER SCIENCE AND ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
104.5	121.5	106	106.5		AGRICULTURAL ENGINEERING	SRM Valliammai Engineering College (Autonomous), S.R.M. Nagar, Kattankulathur, Chengalpattu, Kancheepuram, Chennai-603203.	1422
104.5	120.5	102.5	113		PETROLEUM ENGINEERING	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
104.5	129	94.5	85		Artificial Intelligence and Data Science	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
104.5	128.5	88.5	116		Artificial Intelligence and Data Science	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
104.5	129	119	97.5		Computer Science and Engineering (Internet of Things)	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
104.5	112	95	90		Artificial Intelligence and Data Science	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
104.5	120	94	84.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
104.5	111.5	96.5	98		AERONAUTICAL ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
104.5	115.5	104	114		AGRICULTURAL ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
104.5	120	110			AERONAUTICAL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
104.5	125.5	99.5	89.5		COMPUTER SCIENCE AND ENGINEERING	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
104.5	119	102.5			MECHANICAL ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
104.5	127	107	93		INFORMATION TECHNOLOGY	Jayaraj Annapackiam CSI College of Engineering, Margoschis Nagar, Nazareth, Thoothukudi District-628617.	4957
104.5	105.5	88.5	99.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
104	113.5	102.5	94		COMPUTER SCIENCE AND ENGINEERING	E.S.College of Engineering and Technology, Chennai Trunk Road, Ayyankoilpattu, Villupuram-605602.	1428
104	105				MECHANICAL ENGINEERING	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
104	131.5	109.5	104		ELECTRONICS AND COMMUNICATION ENGINEERING	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
104	127.5	97	85.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
104	124.5	85	91	93	BIO MEDICAL ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
104	122	94	114.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
104	113.5	93	82.5		Mechatronics Engineering	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
104	105	98.5	82		COMPUTER SCIENCE AND ENGINEERING	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
104	145	112	88		ELECTRICAL AND ELECTRONICS ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
104	130	105	91.5		Artificial Intelligence and Data Science	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
104	114.5				CIVIL ENGINEERING	St. Xavier's Catholic College of Engineering (Autonomous), Chunkankadai, Kanyakumari District, Nagercoil-629003.	4971
104	124.5	109.5			Artificial Intelligence and Data Science	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
104	125.5	110.5	100		COMPUTER SCIENCE AND ENGINEERING	Vaigai College of Engineering, Therkutheru, Melur Taluk, Madurai-625122.	5532
104	120	84.5	97.5		COMPUTER SCIENCE AND ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
103.5	114.5	108.5	101.5		MECHANICAL ENGINEERING	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
103.5	136	123.5	106.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
103.5	118	90	95		Computer Science and Engineering (Cyber Security)	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
103.5	129.5	97	101		Artificial Intelligence and Data Science	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
103.5	125	94.5			CIVIL ENGINEERING	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
103.5	130.5	83.5	120.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
103.5	130		83.5		Artificial Intelligence and Data Science	Jayaraj Annapackiam CSI College of Engineering, Margoschis Nagar, Nazareth, Thoothukudi District-628617.	4957
103.5	143.5	111.5	115.5		COMPUTER SCIENCE AND ENGINEERING	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
103	133.5	96.5	93.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
103	109.5				Computer Science and Engineering (Cyber Security)	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
103	108.5		87.5		INFORMATION TECHNOLOGY	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
103	107.5	94.5			INFORMATION TECHNOLOGY	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
103	133	124.5	96.5		ELECTRICAL AND ELECTRONICS ENGINEERING	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
103	135	102	103.5		COMPUTER SCIENCE AND ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
103	110	98			ELECTRICAL AND ELECTRONICS ENGINEERING	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
103	127	110			COMPUTER SCIENCE AND BUSSINESS SYSTEM	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
103	119.5	87.5	111		CHEMICAL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
103	118.5		110		COMPUTER SCIENCE AND ENGINEERING	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
103	117	107	96		COMPUTER SCIENCE AND ENGINEERING	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
103	145.5	98.5	125		COMPUTER SCIENCE AND ENGINEERING	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
102.5	130	118	94.5		CIVIL ENGINEERING	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
102.5	127	112			ELECTRICAL AND ELECTRONICS ENGINEERING	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
102.5	103.5		100.5		COMPUTER SCIENCE AND ENGINEERING	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
102.5	118	107.5	90		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
102.5	127.5	84.5	86.5		COMPUTER SCIENCE AND ENGINEERING	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
102.5	127	121.5	94		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
102.5	125.5	87.5	110.5		BIO TECHNOLOGY	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
102.5	104	85	103		COMPUTER SCIENCE AND ENGINEERING	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
102.5	116.5	97	85		ELECTRONICS AND COMMUNICATION ENGINEERING	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
102.5	106.5	99.5	91.5		AGRICULTURAL ENGINEERING	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
102.5	129.5	121	103		ELECTRICAL AND ELECTRONICS ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
102.5	128.5	119			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
102.5	142	105.5	82.5		MECHANICAL ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
102.5	124		98		CIVIL ENGINEERING	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
102.5	118.5	106.5	99		ELECTRONICS AND COMMUNICATION ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
102.5	130.5	87	97.5		INFORMATION TECHNOLOGY	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
102.5	130.5	117.5	96.5		COMPUTER SCIENCE AND ENGINEERING	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
102.5	113	93	103		ELECTRICAL AND ELECTRONICS ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
102	117	105	90.5		COMPUTER SCIENCE AND ENGINEERING	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
102	122.5		88		AGRICULTURAL ENGINEERING	JNN Institute of Engineering (Autonomous), Ushaa Garden, 90, Kannigaipair Village, Uthukottai Taluk, Thiruvallur-601102.	1126
102	131	119.5	83.5		AERONAUTICAL ENGINEERING	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
102	118.5	95	98		Computer Science and Engineering (Cyber Security)	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
102	120.5	104.5	82.5		Computer Science and Engineering (Cyber Security)	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
102	127	102	100.5	87	ELECTRONICS AND COMMUNICATION ENGINEERING	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
102	121	87.5	106		ELECTRONICS AND COMMUNICATION ENGINEERING	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
102	120	115	100		CIVIL ENGINEERING	Sree Sakthi Engineering College (Autonomous), 899/1 & 898/2, Bettathapuram, Bilichi Village, Karamadai, Coimbatore-641104.	2673
102	137	89	108.5		AGRICULTURAL ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
102	113	104.5	104		BIO MEDICAL ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
102	139	99.5	102	121	BIO MEDICAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
102	122.5	101	101.5		Artificial Intelligence and Data Science	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
102	102.5		88		ELECTRICAL AND ELECTRONICS ENGINEERING	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
102	135.5	104.5	103.5		COMPUTER SCIENCE AND ENGINEERING	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
102	152	127	117		Artificial Intelligence and Data Science	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
102	139	93	125.5		Artificial Intelligence and Data Science	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
102	132	113.5	90		ELECTRONICS AND COMMUNICATION ENGINEERING	Renganayagi Varatharaj College of Engineering, Salvarpatti Village & Post, Thayilpatti Via, Sivakasi Taluk, Virudhunagar-626128.	4676
102	126.5		118.5		Artificial Intelligence and Data Science	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
101.5	119.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
101.5	146.5	120.5	96		CHEMICAL ENGINEERING	Vel Tech High Tech Dr.Rangarajan Dr.Sakunthala Engineering College (Autonomous), No. 60, Veltech Road, Avadi, Morai, Thiruvallur-600062.	1122
101.5	133.5	107.5	85.5		ELECTRONICS AND COMMUNICATION ENGINEERING	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
101.5	127	107.5			COMPUTER SCIENCE AND ENGINEERING	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
101.5	134.5	116	111		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
101.5	105	99.5	84.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
101.5	147	118	96		Artificial Intelligence and Data Science	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
101.5	146	135	145.5		Artificial Intelligence and Data Science	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
101.5	106.5	96	101.5		M.Tech. Computer Science and Engineering (Integrated 5 years)	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
101.5	120	97			Artificial Intelligence and Data Science	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
101.5	123.5	108	99.5		Computer Science and Engineering (Cyber Security)	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
101.5	134.5	130	95		CIVIL ENGINEERING	Knowledge Institute of Technology (Autonomous), KIOT Campus, Kakapalayam (PO), Salem-637504.	2653
101.5	133	115	130		AGRICULTURAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
101.5	134.5	102.5			ELECTRONICS AND COMMUNICATION ENGINEERING	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
101.5	113	103			MECHANICAL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
101.5	108.5	86	107		BIO TECHNOLOGY	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
101.5	115.5	92			INFORMATION TECHNOLOGY	Arunachala Hitech Engineering College (formerly Lourdes Mount College of Engineering and Technology), Marthandam-Karungal Road, Chundavilai Mullanganavilai, Nattalam Post, Nattalam, Kanyakumari -629195.	4677
101.5	126	89	100.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
101.5	127	118			Electrical and Computer Engineering	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
101.5	113				ELECTRICAL AND ELECTRONICS ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
101.5	110.5	109.5	103		ELECTRONICS AND COMMUNICATION ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
101	110.5	98.5	88		INFORMATION TECHNOLOGY	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
101	132.5	114.5	97.5		INFORMATION TECHNOLOGY	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
101	126	99	97.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
101	104	92	81.5		CIVIL ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
101	140.5	95.5	82		FOOD TECHNOLOGY	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
101	111.5	102.5	107.5		Computer Science and Engineering (Cyber Security)	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
101	110		107.5		CIVIL ENGINEERING	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
101	128.5	99	113.5		BIO TECHNOLOGY	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
101	121	120.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
100.5	147.5	120	105.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
100.5	138.5	116.5	98.5		COMPUTER SCIENCE AND ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
100.5	125.5	103.5	115.5		MECHANICAL ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
100.5	101	85.5			COMPUTER SCIENCE AND ENGINEERING	Annai Teresa College of Engineering, Thirunavalur, Ulundurpet Taluk, Villupuram District-607204.	1402
100.5	125				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
100.5	144.5	109.5	119		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
100.5	130.5	87	102		ELECTRONICS AND COMMUNICATION ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
100.5	119	105.5	84.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
100.5	126.5	96.5	93		FOOD TECHNOLOGY	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
100.5	137	99			AUTOMOBILE ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
100.5	123	79	100.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
100.5	123.5	100.5	97		MECHANICAL ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
100.5	123	91	80		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
100.5	144.5	105.5	113		Artificial Intelligence and Data Science	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
100.5	115.5	95	102.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
100.5	120.5	120	118		BIO MEDICAL ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
100.5	134	103			Artificial Intelligence and Data Science	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
100	125.5	99	89.5	120.5	BIO TECHNOLOGY	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
100	110	100			ELECTRONICS AND COMMUNICATION ENGINEERING	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
100	125	103	92		ELECTRICAL AND ELECTRONICS ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
100	114.5	83	83		Mechatronics Engineering	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
100	109	84			ROBOTICS AND AUTOMATION	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
100	132	105.5	98		Artificial Intelligence and Data Science	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
100	124.5	96	103	113.5	Artificial Intelligence and Data Science	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
100	116	87	97		COMPUTER SCIENCE AND ENGINEERING	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
100	141	87	85		COMPUTER SCIENCE AND ENGINEERING	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
100	125.5	103.5	103.5		Artificial Intelligence and Data Science	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
99.5	138.5	91	100		COMPUTER SCIENCE AND ENGINEERING	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
99.5	175	162.5	92.5		Artificial Intelligence and Data Science	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
99.5	113.5	96.5	104		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
99.5	112	103			Computer Science and Engineering (Cyber Security)	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
99.5	127.5	104	93		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
99.5	114.5	113			Artificial Intelligence and Data Science	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
99.5	120.5	109.5	108		COMPUTER SCIENCE AND ENGINEERING	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
99.5	136.5	117.5	103.5		BIO TECHNOLOGY	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
99.5	121.5	115	88.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
99.5	126.5	109	96.5	92.5	INFORMATION TECHNOLOGY	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
99.5	131.5	82	98.5		Artificial Intelligence and Data Science	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
99.5	125.5	107	97.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
99.5	117.5	102	96.5		MECHANICAL ENGINEERING	Kathir College of Engineering (Autonomous), WISDOM TREE, Avinashi Road, Neelambur, Coimbatore-641062.	2745
99.5	131	103	98.5	127.5	Bio Technology and Bio Chemical Engineering	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
99.5	118	91	86.5		Artificial Intelligence and Data Science	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
99.5	114	107	85.5		BIO MEDICAL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
99.5	115.5	88	95		BIO MEDICAL ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
99.5	126.5	126			CIVIL ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
99	142.5	87	120	112	CIVIL ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
99	119.5	102	85		Artificial Intelligence and Data Science	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
99	136.5	106	106		BIO MEDICAL ENGINEERING	Jerusalem College of Engineering (Autonomous), Velachery-Tambaram Main Road,Narayanapuram, Pallikkaranai,Chennai-600100.	1307
99	130	115	96.5		CHEMICAL ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
99	108.5	97.5	80.5		Artificial Intelligence and Data Science	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
99	111.5	100.5			MECHANICAL ENGINEERING	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
99	133	109	105		ELECTRONICS AND COMMUNICATION ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
99	129.5	95			MECHANICAL ENGINEERING	M.Kumarasamy College of Engineering (Autonomous), Thalavapalayam Post,Punjai Thottakkurichi Village, Karur Tk, Karur-639113.	2608
99	110.5	95	110.5		CIVIL ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
99	116	96.5	82.5	88.5	CHEMICAL ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
99	115.5	96.5	98		Safety and Fire Engineering	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
99	120	91.5	104.5		Artificial Intelligence and Data Science	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
99	109				BIO TECHNOLOGY	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
99	101				Artificial Intelligence and Data Science	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
99	123.5	87	86		COMPUTER SCIENCE AND ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
99	136.5	103.5	100		INFORMATION TECHNOLOGY	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
98.5	118	97	97		ELECTRONICS AND COMMUNICATION ENGINEERING	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
98.5	122.5	95	112		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
98.5	144	95.5	105.5		ELECTRONICS AND COMMUNICATION ENGINEERING	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
98.5	127.5	102.5			Artificial Intelligence and Data Science	Sri Balaji Chockalingam Engineering College, Irumbedu, Arni Taluk,Tiruvannamalai District-632317.	1513
98.5	117.5	88.5	84.5	102	BIO MEDICAL ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
98.5	142	117.5	84.5	129	COMPUTER SCIENCE AND ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
98.5	105.5	98.5	96.5		INFORMATION TECHNOLOGY	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
98.5	138.5	129	110.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
98.5	142	97.5			FOOD TECHNOLOGY	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
98.5	115.5	80	100	101.5	COMPUTER SCIENCE AND ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
98.5	106.5		98		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
98.5	147.5	136.5	106		ELECTRONICS AND COMMUNICATION ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
98.5	122	88	115		Artificial Intelligence and Data Science	St. Mother Theresa Engineering College, Vagaikulam, Mudivaithanendal Post, Tuticorin District-628102.	4933
98.5	114.5	97	91.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
98	134.5	111			COMPUTER SCIENCE AND BUSSINESS SYSTEM	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
98	119	102			COMPUTER SCIENCE AND ENGINEERING	Jaya College of Engineering and Technology, Poonamallee By Pass Road, Parivakkam, Chennai, Thiruvallur-600056.	1221
98	142.5	104.5	112.5		Artificial Intelligence and Data Science	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
98	111.5			103	CIVIL ENGINEERING	KCG college of Technology (Autonomous), Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1311
98	142.5	113	108.5		Artificial Intelligence and Data Science	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
98	135	125.5	108		COMPUTER SCIENCE AND ENGINEERING	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
98	102	95	94.5	84	ELECTRICAL AND ELECTRONICS ENGINEERING	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
98	124	93.5	111.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
98	124.5	109	109		BIO MEDICAL ENGINEERING	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
98	115	92.5			Artificial Intelligence and Data Science	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
98	108	88			CIVIL ENGINEERING	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
98	115	98	86.5		Computer Science and Engineering (Cyber Security)	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
98	128	89	93.5		CIVIL ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
98	101	84			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
98	101	97.5	88		MECHANICAL ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
97.5	140.5	133	117		INFORMATION TECHNOLOGY	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
97.5	117	111.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
97.5	126	97.5	95.5		INFORMATION TECHNOLOGY	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
97.5	130.5	117	104.5	114	Computer Science and Engineering (Cyber Security)	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
97.5	126.5	112.5	104		ELECTRICAL AND ELECTRONICS ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
97.5	127.5	110	95.5		INFORMATION TECHNOLOGY	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
97.5	124.5	102	106.5		ELECTRONICS AND COMMUNICATION ENGINEERING	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
97.5	115.5	98.5	97.5		CIVIL ENGINEERING	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
97.5	113.5	99.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Jayaraj Annapackiam CSI College of Engineering, Margoschis Nagar, Nazareth, Thoothukudi District-628617.	4957
97.5	132	97	80		COMPUTER SCIENCE AND ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
97.5	105.5	99.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
97.5	123				AGRICULTURAL ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
97	117	103	102		BIO MEDICAL ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
97	122	104	81		ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
97	128	103	115.5		INFORMATION TECHNOLOGY	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
97	125	104	107		ELECTRONICS AND COMMUNICATION ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
97	99	88.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
97	114.5	81.5	88.5		COMPUTER SCIENCE AND ENGINEERING	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
97	125.5	95.5	104.5		INFORMATION TECHNOLOGY	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
97	97.5	85	91.5		COMPUTER SCIENCE AND ENGINEERING	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
97	111.5	100.5			MECHANICAL ENGINEERING	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
97	115				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
97	124.5	99	87.5		COMPUTER SCIENCE AND ENGINEERING	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
96.5	143	124.5	107.5		COMPUTER SCIENCE AND ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
96.5	136.5	103	109.5		Artificial Intelligence and Data Science	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
96.5	142.5	136	87		ELECTRONICS AND COMMUNICATION ENGINEERING	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
96.5	116	111			BIO TECHNOLOGY	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
96.5	131	111.5	99.5		COMPUTER SCIENCE AND ENGINEERING	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
96.5	101.5	88.5			Computer Science and Engineering (Cyber Security)	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
96.5	106	86.5	100		CHEMICAL ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
96.5	132	103	107.5		MECHANICAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
96.5	107.5	93	87.5		MECHANICAL ENGINEERING	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
96.5	138				AEROSPACE ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
96.5	117.5	103			ELECTRONICS AND COMMUNICATION ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
96.5	108				Artificial Intelligence and Data Science	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
96.5	119.5		106.5		COMPUTER SCIENCE AND ENGINEERING	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
96.5	141.5	87.5	114.5	112.5	Artificial Intelligence and Data Science	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
96.5	114.5	93.5	89		COMPUTER SCIENCE AND ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
96	127.5		89		PHARMACEUTICAL TECHNOLOGY	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
96	138.5	114	99.5		INFORMATION TECHNOLOGY	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
96	106.5	90.5	92		ELECTRONICS AND COMMUNICATION ENGINEERING	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
96	99	92.5	88.5		COMPUTER SCIENCE AND ENGINEERING	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
96	131.5	106	84.5		ELECTRONICS AND COMMUNICATION ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
96	132	91			AGRICULTURAL ENGINEERING	Sri Shakthi Institute of Engineering and Technology (Autonomous), Sri Shakthi Nagar, L & T By-pass Road, Chinniyampalayam Post, Coimbatore-641062.	2727
96	109	107.5			CIVIL ENGINEERING	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
96	135.5	117	109		BIO MEDICAL ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
96	123	81			MECHANICAL ENGINEERING	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
96	114	91	90.5		MECHANICAL ENGINEERING	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
96	117	102			MECHANICAL ENGINEERING	K.L.N.College of Engineering (Autonomous), Madurai - Nedunkulam Road, Pottapalayam, Sivagangai District-630611.	5904
96	117.5		82		COMPUTER SCIENCE AND ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
96	99.5	85			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
95.5	96.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
95.5	110	93	84		ELECTRONICS AND COMMUNICATION ENGINEERING	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
95.5	117	108.5	92		COMPUTER SCIENCE AND ENGINEERING	Sri Balaji Chockalingam Engineering College, Irumbedu, Arni Taluk,Tiruvannamalai District-632317.	1513
95.5	122	84.5	99		INFORMATION TECHNOLOGY	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
95.5	96.5	96.5			COMPUTER SCIENCE AND ENGINEERING	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
95.5	110.5	92.5			MECHANICAL ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
95.5	120.5	100.5	97		BIO TECHNOLOGY	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
95.5	106.5	82	98		MECHANICAL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
95.5	127	104.5	92	99	ELECTRONICS AND COMMUNICATION ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
95.5	97.5	83	86		INFORMATION TECHNOLOGY	Mahendra Engineering College for Women, Komaramanagalam Post,Tiruchengode Taluk,Namakkal District-637205.	2638
95.5	117	82	105		CIVIL ENGINEERING	SNS College of Technology (Autonomous), Sathy Main Road, Vazhiyampalayam, Saravanampatti Post, Coimbatore-641035.	2726
95.5	100		90.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
95.5	132.5	81.5	83.5		INFORMATION TECHNOLOGY	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
95.5	130.5	94.5	99.5		Artificial Intelligence and Data Science	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
95.5	117.5	104.5			COMPUTER SCIENCE AND ENGINEERING	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
95.5	128	82.5	107		INFORMATION TECHNOLOGY	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
95.5	133	99.5	84	80	ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
95.5	114.5	106			COMPUTER SCIENCE AND ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
95	148.5	125	120.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
95	119.5	99	91.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
95	132	102.5	106		Computer Science and Engineering (Cyber Security)	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
95	117.5	85.5	117.5		Artificial Intelligence and Data Science	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
95	130.5	103	111		INFORMATION TECHNOLOGY	Idhaya Engineering College for Women, Nainarpalayam Road,Chinna Salem, Villupuram District.-606201.	1605
95	119	103			ELECTRONICS AND COMMUNICATION ENGINEERING	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
95	129	121.5	88		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
95	102.5	89	90		BIO MEDICAL ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
95	133	128.5	105.5		Artificial Intelligence and Data Science	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
95	122	106.5	88.5		MECHANICAL ENGINEERING	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
95	112	92.5	93		ELECTRICAL AND ELECTRONICS ENGINEERING	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
95	117.5	96	83		COMPUTER SCIENCE AND ENGINEERING	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
95	102.5	85	89.5		COMPUTER SCIENCE AND ENGINEERING	Infant Jesus College of Engineering, Kamarajar Nagar, Tirunelveli-Thoothukudi Highway (NH-7A), Keelavallanadu Village, Ellanayakkan Patti Post, Srivaikundam Taluk, Thoothukudi District-628851.	4976
94.5	138.5	113.5	111		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
94.5	138	100.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
94.5	117.5	86.5	95.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
94.5	107.5	95			COMPUTER SCIENCE AND ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
94.5	139	115	108.5		MECHANICAL ENGINEERING	Jeppiaar Engineering College, Jeppiaar Nagar, Old Mammallapuram Road, Kanchipuram, Chennai-600119.	1306
94.5	118	105			ELECTRONICS AND COMMUNICATION ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
94.5	97.5	92			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
94.5	108	85	102		PHARMACEUTICAL TECHNOLOGY	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
94.5	117.5	92	92	81	ELECTRICAL AND ELECTRONICS ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
94.5	133	96	99.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
94.5	100	84.5			CIVIL ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
94.5	113	97.5	80.5		MECHANICAL ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
94.5	118.5	82.5	84		INFORMATION TECHNOLOGY	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
94.5	111	104			BIO MEDICAL ENGINEERING	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
94.5	124.5	109			INFORMATION TECHNOLOGY	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
94.5	107	103			CIVIL ENGINEERING	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
94.5	122	101	99	95	MECHANICAL ENGINEERING	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
94.5	106.5	83	91.5		CIVIL ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
94.5	121	97.5	87		ELECTRONICS AND COMMUNICATION ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
94.5	98.5	93			ELECTRONICS AND INSTRUMENTATION ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
94.5	113	94.5			COMPUTER SCIENCE AND ENGINEERING	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
94	127	116.5	104		ELECTRONICS AND COMMUNICATION ENGINEERING	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
94	107	88			Artificial Intelligence and Data Science	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
94	118	90	112		INFORMATION TECHNOLOGY	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
94	129	111.5			COMPUTER SCIENCE AND ENGINEERING	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
94	106.5	82	99.5		MECHANICAL ENGINEERING	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
94	131	100	100.5		Artificial Intelligence and Data Science	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
94	117.5		96		Artificial Intelligence and Data Science	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
94	133	116	87.5		Artificial Intelligence and Data Science	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
94	128.5	82.5	96.5		BIO MEDICAL ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
94	120	82	93.5	82	ELECTRICAL AND ELECTRONICS ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
94	130	84	107		CIVIL ENGINEERING	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
94	128.5	82	81		Artificial Intelligence and Data Science	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
94	123	82.5	87.5		INFORMATION TECHNOLOGY	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
94	112.5	87.5	92		ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
94	153.5	134	101.5		Artificial Intelligence and Data Science	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
94	121.5	83.5	91		INFORMATION TECHNOLOGY	Sri Bharathi Engineering College for Women, Aranthangi Road, Kaikurichi, Alangudi Taluk, Pudukkottai-622303.	3852
94	105	96			ELECTRONICS AND COMMUNICATION ENGINEERING	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
94	127	105.5	105.5		BIO MEDICAL ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
94	113.5	98.5	87.5		COMPUTER SCIENCE AND ENGINEERING	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
94	111.5	96.5			MECHANICAL ENGINEERING	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
93.5	122	109.5	95		MECHANICAL ENGINEERING	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
93.5	133.5	92	101	91.5	COMPUTER SCIENCE AND ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
93.5	122	116.5			ELECTRICAL AND ELECTRONICS ENGINEERING	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
93.5	131.5	122.5	97		Artificial Intelligence and Data Science	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
93.5	102	86	92		MECHANICAL ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
93.5	127	110	89.5		CIVIL ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
93.5	124.5	103	104		Artificial Intelligence and Data Science	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
93.5	117.5	96	88.5		AGRICULTURAL ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
93.5	119.5	105	101		ROBOTICS AND AUTOMATION	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
93.5	122.5	100	90		INFORMATION TECHNOLOGY	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
93.5	108.5	94.5	93.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
93.5	116.5	91			ELECTRONICS AND COMMUNICATION ENGINEERING	Arunachala Hitech Engineering College (formerly Lourdes Mount College of Engineering and Technology), Marthandam-Karungal Road, Chundavilai Mullanganavilai, Nattalam Post, Nattalam, Kanyakumari -629195.	4677
93.5	107.5		89.5		COMPUTER SCIENCE AND ENGINEERING	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
93.5	95	89.5			MECHANICAL ENGINEERING	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
93.5	125.5	109	106		ELECTRONICS AND COMMUNICATION ENGINEERING	SACS M.A.V.M.M. Engineering College, 446, Melur - Alagarkoil Road, Kidaripatti (PO), Alagarkoil Via, Melur Taluk, Madurai-625301.	5915
93	156.5	149	92.5		COMPUTER SCIENCE AND ENGINEERING	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
93	141	98.5	119		COMPUTER SCIENCE AND ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
93	149	80	93		COMPUTER SCIENCE AND ENGINEERING	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
93	119	88.5	97		INFORMATION TECHNOLOGY	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
93	104.5	87	85.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
93	99.5	80			ELECTRICAL AND ELECTRONICS ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
93	122	100.5	94		MECHANICAL ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
93	139	106	91.5	138.5	COMPUTER SCIENCE AND ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
93	121	97.5	105	116.5	FOOD TECHNOLOGY	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
93	130	108	92.5	95	COMPUTER SCIENCE AND ENGINEERING	Mahendra College of Engineering, 12th KM Attur Main Road, Minnampalli, Salem-636106.	2623
93	127.5	107	88.5		COMPUTER SCIENCE AND ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
93	96	90	90		MECHANICAL ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
93	109	83	83.5		MECHANICAL ENGINEERING	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
93	120	116			PETRO CHEMICAL ENGINEERING	RVS College of Engineering and Technology (Autonomous), Kumaran Kottam Campus, Kannampalayam Post, Coimbatore-641402.	2731
93	110.5	91.5		84.5	MECHANICAL ENGINEERING	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
93	139	112.5	102.5		ELECTRONICS AND COMMUNICATION ENGINEERING	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
93	130.5	110	105		Computer Science and Engineering (Cyber Security)	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
93	135.5	124	111.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
93	128	101	84.5		Artificial Intelligence and Data Science	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
93	105	85.5	86		BIO MEDICAL ENGINEERING	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
93	99.5	97.5	91		Computer Science and Engineering (Cyber Security)	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
93	122	83			ELECTRONICS AND COMMUNICATION ENGINEERING	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
92.5	115	98			ELECTRONICS AND COMMUNICATION ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
92.5	121	95.5	86		Computer Science and Engineering (Cyber Security)	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
92.5	131.5	114.5	93		Artificial Intelligence and Data Science	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
92.5	106.5	85.5	84		Mechatronics Engineering	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
92.5	115	101.5	83		ELECTRICAL AND ELECTRONICS ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
92.5	115	87.5	91		ELECTRICAL AND ELECTRONICS ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
92.5	113.5	93.5	86.5		INFORMATION TECHNOLOGY	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
92.5	122	84	91.5		BIO TECHNOLOGY	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
92.5	112.5	90.5	91		CIVIL ENGINEERING	JCT College of Engineering and Technology (Autonomous), Pichanur, Coimbatore South Taluk, Coimbatore-641105.	2769
92.5	120	104.5	97		COMPUTER SCIENCE AND ENGINEERING	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
92.5	122	95	91.5		FOOD TECHNOLOGY	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
92.5	118.5	102	89		MECHANICAL ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
92.5	115	100	106.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Mount Zion College of Engineering and Technology, Lena vilakku, Pilivalam Post, Pudukkottai-622507.	3908
92.5	133	109	108		CIVIL ENGINEERING	RAMCO Institute of Technology, North Venganallur Village, Krishnapuram Panchayat, Rajapalayam, Virudhunagar-626117.	4678
92.5	115.5	93	87		ELECTRICAL AND ELECTRONICS ENGINEERING	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
92.5	93.5	87.5	88.5		MECHANICAL ENGINEERING	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
92.5	113.5	100	90.5		Computer Science and Engineering (Cyber Security)	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
92	137.5	99	103		MECHANICAL ENGINEERING	University College of Engineering Villupuram Kakuppam Villupuram District 605103	1013
92	128.5	124.5	105		Artificial Intelligence and Data Science	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
92	115.5	99	105		MECHANICAL ENGINEERING	P.T.Lee Chengalvaraya Naicker College of Engineering and Technology, Oovery, Veliyur Post, Kanchipuram District-631502.	1226
92	113	88			Electronics and Communication (Advanced Communication Technology)	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
92	127	84			COMPUTER SCIENCE AND ENGINEERING	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
92	119.5		101.5		BIO MEDICAL ENGINEERING	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
92	94.5	85.5			FOOD TECHNOLOGY	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
92	115	104.5			TEXTILE TECHNOLOGY	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
92	112.5	85			BIO MEDICAL ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
92	116	85.5	87.5		CHEMICAL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
92	132.5	103	105.5		Artificial Intelligence and Data Science	Mahendra College of Engineering, 12th KM Attur Main Road, Minnampalli, Salem-636106.	2623
92	122.5	88.5			CIVIL ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
92	127.5	123.5	95		INFORMATION TECHNOLOGY	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
92	113.5	86.5	84.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
92	128.5	92.5	107		Mechanical and Smart Manufacturing	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
92	129.5	92	112		ELECTRICAL AND ELECTRONICS ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
92	133.5	104.5	98.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
92	107	100	82.5		MECHANICAL ENGINEERING	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
92	107	101			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
92	113.5	91.5	89		COMPUTER SCIENCE AND ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
91.5	93.5	88			ELECTRICAL AND ELECTRONICS ENGINEERING	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
91.5	136	117	114		INFORMATION TECHNOLOGY	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
91.5	102				CHEMICAL ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
91.5	121	114.5	104.5		MECHANICAL ENGINEERING	Velammal Institute of Technology, Chennai - Kolkatta Highway, Pancheeti Village, Ponneri Taluk, Thiruvallur District-601204.	1237
91.5	112	99			ROBOTICS AND AUTOMATION	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
91.5	116	89	91.5		INFORMATION TECHNOLOGY	Sri Balaji Chockalingam Engineering College, Irumbedu, Arni Taluk,Tiruvannamalai District-632317.	1513
91.5	96	94	83		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
91.5	111	98	89.5		Mechatronics Engineering	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
91.5	114.5	90.5	90		ELECTRONICS AND COMMUNICATION ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
91.5	130	100.5	102		AUTOMOBILE ENGINEERING	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
91.5	115.5	98	92.5		COMPUTER SCIENCE AND ENGINEERING	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
91.5	121	118	100		INFORMATION TECHNOLOGY	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
91.5	114	106.5			Artificial Intelligence and Data Science	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
91.5	96				COMPUTER SCIENCE AND ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
91.5	97		94		COMPUTER SCIENCE AND ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
91.5	133	100	95.5		ELECTRONICS AND COMMUNICATION ENGINEERING	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
91.5	105				MECHANICAL ENGINEERING	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
91	124	120.5	87.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
91	143.5	117.5	96.5		INFORMATION TECHNOLOGY	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
91	128	115.5	85.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
91	100.5	83	80		MECHANICAL ENGINEERING	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
91	116.5	96			BIO MEDICAL ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
91	116.5	90.5	102.5		MECHANICAL ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
91	135	109	110		Artificial Intelligence and Data Science	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
91	108	85.5	84.5	93	COMPUTER SCIENCE AND ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
91	116.5	95	88		INFORMATION TECHNOLOGY	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
91	135.5	113			MECHANICAL ENGINEERING	Coimbatore Institute of Engineering and Technology (Autonomous), Vellimalaipattinam, Narasipuram Post, Thondamuthur Via, Coimbatore-641109.	2704
91	111	81.5			COMPUTER SCIENCE AND ENGINEERING	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
91	127.5	90	95.5		COMPUTER SCIENCE AND ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
91	95				Artificial Intelligence and Data Science	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
91	107	84.5			Artificial Intelligence and Data Science	Nelliandavar Institute of Technology, Nerunjikorai Village, Pudhupalayam, Ariyalur Taluk & District-621704.	3466
91	100.5	82.5			ELECTRICAL AND ELECTRONICS ENGINEERING	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
91	109.5	97.5	88.5		CIVIL ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
91	125	115	88		COMPUTER SCIENCE AND ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
91	114				CIVIL ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
91	130.5	105.5	87.5		Artificial Intelligence and Data Science	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
91	117.5	96	99		ELECTRONICS AND COMMUNICATION ENGINEERING	P.S.R.R College of Engineering, Appayanaickenpatti, Sevalpatti, Sivakasi, Virudhunagar -626140.	4995
91	104.5		92.5		Artificial Intelligence and Data Science	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
91	107	89.5	88		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
90.5	132.5	97.5	98.5		COMPUTER SCIENCE AND ENGINEERING	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
90.5	140.5	128.5	124.5		Artificial Intelligence and Data Science	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
90.5	123	120.5	94.5		Artificial Intelligence and Data Science	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
90.5	107	88	103.5		INFORMATION TECHNOLOGY	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
90.5	132	101	102.5		INFORMATION TECHNOLOGY	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
90.5	121.5	89.5	96.5		AERONAUTICAL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
90.5	112	92.5	82	106.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
90.5	119.5	97	95.5	107	INFORMATION TECHNOLOGY	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
90.5	102	82.5	82.5		MECHANICAL ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
90.5	125.5	113.5			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
90.5	119.5	105.5			Computer Science and Engineering (Cyber Security)	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
90.5	101	86			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
90.5	92.5				MECHANICAL ENGINEERING	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
90.5	121	115.5			MECHANICAL ENGINEERING	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
90.5	124	106.5	103		CIVIL ENGINEERING	K Ramakrishnan College of Technology (Autonomous), Kariyamanickam Road, Mannachanallur Taluk, Tiruchirappalli-621112.	3701
90.5	119	99	113		INFORMATION TECHNOLOGY	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
90.5	116.5	89	98		MECHANICAL ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
90.5	92		90		ELECTRICAL AND ELECTRONICS ENGINEERING	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
90.5	137.5	93	81.5		COMPUTER SCIENCE AND ENGINEERING	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
90.5	135.5	114	122		Artificial Intelligence and Data Science	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
90	121.5	83.5	107		INFORMATION TECHNOLOGY	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
90	111		97.5		Computer Science and Engineering (Cyber Security)	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
90	103	88.5	86.5		INFORMATION TECHNOLOGY	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
90	133	109	104		Artificial Intelligence and Data Science	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
90	122	104.5			INFORMATION TECHNOLOGY	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
90	100.5	82	93		AGRICULTURAL ENGINEERING	Suguna College of Engineering, Nehru Nagar (West), Kalapatti Road, Civil Aerodrome (Post), Coimbatore-641014.	2360
90	108	83			AUTOMOBILE ENGINEERING	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
90	131.5	103	99		COMPUTER SCIENCE AND ENGINEERING	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
90	117.5	91	88		COMPUTER SCIENCE AND ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
90	123.5	118	94.5		Computer Science and Engineering (Cyber Security)	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
90	109	101	80.5		CIVIL ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
90	109.5	83.5	80		ELECTRICAL AND ELECTRONICS ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
90	138	87.5	88.5	102.5	COMPUTER SCIENCE AND ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
90	96				MECHANICAL ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
90	125.5	83	98		COMPUTER SCIENCE AND ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
90	125	107.5	88.5		Artificial Intelligence and Data Science	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
90	97	95			CIVIL ENGINEERING	N.P.R College of Engineering and Technology (Autonomous), Punnappatti Village, Uluppakudi, Natham, Dindigul District-624401.	5832
89.99	112	91.5	86.5		ELECTRONICS AND COMMUNICATION ENGINEERING	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
89.5	134.5	91	104		MECHANICAL ENGINEERING	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
89.5	123.5	85	84		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
89.5	115	87.5	100	113	ELECTRONICS AND COMMUNICATION ENGINEERING	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
89.5	99.5	87.5	84.5		COMPUTER SCIENCE AND ENGINEERING	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
89.5	128	107.5	81.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
89.5	124.5	109.5	94		INFORMATION TECHNOLOGY	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
89.5	118	88.5	102		PHARMACEUTICAL TECHNOLOGY	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
89.5	113	85	81.5		AGRICULTURAL ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
89.5	121.5	87	89		PHARMACEUTICAL TECHNOLOGY	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
89.5	102.5	97.5			MECHANICAL ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
89.5	125	102.5	88		ELECTRICAL AND ELECTRONICS ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
89.5	120	101	112.5		ELECTRONICS AND COMMUNICATION ENGINEERING	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
89.5	109	95	90		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
89.5	98.5	89.5	84.5		MECHANICAL ENGINEERING	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
89.5	105.5	98	87		ELECTRONICS AND COMMUNICATION ENGINEERING	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
89.5	102	94	93.5		Artificial Intelligence and Data Science	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
89.5	115.5	106.5			INFORMATION TECHNOLOGY	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
89.5	104.5	85.5			ELECTRICAL AND ELECTRONICS ENGINEERING	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
89.5	118	84.5			MECHANICAL ENGINEERING	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
89	126.5	90	106		CIVIL ENGINEERING	University College of Engineering Tindivanam Melpakkam Tindivanam Villupuram District 604001	1014
89	148	96.5	130		COMPUTER SCIENCE AND ENGINEERING	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
89	96.5	86	91		COMPUTER SCIENCE AND ENGINEERING	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
89	116	100	103.5	104.5	AERONAUTICAL ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
89	110.5	99	105		BIO MEDICAL ENGINEERING	Mahendra College of Engineering, 12th KM Attur Main Road, Minnampalli, Salem-636106.	2623
89	120	115			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	PPG Institute of Technology, Rathnagiri Road, Saravanampatti, Coimbatore-641035.	2753
89	116	81	95.5		AGRICULTURAL ENGINEERING	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
89	124.5	99	95		BIO MEDICAL ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
89	125.5	99.5	84.5	113.5	COMPUTER SCIENCE AND ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
89	109	83.5	81		COMPUTER SCIENCE AND ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
89	106.5		92		MECHANICAL ENGINEERING	St. Mother Theresa Engineering College, Vagaikulam, Mudivaithanendal Post, Tuticorin District-628102.	4933
89	111				CIVIL ENGINEERING	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
89	119.5	107.5			MECHANICAL ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
88.5	107	86	97	85.5	COMPUTER SCIENCE AND ENGINEERING	Annai Veilankannis College of Engineering, 33 Gandhi Road, Nedungundram, Chennai-600048.	1133
88.5	93				Computer Science and Engineering (Cyber Security)	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
88.5	135	113.5	85		ROBOTICS AND AUTOMATION	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
88.5	143	100	95.5		INFORMATION TECHNOLOGY	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
88.5	116.5	98.5			Computer Science and Engineering (Cyber Security)	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
88.5	100	89			ELECTRONICS AND COMMUNICATION ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
88.5	114	103.5			ELECTRICAL AND ELECTRONICS ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
88.5	119	106.5	87.5	91.5	ELECTRICAL AND ELECTRONICS ENGINEERING	Mahendra Institute of Technology (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post, Tiruchengodu Taluk, Namakkal District-637503.	2632
88.5	137.5	105.5	90		INFORMATION TECHNOLOGY	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
88.5	116	89.5	91.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Bharathiyar Institute of Engineering for Women, 43/3, Deviyakurichi, Attur Taluk,Salem District-636112.	2643
88.5	114.5	87.5			ROBOTICS AND AUTOMATION	United Institute of Technology (Autonomous), G.Koundampalayam, Periyanaickenpalayam, Coimbatore-641020.	2761
88.5	134.5	114.5	105.5	113	ELECTRICAL AND ELECTRONICS ENGINEERING	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
88.5	122.5	95.5	89.5		INFORMATION TECHNOLOGY	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
88.5	101				Artificial Intelligence and Data Science	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
88.5	98.5				CIVIL ENGINEERING	Arunachala College of Engineering for Women, Thanka Gardens, Manavilai, Vellichanthai, Nagercoil, Kanyakumari District-629203.	4944
88.5	125.5	111	90.5		ELECTRONICS AND COMMUNICATION ENGINEERING	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
88.5	128.5	88.5	91		COMPUTER SCIENCE AND ENGINEERING	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
88.5	95				ELECTRONICS AND COMMUNICATION ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
88	123.5	90.5	96		COMPUTER SCIENCE AND ENGINEERING	Idhaya Engineering College for Women, Nainarpalayam Road,Chinna Salem, Villupuram District.-606201.	1605
88	123.5	104.5	93.5		INFORMATION TECHNOLOGY	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
88	126.5	83	100		Artificial Intelligence and Data Science	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
88	130.5	112	99.5		ELECTRICAL AND ELECTRONICS ENGINEERING	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
88	117.5	96	105.5		PHARMACEUTICAL TECHNOLOGY	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
88	108.5	102	89		COMPUTER SCIENCE AND ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
88	135.5	123	88.5		COMPUTER SCIENCE AND ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
88	114	97.5	102.5		COMPUTER SCIENCE AND ENGINEERING	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
88	105	80.5	83		Computer Science and Engineering (Cyber Security)	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
88	125.5	82	117.5		CIVIL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering (CBE), NH-47, Palakkad Main Road, Navakkarai Post, Coimbatore-641105.	2743
88	116	102	97.5		ELECTRONICS AND COMMUNICATION ENGINEERING	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
88	123.5	110	101.5		Artificial Intelligence and Data Science	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
88	105.5		96		INFORMATION TECHNOLOGY	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
88	151	107	95		COMPUTER SCIENCE AND ENGINEERING	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
88	112	89.5	88.5		COMPUTER SCIENCE AND ENGINEERING	Sree Sowdambika College of Engineering, Chettikurichi, Aruppukottai, Virudhunagar-626134.	4970
88	104				INFORMATION TECHNOLOGY	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
88	112.5	90	91		Artificial Intelligence and Data Science	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
87.5	123.5		93		AERONAUTICAL ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
87.5	105	83	89		COMPUTER SCIENCE AND ENGINEERING	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
87.5	95.5		80.5		MECHANICAL ENGINEERING	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
87.5	96.5	86			CIVIL ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
87.5	142	120.5	82		ELECTRONICS AND COMMUNICATION ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
87.5	122.5	84.5	84.5		AGRICULTURAL ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
87.5	103	85.5	93.5		INFORMATION TECHNOLOGY	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
87.5	113.5	84.5	104.5		CIVIL ENGINEERING	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
87.5	100.5				AUTOMOBILE ENGINEERING	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
87.5	104.5	95.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
87.5	128.5	97.5	119.5		COMPUTER SCIENCE AND ENGINEERING	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
87.5	105.5	101	91.5		ELECTRONICS AND COMMUNICATION ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
87	118	95	88.5		BIO TECHNOLOGY	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
87	115.5	102	98		Artificial Intelligence and Data Science	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
87	134.5	90.5	97		Artificial Intelligence and Data Science	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
87	118	101	101.5		MECHANICAL ENGINEERING	IFET College of Engineering (Autonomous), IFET Nagar, Gangarampalayam, Valavanur Post, Villupuram District-605108.	1408
87	122.5	86.5	99.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
87	112	88.5	85	103.5	COMPUTER SCIENCE AND ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
87	122.5	105.5	101.5		COMPUTER SCIENCE AND ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
87	107	81	86		ELECTRONICS AND COMMUNICATION ENGINEERING	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
87	91.5		85		AGRICULTURAL ENGINEERING	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
87	142.5	112.5	122		Artificial Intelligence and Data Science	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
87	112.5	88.5	84.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
87	105.5	102.5	85		INFORMATION TECHNOLOGY	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
87	143	113.5	107		AERONAUTICAL ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
87	137.5	104	86	106	Artificial Intelligence and Data Science	Bharathiyar Institute of Engineering for Women, 43/3, Deviyakurichi, Attur Taluk,Salem District-636112.	2643
87	116	101.5	88.5		COMPUTER SCIENCE AND ENGINEERING	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
87	117	87	108		Computer Science and Engineering (Cyber Security)	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
87	126	98	97.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Nandha College of Technology, 235, Chennimalaipalayam Road, Pitchandampalayam Post, Veppampalayam Village, Erode-638052.	2752
87	107.5	96.5	83		MECHANICAL ENGINEERING	R V S Technical Campus Coimbatore, Kumaran Kottam Campus, Kannampalayam, Sulur, Coimbatore-641402.	2776
87	110	86.5	97.5		CIVIL ENGINEERING	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
87	128.5	103	88		COMPUTER SCIENCE AND ENGINEERING	Nelliandavar Institute of Technology, Nerunjikorai Village, Pudhupalayam, Ariyalur Taluk & District-621704.	3466
87	106.5	102.5	88.5		COMPUTER SCIENCE AND ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
87	88				ELECTRONICS AND COMMUNICATION ENGINEERING	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
87	100.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Arunachala Hitech Engineering College (formerly Lourdes Mount College of Engineering and Technology), Marthandam-Karungal Road, Chundavilai Mullanganavilai, Nattalam Post, Nattalam, Kanyakumari -629195.	4677
87	118.5	80.5	87.5		COMPUTER SCIENCE AND ENGINEERING	St. Mother Theresa Engineering College, Vagaikulam, Mudivaithanendal Post, Tuticorin District-628102.	4933
87	89.5	88			COMPUTER SCIENCE AND ENGINEERING	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
87	117	107	94		CIVIL ENGINEERING	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
87	103.5	83			ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
87	122	102	94.5		COMPUTER SCIENCE AND ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
86.5	112.5	91.5	85.5		INFORMATION TECHNOLOGY	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
86.5	131.5	110.5	96.5		Artificial Intelligence and Data Science	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
86.5	109	91.5	105		AERONAUTICAL ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
86.5	133	87.5	82	122.5	AGRICULTURAL ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
86.5	109	91	85		COMPUTER SCIENCE AND ENGINEERING	Mahendra Engineering College for Women, Komaramanagalam Post,Tiruchengode Taluk,Namakkal District-637205.	2638
86.5	101	84.5			ELECTRONICS AND COMMUNICATION ENGINEERING	J.K.K.Nataraja College of Engineering and Technology, Sf No. 147/1,2,4 Komarapalayam Amani, Thattankuttai Panchayat, Tiruchengode, Namakkal-638183.	2647
86.5	113.5	81.5	101	89	COMPUTER SCIENCE AND ENGINEERING	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
86.5	112	106.5			CIVIL ENGINEERING	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
86.5	132	86.5	93	108	COMPUTER SCIENCE AND ENGINEERING	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
86.5	114.5	109.5	90		ROBOTICS AND AUTOMATION	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
86.5	100	83	90		MECHANICAL ENGINEERING	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
86.5	109		85.5		AGRICULTURAL ENGINEERING	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
86.5	127	97.5	116.5		CIVIL ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
86.5	116	90.5			ROBOTICS AND AUTOMATION	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
86.5	129	91.5	91	118	INFORMATION TECHNOLOGY	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
86.5	133.5	92.5	95		ELECTRICAL AND ELECTRONICS ENGINEERING	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
86.5	123.5	101.5			COMPUTER SCIENCE AND ENGINEERING	Sri Bharathi Engineering College for Women, Aranthangi Road, Kaikurichi, Alangudi Taluk, Pudukkottai-622303.	3852
86.5	122.5	87	83		COMPUTER SCIENCE AND ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
86.5	114	91	113		ELECTRONICS AND COMMUNICATION ENGINEERING	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
86.5	113.5				COMPUTER SCIENCE AND ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
86.5	104	89.5			Artificial Intelligence and Data Science	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
86.5	91.5				BIO MEDICAL ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
86.5	95				ELECTRICAL AND ELECTRONICS ENGINEERING	J.P. College of Engineering, College Road, Ayikudy, Tenkasi Taluk, Tirunelveli District-627852.	4994
86.5	92.5				CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
86.5	113	96	110		COMPUTER SCIENCE AND ENGINEERING	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
86.5	121	90	88.5		INFORMATION TECHNOLOGY	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
86.5	115	98	86		COMPUTER SCIENCE AND ENGINEERING	Latha Mathavan Engineering College, Latha Mathavan Nagar, Kidaripatti, Melur Taluk, Madurai-625301.	5990
86	89.5				MEDICAL ELECTRONICS	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
86	136	112	103.5		BIO MEDICAL ENGINEERING	Agni College of Technology (Autonomous), Thalambur Off.Rajiv Gandhi Salai, Chengalpattu Taluk, Kancheepuram District-603103.	1316
86	113.5	83.5	99		Artificial Intelligence and Data Science	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
86	98	80.5	80		MECHANICAL ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
86	136	115	84		INFORMATION TECHNOLOGY	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
86	89	83	86		ELECTRICAL AND ELECTRONICS ENGINEERING	Bharathiyar Institute of Engineering for Women, 43/3, Deviyakurichi, Attur Taluk,Salem District-636112.	2643
86	106.5	97	90.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
86	105.5	84.5	80.5		MECHANICAL ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
86	98	85	82.5	91.5	INFORMATION TECHNOLOGY	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
86	118		89.5		Computer Science and Engineering (Cyber Security)	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
86	134.5	99	110.5		BIO MEDICAL ENGINEERING	Nandha Engineering College (Autonomous), 28, Chennimalaipalayam Road, Pitchandampalayam Post, Erode-638052.	2715
86	90.5				ELECTRICAL AND ELECTRONICS ENGINEERING	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
86	109.5	108			Artificial Intelligence and Data Science	Annai Vailankanni College of Engineering, AVK Nagar, Pothaiyadisalai Pottalkulam, Azhagappapuram PO, Kanyakumari District, Nagercoil-629401.	4999
86	120	92.5	95		BIO MEDICAL ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
85.5	136.5	111	101		ELECTRICAL AND ELECTRONICS ENGINEERING	S.A. Engineering College (Autonomous), Poonamallee- Avadi Road, Thiruverkadu Post, Tiruvallur, Chennai-600077.	1114
85.5	114.5	94.5	82		ELECTRONICS AND COMMUNICATION ENGINEERING	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
85.5	101.5	87	85		CIVIL ENGINEERING	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
85.5	124	114.5	105		ELECTRONICS AND COMMUNICATION ENGINEERING	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
85.5	121	95.5	102.5		BIO TECHNOLOGY	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
85.5	116.5	107	89.5		Mechatronics Engineering	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
85.5	126.5	90.5	107.5		BIO MEDICAL ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
85.5	111.5	96.5			MECHANICAL ENGINEERING	Chettinad College of Engineering and Technology, NH-67, Karur to Trichy Highways, Puliyur CF, Karur-639114.	2630
85.5	114.5	93	104		INFORMATION TECHNOLOGY	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
85.5	129	119	97		Civil Engineering (Environmental Engineering)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
85.5	104.5	80.5	85		ELECTRONICS AND COMMUNICATION ENGINEERING	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
85.5	95	90			ELECTRICAL AND ELECTRONICS ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
85.5	155	95.5	96		CIVIL ENGINEERING	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
85.5	107.5	96			COMPUTER SCIENCE AND ENGINEERING	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
85.5	147	120.5	118.5		COMPUTER SCIENCE AND ENGINEERING	Renganayagi Varatharaj College of Engineering, Salvarpatti Village & Post, Thayilpatti Via, Sivakasi Taluk, Virudhunagar-626128.	4676
85.5	145	101	83		Artificial Intelligence and Data Science	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
85.5	89.5	83.5	82.5		Artificial Intelligence and Data Science	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
85.5	123	113			COMPUTER SCIENCE AND ENGINEERING	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
85.5	104	85			BIO MEDICAL ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
85.5	89				MECHANICAL ENGINEERING	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
85.5	92.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
85	121	86.5	98		AERONAUTICAL ENGINEERING	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
85	100	90	84		INFORMATION TECHNOLOGY	E.S.College of Engineering and Technology, Chennai Trunk Road, Ayyankoilpattu, Villupuram-605602.	1428
85	120	99.5	96.5		COMPUTER SCIENCE AND ENGINEERING	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
85	99	87	85		COMPUTER SCIENCE AND ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
85	119.5	86	102		Artificial Intelligence and Data Science	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
85	92.5	80	83		MECHANICAL ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
85	124.5	104.5	106.5		Safety and Fire Engineering	K S R College of Engineering (Autonomous), K S R Kalvi Nagar, Thokkavadi, Tiruchengode, Namakkal Dist-637215.	2613
85	120	101.5	91		MECHANICAL ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
85	123.5	82.5	87		Artificial Intelligence and Data Science	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
85	115	93.5	82.5		BIO MEDICAL ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
85	120	97.5	81		COMPUTER SCIENCE AND ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
85	122	101			ELECTRONICS AND COMMUNICATION ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
85	135	81.5	89.5		Artificial Intelligence and Data Science	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
85	96		85.5		BIO MEDICAL ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
85	98.5	80.5	88.5		MECHANICAL ENGINEERING	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
85	92.5		91.5		CIVIL ENGINEERING	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
85	105				ELECTRONICS AND COMMUNICATION ENGINEERING	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
85	105.5				MECHANICAL ENGINEERING	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
85	117.5	89	88.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Annai Vailankanni College of Engineering, AVK Nagar, Pothaiyadisalai Pottalkulam, Azhagappapuram PO, Kanyakumari District, Nagercoil-629401.	4999
84.5	122.5	83.5	96		MECHANICAL ENGINEERING (MANUFACTURING)	Annamalai University Faculty of Engineering and Technology Annamalai nagar Cuddalore	5
84.5	106.5		100		MECHANICAL AND AUTOMATION ENGINEERING	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
84.5	111.5	94	83.5		Artificial Intelligence and Data Science	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
84.5	123	104.5	80		Artificial Intelligence and Data Science	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
84.5	99.5	93	89		COMPUTER SCIENCE AND ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
84.5	94.5	85	80.5		INFORMATION TECHNOLOGY	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
84.5	109.5	90	104		CHEMICAL ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
84.5	98.5	91	88.5	92	MECHANICAL ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
84.5	89.5		85.5		PETRO CHEMICAL TECHNOLOGY	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
84.5	131.5	110	84.5	86	COMPUTER SCIENCE AND ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
84.5	125.5	80.5	90	106.5	INFORMATION TECHNOLOGY	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
84.5	107.5	86.5			MECHANICAL ENGINEERING	P A College of Engineering and Technology (Autonomous), Palladam Road, Pollachi, Coimbatore Dt.-642002.	2741
84.5	98.5	87			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
84.5	118	94	92		MECHANICAL ENGINEERING	AAA College of Engineering and Technology, Amathur Village, Sivakasi, Virudhunagar-626123.	4680
84.5	95		92		INFORMATION TECHNOLOGY	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
84.5	107.5	82			MECHANICAL ENGINEERING	P.S.R. Engineering College (Autonomous), Appayanaickenpatty, Sevalpatty, Sivakasi, Virudhunagar District -626140.	4965
84	119	92.5	85		MECHANICAL ENGINEERING	St. Joseph College of Engineering, Trinity Campus, Nemili B Beemanthangal Village, Sriperumbudur, Kancheepuram District, Chennai-602105.	1325
84	84	82			MECHANICAL ENGINEERING	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
84	114.5	103	81.5		MECHANICAL ENGINEERING	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
84	100.5	82.5	91		MEDICAL ELECTRONICS	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
84	105.5	83	85.5		FOOD TECHNOLOGY	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
84	127	107	79	104	Artificial Intelligence and Data Science	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
84	117.5	98	95		Artificial Intelligence and Data Science	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
84	113.5	88.5	89		FASHION TECHNOLOGY	Jai Shriram Engineering College , Dharapuram Road, Tirupur-638660.	2651
84	108	85	90.5		CIVIL ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
84	99	93			ELECTRICAL AND ELECTRONICS ENGINEERING	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
84	112.5		86.5		INFORMATION TECHNOLOGY	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
83.5	125.5	112	85.5		Computer Science and Engineering (Cyber Security)	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
83.5	85				ROBOTICS AND AUTOMATION	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
83.5	108.5	89.5			INFORMATION TECHNOLOGY	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
83.5	88	81			MECHANICAL ENGINEERING	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
83.5	130.5	104.5	101.5	116	COMPUTER SCIENCE AND ENGINEERING	Gnanamani College of Technology (Autonomous), NH-7, A.K. Samuthiram, Pachal Post, Namakkal District-637018.	2624
83.5	136.5	118	96.5		BIO MEDICAL ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
83.5	92.5				ELECTRONICS AND COMMUNICATION ENGINEERING	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
83.5	107.5	105			ELECTRONICS AND COMMUNICATION ENGINEERING	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
83.5	120.5	92	92.5	83	PHARMACEUTICAL TECHNOLOGY	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
83.5	150	105.5	101	116	CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
83.5	130.5	98	90.5		CIVIL ENGINEERING	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
83.5	124.5	87	105.5		AGRICULTURAL ENGINEERING	Rohini College of Engineering and Technology (Autonomous), Palkumlam, Variyoor Post, Kanyakumari-629401.	4670
83.5	119	84	92.5		AGRICULTURAL ENGINEERING	Mangayarkarasi College of Engineering, 7-1-139, 1st Street, Mangayarkarasi Nagar, Paravai, Madurai-625402.	5536
83.5	112.5	83.5	88.5		INFORMATION TECHNOLOGY	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
83.5	100.5		80		Computer Science and Engineering (Cyber Security)	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
83	102	81.5			ELECTRICAL AND ELECTRONICS ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
83	123.5	94.5	81.5		ELECTRONICS AND COMMUNICATION ENGINEERING	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
83	102.5		97.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
83	130.5	93	89		BIO MEDICAL ENGINEERING	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
83	113	103.5	102.5		INFORMATION TECHNOLOGY	J.K.K.Nataraja College of Engineering and Technology, Sf No. 147/1,2,4 Komarapalayam Amani, Thattankuttai Panchayat, Tiruchengode, Namakkal-638183.	2647
83	106.5	86.5	101		MECHANICAL ENGINEERING	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
83	119	89.5	108		CIVIL ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
83	92.5		80		MECHANICAL ENGINEERING	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
83	116.5				COMPUTER SCIENCE AND ENGINEERING	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
83	100	90.5			ELECTRICAL AND ELECTRONICS ENGINEERING	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
83	104	96			COMPUTER SCIENCE AND ENGINEERING	Annai Vailankanni College of Engineering, AVK Nagar, Pothaiyadisalai Pottalkulam, Azhagappapuram PO, Kanyakumari District, Nagercoil-629401.	4999
82.5	146.5	112.5	116.5		INFORMATION TECHNOLOGY	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
82.5	132	113	113		COMPUTER SCIENCE AND ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
82.5	114.5	109	106.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
82.5	109.5	94	92		ELECTRONICS AND COMMUNICATION ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
82.5	103	81	83.5		INFORMATION TECHNOLOGY	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
82.5	99.5	80.5			Electronics Engineering (VLSI Design and Technology)	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
82.5	98.5	90.5			Mechatronics Engineering	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
82.5	129	112.5	109.5		INFORMATION TECHNOLOGY	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
82.5	134	97.5	109		FOOD TECHNOLOGY	Nehru Institute of Technology (Autonomous), Jawahar Gardens, Kaliapuram, Thirumalayampalayam, Coimbatore-641105.	2755
82.5	103	101.5	90		MECHANICAL ENGINEERING	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
82.5	100.5	89	85.5		COMPUTER SCIENCE AND ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
82.5	120	104.5	93		ELECTRICAL AND ELECTRONICS ENGINEERING	E.G.S. Pillay Engineering College (Autonomous), Old Nagore Road, Nagore Post, Nagapattinam District-611002.	3806
82.5	111	87	85		MECHANICAL ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
82.5	90.5	83.5			ELECTRONICS AND COMMUNICATION ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
82.5	112	98.5	97.5		Artificial Intelligence and Data Science	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
82.5	109	88	100		COMPUTER SCIENCE AND ENGINEERING	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
82.5	123	98.5	80.5		COMPUTER SCIENCE AND ENGINEERING	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
82.5	128	107.5	104.5		COMPUTER SCIENCE AND ENGINEERING	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
82	122	82.5	89		COMPUTER AND COMMUNICATION ENGINEERING	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
82	91	86.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
82	95	83	86		CIVIL ENGINEERING	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
82	106	100	94.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
82	127	111	123.5		COMPUTER SCIENCE AND ENGINEERING	A V S College of Technology, Attur Main Road, Near AVS College of Arts & Science, Chinnagoundapuram, Salem-636106.	2347
82	135.5	122.5	108	101	Cyber Security	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
82	101.5		87		ELECTRICAL AND ELECTRONICS ENGINEERING	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
82	93.5	84.5	90		CIVIL ENGINEERING	Er. Perumal Manimekalai College of Engineering (Autonomous), 17th Km Hosur - Krishnagiri NH7, Nallaganakothapalli, Near Koneripalli, Hosur Taluk, Krishnagiri District-635117.	2621
82	132.5	87	93		BIO MEDICAL ENGINEERING	Excel Engineering College (Autonomous), NH-47 Salem Main Road, Sankari West Post, Tiruchengode Taluk, Pallakapalayam, Namakkal District-637303.	2634
82	144	135	104		BIO MEDICAL ENGINEERING	AVS Engineering College, Military Road, Ammapet, Salem-636003.	2636
82	108.5	98	87.5		Computer Science and Engineering (Cyber Security)	Bharathiyar Institute of Engineering for Women, 43/3, Deviyakurichi, Attur Taluk,Salem District-636112.	2643
82	112.5	94	84.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
82	101				Computer Science and Engineering (Cyber Security)	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
82	96.5	88.5	84.5		COMPUTER SCIENCE AND ENGINEERING	St.Anne's College of Engineering and Technology, Anguchettypalayam, Siruvathur Post, Panruti Taluk, Cuddalore District-607110.	3860
82	86.5				MECHANICAL ENGINEERING	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
82	116.5		108		ELECTRONICS AND COMMUNICATION ENGINEERING	Dr G.U. Pope College of Engineering, Pope Nagar, Sawyerpuram, Thoothukudi-628251.	4975
82	97.5		80		MECHANICAL ENGINEERING	SACS M.A.V.M.M. Engineering College, 446, Melur - Alagarkoil Road, Kidaripatti (PO), Alagarkoil Via, Melur Taluk, Madurai-625301.	5915
81.5	93.5	92	85.5		AGRICULTURAL ENGINEERING	Sri Shanmugha College of Engineering and Technology (Autonomous), Pullipalayam, Morur(PO), Sankari Taluk, Salem District-637304.	2302
81.5	134	113	92		COMPUTER SCIENCE AND ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
81.5	154	138	108		CIVIL ENGINEERING	K S Rangasamy College of Technology (Autonomous), K.S.R Kalvi Nagar, Thokkavadi, Tiruchengode Tk, Namakkal-637215.	2607
81.5	104	92.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
81.5	125.5	98.5	87	116.5	COMPUTER SCIENCE AND ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
81.5	119	104			CIVIL ENGINEERING	SRM TRP Engineering College Irungalur Manachanallur Taluk Tiruchirappalli District 621105	3795
81.5	106.5		90		ELECTRICAL AND ELECTRONICS ENGINEERING	St. Joseph's College of Engineering and Technology, A.S.Nagar, Ellupatti, Rawasapatti Post, Inathukanpatti Village, Thanjavur-613403.	3825
81.5	116	86.5	90		ELECTRONICS AND COMMUNICATION ENGINEERING	Kings College of Engineering (Autonomous), Punalkulam Village, Gandarvakkottai Taluk, Pudukkottai District-613303.	3905
81.5	131	93	117		BIO MEDICAL ENGINEERING	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
81.5	91.5	83.5			COMPUTER SCIENCE AND ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
81	107	83	94		ELECTRICAL AND ELECTRONICS ENGINEERING	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
81	120	101.5	87.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
81	118.5	81	83		COMPUTER SCIENCE AND ENGINEERING	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
81	137	110	112		INFORMATION TECHNOLOGY	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
81	96	86			ELECTRICAL AND ELECTRONICS ENGINEERING	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
81	134.5	90.5	125.5		FOOD TECHNOLOGY	Hindusthan College of Engineering and Technology(Autonomous), Othakkalmandapam Village, Coimbatore South Taluk, Coimbatore District-641032.	2708
81	127.5		104.5		Computer Science and Engineering (Cyber Security)	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
81	106.5	99	94		INFORMATION TECHNOLOGY	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
81	94	89	88		COMPUTER SCIENCE AND ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
80.5	115	105	86.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
80.5	89.5	83.5			ELECTRICAL AND ELECTRONICS ENGINEERING	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
80.5	113	93	81		COMPUTER SCIENCE AND ENGINEERING	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
80.5	124.5	107.5	89		INFORMATION TECHNOLOGY	Mahendra College of Engineering, 12th KM Attur Main Road, Minnampalli, Salem-636106.	2623
80.5	97	80	82.5		MECHANICAL ENGINEERING	P.S.V.College of Engineering and Technology, Mittapalli, Balinayanapalli Post, Krishnagiri-635108.	2642
80.5	128.5	116	111		INFORMATION TECHNOLOGY	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
80.5	106.5	103	98.5		BIO MEDICAL ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
80.5	122	89.5	87		COMPUTER SCIENCE AND ENGINEERING	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
80.5	85				MECHANICAL ENGINEERING	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
80.5	121	94.5	81.5		COMPUTER SCIENCE AND ENGINEERING	Dr G.U. Pope College of Engineering, Pope Nagar, Sawyerpuram, Thoothukudi-628251.	4975
80.5	118	83.5			ELECTRONICS AND COMMUNICATION ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
80.5	100	88	86		ELECTRICAL AND ELECTRONICS ENGINEERING	SACS M.A.V.M.M. Engineering College, 446, Melur - Alagarkoil Road, Kidaripatti (PO), Alagarkoil Via, Melur Taluk, Madurai-625301.	5915
80	103	88	95.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
80	121	95.5	91.5		INFORMATION TECHNOLOGY	Sri Ramanujar Engineering College, Vandalur, Kolapakkam, Kanchipuram, Chennai-600127.	1426
80	99.5	80	97.5		ELECTRICAL AND ELECTRONICS ENGINEERING	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
80	121	96			AGRICULTURAL ENGINEERING	Mahendra Engineering College (Autonomous), Mahendhirapuri, Mallasamudram West, Vadugapalayam Post,Tiruchengodu Taluk, Namakkal District-637503.	2609
80	132.5	103	104	117	ELECTRONICS AND COMMUNICATION ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
80	91				INFORMATION TECHNOLOGY	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
80	115	86.5	99.5		BIO MEDICAL ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
80	109	85	87		INFORMATION TECHNOLOGY	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
80	113	94.5	105		COMPUTER SCIENCE AND ENGINEERING	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
80	94.5	94	82		MECHANICAL ENGINEERING	Sir Issac Newton College of Engineering and Technology, Andhanapeetai Post, Pappakoil, Nagapattinam-611102.	3760
80	102.5	80			Artificial Intelligence and Data Science	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
80	122	107	89		ELECTRICAL AND ELECTRONICS ENGINEERING	M.A.M. College of Engineering and Technology, Trichy-Chennai Trunk Road, Siruganur, Manachanallur Taluk, Tiruchirappalli-621105.	3829
80	120.5	101	106.5		MECHANICAL ENGINEERING	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
80	118.5	104	82		Artificial Intelligence and Data Science	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
80	118	90.5	99		COMPUTER SCIENCE AND ENGINEERING	Unnamalai Institute of Technology, Suba Nagar, Ayyaneri Post, Kovilpatti, Thoothukudi District-628502.	4941
80	84				MECHANICAL ENGINEERING	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
80	99	87	83.5		COMPUTER SCIENCE AND ENGINEERING	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
80	111	99			Artificial Intelligence and Data Science	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
80	126.5	92	101.5		INFORMATION TECHNOLOGY	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
80	108.5	89			INFORMATION TECHNOLOGY	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
100.5	87	97.5		MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Villupuram Kakuppam Villupuram District 605103	1013
87.5				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Arni Arni to Devikapuram Road Thatchur Arni Thiruvannamalai District 632326	1015
105.5				MECHANICAL ENGINEERING	Aalim Muhammed Salegh College of Engineering, Nizara Educational Campus Muthapudupet, Avadi - IAF, Chennai-600055.	1101
CIVIL ENGINEERING	Bhajarang Engineering College, Ayathur Village, Veppampattu (R.S), Thiruvallur dist-602024.	1102
103.5				COMPUTER SCIENCE AND ENGINEERING	Bhajarang Engineering College, Ayathur Village, Veppampattu (R.S), Thiruvallur dist-602024.	1102
131.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Bhajarang Engineering College, Ayathur Village, Veppampattu (R.S), Thiruvallur dist-602024.	1102
ELECTRICAL AND ELECTRONICS ENGINEERING	Bhajarang Engineering College, Ayathur Village, Veppampattu (R.S), Thiruvallur dist-602024.	1102
MECHANICAL ENGINEERING	Bhajarang Engineering College, Ayathur Village, Veppampattu (R.S), Thiruvallur dist-602024.	1102
108.5	101	95.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
CIVIL ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
107				COMPUTER AND COMMUNICATION ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
80				ELECTRICAL AND ELECTRONICS ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
101.5		87.5		ELECTRONICS AND INSTRUMENTATION ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
85.5				MECHANICAL ENGINEERING	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
91				ROBOTICS AND AUTOMATION	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
120.5				TEXTILE TECHNOLOGY	Jaya Engineering College, Prakash Nagar, Thiruninravur, Thiruvallur District, Chennai-602024.	1106
85.5		83		COMPUTER SCIENCE AND ENGINEERING	Jaya Institute of Technology, Kanchipadi, Thiruvallur-Thiruthani NH Road, Thiruvallur Taluk & District-631204.	1107
103.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Jaya Institute of Technology, Kanchipadi, Thiruvallur-Thiruthani NH Road, Thiruvallur Taluk & District-631204.	1107
ELECTRICAL AND ELECTRONICS ENGINEERING	Jaya Institute of Technology, Kanchipadi, Thiruvallur-Thiruthani NH Road, Thiruvallur Taluk & District-631204.	1107
143				FOOD TECHNOLOGY	Jaya Institute of Technology, Kanchipadi, Thiruvallur-Thiruthani NH Road, Thiruvallur Taluk & District-631204.	1107
MECHANICAL ENGINEERING	Jaya Institute of Technology, Kanchipadi, Thiruvallur-Thiruthani NH Road, Thiruvallur Taluk & District-631204.	1107
105.5				BIO TECHNOLOGY	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
90.5				MECHANICAL ENGINEERING	Prathyusha Engineering College (Autonomous), Poonamallee-Tiruvallur High Road, Aranvoyalkuppam, Tiruvallur-602025.	1110
101				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
COMPUTER SCIENCE AND BUSSINESS SYSTEM	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
96.5				ELECTRONICS AND COMMUNICATION ENGINEERING	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
99				ELECTRICAL AND ELECTRONICS ENGINEERING	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
MECHANICAL ENGINEERING	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
89				Computer Science and Engineering (Cyber Security)	SriRam Engineering College, Perumalpattu, Veppampattu R.S., Tiruvallur District, Chennai-602024.	1115
106				CIVIL ENGINEERING	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
126.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
103.5				MECHANICAL ENGINEERING	Sri Venkateswara College of Engineering and Technology, Thirupachur, Thiruvallur Taluk & District-631203.	1116
89				Artificial Intelligence and Data Science	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
CIVIL ENGINEERING	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
113.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
MECHANICAL ENGINEERING	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
112				Computer Science and Engineering (Cyber Security)	Sri Venkateswara Institute of Science and Technology, Kolundhalur, Thiruvallur Taluk & District-631203.	1121
83				BIO TECHNOLOGY	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
103.5				ROBOTICS AND AUTOMATION	Gojan School of Business and Technology, 80-Feet Road, Edapalayam, Red Hills, Thiruvallur, Chennai-600052.	1123
Artificial Intelligence and Data Science	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
AERONAUTICAL ENGINEERING	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
COMPUTER AND COMMUNICATION ENGINEERING	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
COMPUTER SCIENCE AND ENGINEERING	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
MECHANICAL ENGINEERING	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
MARINE ENGINEERING	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
Computer Science and Engineering (Cyber Security)	SAMS College of Engineering and Technology, 82,Panapakkam, Tirupathi Road, Uthukottai Taluk, Thiruvallur District-601102.	1124
Artificial Intelligence and Data Science	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
AERONAUTICAL ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
CIVIL ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
121				COMPUTER SCIENCE AND ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
ELECTRONICS AND COMMUNICATION ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
ELECTRICAL AND ELECTRONICS ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
MECHANICAL ENGINEERING	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
107.5				Computer Science and Engineering (Cyber Security)	PMR Engineering College, Adayalampattu, Tiruvallur, Chennai-600095.	1125
CIVIL ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
105.5				MECHANICAL ENGINEERING	St. Peter's College of Engineering and Technology, College Road, Avadi Taluk, Thiruvallur District, Chennai-600054.	1127
80				Artificial Intelligence and Data Science	Annai Veilankannis College of Engineering, 33 Gandhi Road, Nedungundram, Chennai-600048.	1133
CIVIL ENGINEERING	Annai Veilankannis College of Engineering, 33 Gandhi Road, Nedungundram, Chennai-600048.	1133
97.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Annai Veilankannis College of Engineering, 33 Gandhi Road, Nedungundram, Chennai-600048.	1133
101.5				MECHANICAL ENGINEERING	Annai Veilankannis College of Engineering, 33 Gandhi Road, Nedungundram, Chennai-600048.	1133
86.5		83		CIVIL ENGINEERING	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
89.5				MECHANICAL ENGINEERING	Annai Mira College of Engineering and Technology, Arappakkam Village, Arcot Road, Walaja Taluk, Vellore District-632517.	1137
90				Artificial Intelligence and Data Science	Sri Jayaram Institute of Engineering and Technology, 51 N,Elavur, 58 N Natham Village,Gumudipoondi Taluk, Thiruvallur District-601201.	1150
94.5				AGRICULTURAL ENGINEERING	Sri Jayaram Institute of Engineering and Technology, 51 N,Elavur, 58 N Natham Village,Gumudipoondi Taluk, Thiruvallur District-601201.	1150
BIO MEDICAL ENGINEERING	Sri Jayaram Institute of Engineering and Technology, 51 N,Elavur, 58 N Natham Village,Gumudipoondi Taluk, Thiruvallur District-601201.	1150
81				COMPUTER SCIENCE AND ENGINEERING	Sri Jayaram Institute of Engineering and Technology, 51 N,Elavur, 58 N Natham Village,Gumudipoondi Taluk, Thiruvallur District-601201.	1150
MECHANICAL ENGINEERING	Sri Jayaram Institute of Engineering and Technology, 51 N,Elavur, 58 N Natham Village,Gumudipoondi Taluk, Thiruvallur District-601201.	1150
CIVIL ENGINEERING	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
81.5				ELECTRICAL AND ELECTRONICS ENGINEERING	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
83.5				MECHANICAL ENGINEERING	DMI College of Engineering (Autonomous), St.Joseph's Town,Mevalurkuppam B Village, Nazarethpet Post, Palanchur, Kanchipuram, Chennai-600123.	1202
96.5		89		BIO MEDICAL ENGINEERING	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
93.5		88.5		MECHANICAL ENGINEERING	Kings Engineering College, Irungattukottai, Opp. Hyundai Car Company, Sriperumbudur, Kanchipuram-602117.	1207
CIVIL ENGINEERING	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
83				COMPUTER SCIENCE AND ENGINEERING	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
105.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
ELECTRICAL AND ELECTRONICS ENGINEERING	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
116.5				INFORMATION TECHNOLOGY	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
MECHANICAL ENGINEERING	Pallavan College of Engineering, Thimmasamudram, Kanchipuram -631502.	1209
AUTOMOBILE ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
93	92	88.5		BIO MEDICAL ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
86.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
116				MECHANICAL ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
119.5				PETROLEUM ENGINEERING	Rajiv Gandhi College of Engineering, Nemili Village, Sriperumbudur, Kanchipuram-602105.	1212
BIO MEDICAL ENGINEERING	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
COMPUTER SCIENCE AND BUSSINESS SYSTEM	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
COMPUTER SCIENCE AND ENGINEERING	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
ELECTRONICS AND COMMUNICATION ENGINEERING	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
ELECTRICAL AND ELECTRONICS ENGINEERING	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
INFORMATION TECHNOLOGY	S K R Engineering College, Agarmel, Poonamallaee, Thiruvallur, Chennai-600123.	1213
116	113	97		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
AUTOMOBILE ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
113.5				BIO MEDICAL ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
102.5				BIO TECHNOLOGY	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
98				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
CIVIL ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
90				ELECTRONICS AND COMMUNICATION ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
97.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
95.5				FOOD TECHNOLOGY	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
99				INFORMATION TECHNOLOGY	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
106				MECHANICAL AND AUTOMATION ENGINEERING	Sree Sastha Institute of Engineering and Technology, Chennai-Bangalore Highway, Chembarambakkam, Thiruvallur District, Chennai-600123.	1217
105.5				BIO MEDICAL ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
CIVIL ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
105				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
84.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
111.5	98	92.5		INFORMATION TECHNOLOGY	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
82				MECHANICAL ENGINEERING	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
116.5				Mechatronics Engineering	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
PHARMACEUTICAL TECHNOLOGY	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
89.5				ROBOTICS AND AUTOMATION	Sri Muthukumaran Institute of Technology, Chikkarayapuram Near Mangadu, Kanchipuram, Chennai-600069.	1218
152.5				MARINE ENGINEERING	Sri Venkateswara College of Engineering (Autonomous), Post Bag No.3, Pennalur, Sriperumbudur, Kanchipuram-602105.	1219
137.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Jaya College of Engineering and Technology, Poonamallee By Pass Road, Parivakkam, Chennai, Thiruvallur-600056.	1221
132.5				MEDICAL ELECTRONICS	Jaya College of Engineering and Technology, Poonamallee By Pass Road, Parivakkam, Chennai, Thiruvallur-600056.	1221
MECHANICAL ENGINEERING	Jaya College of Engineering and Technology, Poonamallee By Pass Road, Parivakkam, Chennai, Thiruvallur-600056.	1221
109.5	100.5			AERONAUTICAL ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
101.5				AUTOMOBILE ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
CIVIL ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
110.5				ELECTRONICS AND COMMUNICATION ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
84.5				ELECTRICAL AND ELECTRONICS ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
91				INFORMATION TECHNOLOGY	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
88				MECHANICAL ENGINEERING	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
89				Computer Science and Engineering (Cyber Security)	P.B. College of Engineering, Chennai-Bangalore High Way, Irungkattukottai, Sriperumbudur Taluk, Kancheepuram District, Chennai -602117.	1222
121				BIO MEDICAL ENGINEERING	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
88				INFORMATION TECHNOLOGY	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
82.5				ROBOTICS AND AUTOMATION	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
85.5				Computer Science and Engineering (Cyber Security)	Alpha College of Engineering, No.34, Udayavar Kovil Street, Thirumazhisai, Chennai-600124.	1228
97				Artificial Intelligence and Data Science	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
CIVIL ENGINEERING	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
102	93	80.5		COMPUTER SCIENCE AND ENGINEERING	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
105				ELECTRONICS AND COMMUNICATION ENGINEERING	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
83				ELECTRICAL AND ELECTRONICS ENGINEERING	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
MECHANICAL ENGINEERING	Indira Institute of Engineering and Technology, No.1, V.G.R Nagar, V.G.R Gardens, Pandur, Thiruvallur -631203.	1229
83				AERONAUTICAL ENGINEERING	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
100.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
MECHANICAL ENGINEERING	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
112				Computer Science and Engineering (Cyber Security)	Apollo Engineering College, Mevaloorkuppam Valarpuram Post, Sriperumbudur Taluk, Kanchipuram District-602105.	1230
88				Artificial Intelligence and Data Science	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
CIVIL ENGINEERING	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
114				COMPUTER SCIENCE AND ENGINEERING	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
85				ELECTRONICS AND COMMUNICATION ENGINEERING	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
ELECTRICAL AND ELECTRONICS ENGINEERING	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
84				INFORMATION TECHNOLOGY	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
MECHANICAL ENGINEERING	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
91				Computer Science and Engineering (Cyber Security)	ARM College of Engineering and Technology, Sattamangalam,Maraimalainagar Post, Chengalpattu Taluk, Kanchipuram Dist-603209.	1232
81				ELECTRICAL AND ELECTRONICS ENGINEERING	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
86.5				MECHANICAL ENGINEERING	Adhi College of Engineering and Technology, No. 6, Munu Adhi Nagar, Sankarapuram, Puliambakkam Post, Near Wallajabad Kancheepuram-631605.	1233
CIVIL ENGINEERING	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
96.5				COMPUTER SCIENCE AND ENGINEERING	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
128.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
85				ELECTRICAL AND ELECTRONICS ENGINEERING	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
94				INFORMATION TECHNOLOGY	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
82.5				MECHANICAL ENGINEERING	Jei Mathaajee College of Engineering, No.124, Vishakandikuppam Village, Siruvakkam Post, Kanchipuram-631552.	1235
114.5	101.5	88		ELECTRICAL AND ELECTRONICS ENGINEERING	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
96.5	90.5			MECHANICAL ENGINEERING	GRT Institute of Engineering and Technology, GRT Mahalakshmi Nagar, Chennai-Tirupathi Highway, Tiruttani, Thiruvallur-631209.	1238
97	94.5	88		ELECTRICAL AND ELECTRONICS ENGINEERING	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
112	103			MECHANICAL ENGINEERING	T.J.S. Engineering College, Peruvoyal, Near Kavaraipettai,Gummidipoondi Taluk,Thiruvallur District-601206.	1241
CIVIL ENGINEERING	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
97				ELECTRONICS AND COMMUNICATION ENGINEERING	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
ELECTRICAL AND ELECTRONICS ENGINEERING	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
84				INFORMATION TECHNOLOGY	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
MECHANICAL ENGINEERING	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
103.5				Computer Science and Engineering (Cyber Security)	Madha Institute of Engineering and Technology, Irandaam Kattalai, Sadhananthapuram, Thandalam post, Chennai-600122.	1243
116.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
104				Electronics Engineering (VLSI Design and Technology)	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
116.5	106			MECHANICAL ENGINEERING	Mohamed Sathak A J College of Engineering (Autonomous), #34, Rajiv Gandhi Road(OMR), IT Highway, Siruseri, Egattur, Chennai-603103.	1301
AGRICULTURAL ENGINEERING	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
115	95.5	91.5		BIO TECHNOLOGY	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
87.5				MECHANICAL ENGINEERING	Anand Institute of Higher Technology, Kalasalingam Nagar, Old Mahabalipuram Road, Kazhipattur Village, Chengalpattu Taluk, Kancheepuram District-603103.	1303
107				CIVIL ENGINEERING	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
101				ELECTRICAL AND ELECTRONICS ENGINEERING	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
105.5				MECHANICAL ENGINEERING	Misrimal Navajee Munoth Jain Engineering College, Guru Marudhar Kesari Building, Jyothi Nagar, Thorapakkam, Chennai-600097.	1310
92	92			Artificial Intelligence and Data Science	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
84.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
CIVIL ENGINEERING	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
82				COMPUTER SCIENCE AND ENGINEERING	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
110.5				ELECTRONICS AND COMMUNICATION ENGINEERING	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
ELECTRICAL AND ELECTRONICS ENGINEERING	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
90.5				INFORMATION TECHNOLOGY	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
MECHANICAL ENGINEERING	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
91				Computer Science and Engineering (Cyber Security)	T.J. Institute of Technology, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1318
CIVIL ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
91				COMPUTER SCIENCE AND ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
91.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
ELECTRICAL AND ELECTRONICS ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
100				ELECTRONICS AND INSTRUMENTATION ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
120.5				INFORMATION TECHNOLOGY	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
107				MECHANICAL ENGINEERING	Thangavelu Engineering College, Rajiv Gandhi Salai, Karapakkam, Chennai-600097.	1319
96				AGRICULTURAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
109	86	98.5		BIO MEDICAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
99				CIVIL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
93				ELECTRICAL AND ELECTRONICS ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
95.5				FOOD TECHNOLOGY	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
83.5				MECHANICAL ENGINEERING	Dhanalakshmi Srinivasan College of Engineering and Technology, ECR, Poonjeri, Mamallapuram, Kanchipuram-603104.	1322
85.5				Artificial Intelligence and Data Science	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
86				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
123				COMPUTER SCIENCE AND ENGINEERING	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
115				ELECTRONICS AND COMMUNICATION ENGINEERING	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
ELECTRICAL AND ELECTRONICS ENGINEERING	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
MECHANICAL ENGINEERING	Shikshaa Institute of Advanced Technologies (formerly Vi Institute of Technology), No. 96 Sirunkundram Post,Chengalpattu Taluk,Kancheepuram District-603108.	1333
112.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
CIVIL ENGINEERING	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
114.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
MECHANICAL ENGINEERING	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
96.5				Computer Science and Engineering (Cyber Security)	Sri Krishna Institute of Technology, Navaneedam Nagar, Panapakkam, Near Padappai, Kanchipuram-601301.	1335
107				Artificial Intelligence and Data Science	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
CIVIL ENGINEERING	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
85				COMPUTER SCIENCE AND ENGINEERING	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
162				ELECTRONICS AND COMMUNICATION ENGINEERING	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
ELECTRICAL AND ELECTRONICS ENGINEERING	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
MECHANICAL ENGINEERING	Mahalakshmi Tech Campus (formerly Mahalakshmi Engineering College), No.1 Bharathiyar Street, Prashanthi Nagar, Chromepet,Chennai-600044.	1339
141				Bachelor of Design	Mohamed Sathak A.J. Academy of Architecture, IT Highway, 34, Old Mahabalipuram Road, Egattur, Chenglepet Taluk, Kancheepuram District-603103.	1400
84				CIVIL ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
92.5				CHEMICAL ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
93.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
88.5				MECHANICAL ENGINEERING	Adhiparasakthi Engineering College, Melmaruvathur, Cheyyur Taluk, Kancheepuram District-603319.	1401
80.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Annai Teresa College of Engineering, Thirunavalur, Ulundurpet Taluk, Villupuram District-607204.	1402
100.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Annai Teresa College of Engineering, Thirunavalur, Ulundurpet Taluk, Villupuram District-607204.	1402
MECHANICAL ENGINEERING	Annai Teresa College of Engineering, Thirunavalur, Ulundurpet Taluk, Villupuram District-607204.	1402
91				ELECTRICAL AND ELECTRONICS ENGINEERING	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
94				MECHANICAL ENGINEERING	Dhanalakshmi College of Engineering, Manimangalam Puducheri Road, Manimangalam, Manimangalam Post, Sriperumbudur Taluk, Kancheepuram District, Chennai-601301.	1405
105				AUTOMOBILE ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
109		102.5		BIO MEDICAL ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
98.5				CIVIL ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
101.5				ELECTRONICS AND COMMUNICATION ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
113.5				ELECTRICAL AND ELECTRONICS ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
MECHANICAL ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
MARINE ENGINEERING	G K M College of Engineering and Technology, G K M Nagar, Alappakkam-Mappedu Road, New Perugalathur, Chennai-600063.	1407
AUTOMOBILE ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
89				CIVIL ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
90	80			ELECTRICAL AND ELECTRONICS ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
89.5				MECHANICAL ENGINEERING	Karpaga Vinayaga College of Engineering and Technology, G.S.T. Road, Chinna Kolambakkam, Palayanoor Post, Madurantagam Taluk, Kancheepuram Dist-603308.	1409
110.5				AERONAUTICAL ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
124.5	86	104		BIO MEDICAL ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
98				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
90.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
92				MECHANICAL ENGINEERING	Madha Engineering College, Madha Nagar,Somangalam Road, Kundrathur, Kanchipuram, Chennai-600069.	1411
97.5	85	82.5		MECHANICAL ENGINEERING	Mailam Engineering College, Mailam, Tindivanam Taluk, Villupuram District-604304.	1412
87.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
88.5				COMPUTER SCIENCE AND DESIGN	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
108.5				Electronics and Communication (Advanced Communication Technology)	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
119				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
103				Electronics Engineering (VLSI Design and Technology)	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
94.5		82.5		MECHANICAL ENGINEERING	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
87				Computer Science and Engineering (Cyber Security)	Sri Venkateswaraa College of Technology, Sirukulathur, Vadakal Village, Mathur Post, Sriperumbhudur, Kanchipuram-602105.	1413
118.5				CIVIL ENGINEERING	Prince Shri Venkateshwaraa Padmavathy Engineering College (Autonomous), Medavakkam - Mambakkam Road, Ponmar, Kanchipuram, Chennai-600127.	1414
83.75				CIVIL ENGINEERING	T.S.M.Jain College of Technology, Melur,Kallakurichi Taluk,Villupuram District-606201.	1415
COMPUTER SCIENCE AND ENGINEERING	T.S.M.Jain College of Technology, Melur,Kallakurichi Taluk,Villupuram District-606201.	1415
ELECTRONICS AND COMMUNICATION ENGINEERING	T.S.M.Jain College of Technology, Melur,Kallakurichi Taluk,Villupuram District-606201.	1415
ELECTRICAL AND ELECTRONICS ENGINEERING	T.S.M.Jain College of Technology, Melur,Kallakurichi Taluk,Villupuram District-606201.	1415
MECHANICAL ENGINEERING	T.S.M.Jain College of Technology, Melur,Kallakurichi Taluk,Villupuram District-606201.	1415
84				BIO MEDICAL ENGINEERING	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
122.5				BIO TECHNOLOGY	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
87.5				MECHANICAL ENGINEERING	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
97.5				PHARMACEUTICAL TECHNOLOGY	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
81				Computer Science and Engineering (Cyber Security)	Jaya Sakthi Engineering College, St.Mary's Nagar, Thiruninravur,(Near Avadi), Thiruvallur, Chennai-602024.	1416
MECHANICAL ENGINEERING	Tagore Engineering College, Rathinamangalam, Vandalur, Kanchipuram, Chennai-600127.	1420
104	88	87.5		MECHANICAL ENGINEERING	V.R.S. College of Engineering and Technology, Arasur & Post, Ulundurpet Taluk, Villupuram District-607107.	1421
85.5				Artificial Intelligence and Data Science	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
108				ELECTRONICS AND COMMUNICATION ENGINEERING	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
95				ELECTRICAL AND ELECTRONICS ENGINEERING	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
114.5				INFORMATION TECHNOLOGY	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
101.5				MECHANICAL ENGINEERING	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
131				Computer Science and Engineering (Cyber Security)	Asan Memorial College of Engineering and Technology, Asan Nagar, 9th kilometer, Chengalpattu - Mahabalipuram Highway, Post Box No.6, Chengalpattu-603001.	1423
MECHANICAL ENGINEERING	Dhaanish Ahmed College of Engineering, Dhaanish Nagar, Vanchuvancherry, Padappai(Near Tambaram), Sriperumbudur Taluk, Kancheepuram District-601301.	1424
97.5				Artificial Intelligence and Data Science	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
98				COMPUTER SCIENCE AND ENGINEERING	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
105				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
130				FASHION TECHNOLOGY	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
87				INFORMATION TECHNOLOGY	Sri Krishna Engineering College, Panapakkam Near Padappai Via Tambaram, Kanchipuram, Chennai-601301.	1427
103.5				Artificial Intelligence and Data Science	E.S.College of Engineering and Technology, Chennai Trunk Road, Ayyankoilpattu, Villupuram-605602.	1428
103				ELECTRONICS AND COMMUNICATION ENGINEERING	E.S.College of Engineering and Technology, Chennai Trunk Road, Ayyankoilpattu, Villupuram-605602.	1428
86				CIVIL ENGINEERING	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
107	99	98.5		ELECTRICAL AND ELECTRONICS ENGINEERING	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
104.5	88	86		MECHANICAL ENGINEERING	Maha Barathi Engineering College, A. Vasudevanur (post), Chinnasalem, Kallakurichi (Taluk), Villupuram-606201.	1430
CIVIL ENGINEERING	New Prince Shri Bhavani College of Engineering and Technology (Autonomous), Vengaivasal Main Road, Gowrivakkam, Chennai-600073.	1431
106				AERONAUTICAL ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
122.5	106	122		AGRICULTURAL ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
AUTOMOBILE ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
CIVIL ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
85.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
90.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
95.5				MECHANICAL ENGINEERING	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
102	88.5			Computer Science and Engineering (Cyber Security)	Surya Group of Institutions, NH-45, GST Road, Vikiravandi, Villupuram-605652.	1434
85.5				Artificial Intelligence and Data Science	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
CIVIL ENGINEERING	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
83.5				COMPUTER SCIENCE AND ENGINEERING	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
121				ELECTRONICS AND COMMUNICATION ENGINEERING	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
91.5				ELECTRICAL AND ELECTRONICS ENGINEERING	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
MECHANICAL ENGINEERING	A.R.Engineering College, Vadakuchipalayam, Kappiyampuliyur post, Villupuram-605601.	1436
117.5				AUTOMOBILE ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
147				CIVIL ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
90				MECHANICAL ENGINEERING	Rrase College of Engineering, Vanjuvancherry, Padappai, Sriperumbadur, Kancheepuram -601301.	1437
CIVIL ENGINEERING	Sree Krishna College of Engineering, Anaicut Post, Unnai Village, Vellore-632101.	1438
79				COMPUTER SCIENCE AND ENGINEERING	Sree Krishna College of Engineering, Anaicut Post, Unnai Village, Vellore-632101.	1438
114.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sree Krishna College of Engineering, Anaicut Post, Unnai Village, Vellore-632101.	1438
ELECTRICAL AND ELECTRONICS ENGINEERING	Sree Krishna College of Engineering, Anaicut Post, Unnai Village, Vellore-632101.	1438
MECHANICAL ENGINEERING	Sree Krishna College of Engineering, Anaicut Post, Unnai Village, Vellore-632101.	1438
88.5				CIVIL ENGINEERING	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
93.5				MECHANICAL ENGINEERING	A.K.T.Memorial College of Engineering and Technology, Neelamangalam( Post ), Kallakurichi Taluk, Villupuram District-606202.	1441
96				BIO MEDICAL ENGINEERING	Prince Dr. K. Vasudevan College of Engineering and Technology, Medavakkam-Mambakkam Road, Ponmar, Chennai-600127.	1442
81				Artificial Intelligence and Data Science	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
CIVIL ENGINEERING	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
107.5	83.5	91.5		COMPUTER SCIENCE AND ENGINEERING	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
84				ELECTRONICS AND COMMUNICATION ENGINEERING	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
114				MECHANICAL ENGINEERING	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
Computer Science and Engineering (Cyber Security)	R.M.Engineering College, Zamin Endathur Village, Madurantakam, Kanchipuram-603311.	1444
111.5				Artificial Intelligence and Data Science	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
120.5				CIVIL ENGINEERING	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
83				COMPUTER SCIENCE AND ENGINEERING	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
84				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
98				MECHANICAL ENGINEERING	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
Computer Science and Engineering (Cyber Security)	Sri Rangapoopathi College of Engineering, Alampoondi Village & Post, Gingee Taluk, Villupuram District-604151.	1445
96				AGRICULTURAL ENGINEERING	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
82				CIVIL ENGINEERING	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
94				MECHANICAL ENGINEERING	Saraswathy College of Engineering and Technology, NH-45 Main Road, Olakkur, Tindivanam, Villupuram-604307.	1449
107	102.5			COMPUTER SCIENCE AND BUSSINESS SYSTEM	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
89				CIVIL ENGINEERING	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
87.5				ELECTRICAL AND ELECTRONICS ENGINEERING	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
87				MECHANICAL ENGINEERING	PERI Institute of Technology (Autonomous), Mannivakkam,Tambaram, Kancheepuram, Chennai-600048.	1452
105				CIVIL ENGINEERING	Adhiparasakthi College of Engineering, G.B.Nagar, Kalavai, Arcot Taluk, Vellore District-632506.	1501
94.5				BIO TECHNOLOGY	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
CIVIL ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
CHEMICAL ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
110.5				COMPUTER SCIENCE AND ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
ELECTRONICS AND COMMUNICATION ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
85				ELECTRICAL AND ELECTRONICS ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
INSTRUMENTATION AND CONTROL ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
136	96.5			INFORMATION TECHNOLOGY	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
MECHANICAL ENGINEERING	Arulmigu Meenakshi Amman College of Engineering, Vadamavandal Village, Namandi Post,(Near Kanchipuram),Tiruvanamalai-604410.	1503
91				AGRICULTURAL ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
115.5	103			CIVIL ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
103.5				CHEMICAL ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
83.5				MECHANICAL ENGINEERING	Arunai Engineering College, Chittor-Cuddalore Raod, Mathur, Tiruvannamalai-606603.	1504
109.5				CIVIL ENGINEERING	C.Abdul Hakeem College of Engineering and Technology, Hakeem Nagar, Melvisharam, Vellore -632509.	1505
88.5				MECHANICAL ENGINEERING	Ganadipathy Tulsi's Jain Engineering College, Chittoor-Cuddalore Road, Kaniyambadi, Vellore-632102.	1507
119.5				CIVIL ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
111.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
87				ELECTRONICS AND INSTRUMENTATION ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
94				MECHANICAL ENGINEERING	Meenakshi College of Engineering, 12,Vembuli Amman Koil Street, West K K Nagar, Chennai-600078.	1509
104.5				CIVIL ENGINEERING	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
87.5	84.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
93	90.5			MECHANICAL ENGINEERING	Priyadarshini Engineering College, Chettiyappanur Village & Post, Vaniyambadi, Vellore-635751.	1510
CIVIL ENGINEERING	RANIPPETTAI ENGINEERING COLLEGE, THENKADAPPANTHANGAL, VELLORE DISTRICT 632513	1511
92				COMPUTER SCIENCE AND ENGINEERING	RANIPPETTAI ENGINEERING COLLEGE, THENKADAPPANTHANGAL, VELLORE DISTRICT 632514	1511
ELECTRONICS AND COMMUNICATION ENGINEERING	RANIPPETTAI ENGINEERING COLLEGE, THENKADAPPANTHANGAL, VELLORE DISTRICT 632517	1511
ELECTRICAL AND ELECTRONICS ENGINEERING	RANIPPETTAI ENGINEERING COLLEGE, THENKADAPPANTHANGAL, VELLORE DISTRICT 632516	1511
MECHANICAL ENGINEERING	RANIPPETTAI ENGINEERING COLLEGE, THENKADAPPANTHANGAL, VELLORE DISTRICT 632515	1511
85				CIVIL ENGINEERING	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
84				MECHANICAL ENGINEERING	S.K.P. Engineering College, Chinnkangiyanur, Somasipadi Post, Tiruvannamalai District-606611.	1512
98.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Balaji Chockalingam Engineering College, Irumbedu, Arni Taluk,Tiruvannamalai District-632317.	1513
88.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Balaji Chockalingam Engineering College, Irumbedu, Arni Taluk,Tiruvannamalai District-632317.	1513
COMPUTER SCIENCE AND ENGINEERING	Sri Nandhanam College of Engineering and Technology, Molagarampatti, Tirupattur, Vellore-635601.	1514
97				AGRICULTURAL ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
96				CIVIL ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
95.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
98				ELECTRICAL AND ELECTRONICS ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
83				MECHANICAL ENGINEERING	Thirumalai Engineering College, Kilambi, Krishnapuram Post, Kanchipuram-631551.	1517
135.5				AERONAUTICAL ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
91.5				AUTOMOBILE ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
95.5				CIVIL ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
100	80			ELECTRONICS AND COMMUNICATION ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
86				ELECTRICAL AND ELECTRONICS ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
96.5				ELECTRONICS AND INSTRUMENTATION ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
95				MECHANICAL ENGINEERING	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
PETRO CHEMICAL TECHNOLOGY	Thiruvalluvar College of Engineering and Technology, Arunachala City,Ponnur Hills, Vandavasi, Thiruvannamalai District-604505.	1518
CIVIL ENGINEERING	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
83				ELECTRONICS AND COMMUNICATION ENGINEERING	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
90				ELECTRICAL AND ELECTRONICS ENGINEERING	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
81				MECHANICAL ENGINEERING	Bharathidasan Engineering College, K.Bandarapalli Post, Nattrampalli, Vellore District-635854.	1519
93				MECHANICAL ENGINEERING	Kingston Engineering College, Chittoor Main Road, Chiristianpet Village, Mettukulam Panchayat, Katpadi Taluk, Vellore District-632059.	1520
94.5				AUTOMOBILE ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
CIVIL ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
91				ELECTRICAL AND ELECTRONICS ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
97.5				MECHANICAL ENGINEERING	Global Institute of Engineering and Technology, 257/1, Bangalore-Chennai Highway,Melvisharam, Vellore-632509.	1523
117.5				CIVIL ENGINEERING	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
86				COMPUTER SCIENCE AND ENGINEERING	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
ELECTRONICS AND COMMUNICATION ENGINEERING	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
85.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
80.5				MECHANICAL ENGINEERING	Annamalaiar College Of Engineering, Chetpet-Polur Road, Polur Taluk, Thiruvannamalai District-606902.	1524
CIVIL ENGINEERING	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
94.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
89.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
90				INFORMATION TECHNOLOGY	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
83				MECHANICAL ENGINEERING	Podhigai College of Engineering and Technology, Salem Main Road, Adiyur Post, Tirupattur Taluk,Tirupattur, Vellore District.-635601.	1525
CIVIL ENGINEERING	Sri Krishna College of Engineering, T.R.S. Campus, Sri Krishna Nagar, Tiruttani Road,Arakkonam, Vellore-631003.	1526
102.5				COMPUTER SCIENCE AND ENGINEERING	Sri Krishna College of Engineering, T.R.S. Campus, Sri Krishna Nagar, Tiruttani Road,Arakkonam, Vellore-631003.	1526
98				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Krishna College of Engineering, T.R.S. Campus, Sri Krishna Nagar, Tiruttani Road,Arakkonam, Vellore-631003.	1526
ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Krishna College of Engineering, T.R.S. Campus, Sri Krishna Nagar, Tiruttani Road,Arakkonam, Vellore-631003.	1526
MECHANICAL ENGINEERING	Sri Krishna College of Engineering, T.R.S. Campus, Sri Krishna Nagar, Tiruttani Road,Arakkonam, Vellore-631003.	1526
CIVIL ENGINEERING	Oxford College of Engineering, Venmani Village, Karaipoondi Post, Polur, Tiruvannamalai-606803.	1529
COMPUTER SCIENCE AND ENGINEERING	Oxford College of Engineering, Venmani Village, Karaipoondi Post, Polur, Tiruvannamalai-606803.	1529
ELECTRONICS AND COMMUNICATION ENGINEERING	Oxford College of Engineering, Venmani Village, Karaipoondi Post, Polur, Tiruvannamalai-606803.	1529
ELECTRICAL AND ELECTRONICS ENGINEERING	Oxford College of Engineering, Venmani Village, Karaipoondi Post, Polur, Tiruvannamalai-606803.	1529
MECHANICAL ENGINEERING	Oxford College of Engineering, Venmani Village, Karaipoondi Post, Polur, Tiruvannamalai-606803.	1529
86.5		85.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Idhaya Engineering College for Women, Nainarpalayam Road,Chinna Salem, Villupuram District.-606201.	1605
135				ELECTRICAL AND ELECTRONICS ENGINEERING	Idhaya Engineering College for Women, Nainarpalayam Road,Chinna Salem, Villupuram District.-606201.	1605
123				CIVIL ENGINEERING	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
90				MECHANICAL ENGINEERING	N.S.N. College of Engineering and Technology, N.S.N, Kalvi Nagar, Karur - Madurai NH-7, Manalmedu, Karur-639003.	2327
83.5				Artificial Intelligence and Data Science	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
CIVIL ENGINEERING	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
96.5				COMPUTER SCIENCE AND ENGINEERING	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
ELECTRONICS AND COMMUNICATION ENGINEERING	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
ELECTRICAL AND ELECTRONICS ENGINEERING	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
144.99				MECHANICAL ENGINEERING	Aishwarya College of Engineering and Technology, Errattaikarad, Paruvachi (Post), Anthiyur, Bhavani (Taluk), Erode District-638312.	2332
83				ELECTRICAL AND ELECTRONICS ENGINEERING	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
92		83		MECHANICAL ENGINEERING	Asian College of Engineering and Technology, 294/2,Asian College Road, Kondayampalayam, Near Saravanampatti, Coimbatore-641110.	2338
84.5				Artificial Intelligence and Data Science	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
80.5				BIO MEDICAL ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
92				CIVIL ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
85				COMPUTER SCIENCE AND ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
86				ELECTRONICS AND COMMUNICATION ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
88	83			ELECTRICAL AND ELECTRONICS ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
86.5				INFORMATION TECHNOLOGY	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
81				MECHANICAL ENGINEERING	Ganesh College of Engineering, Attur Main Road, Mettupatti, Salem-636111.	2341
83				CIVIL ENGINEERING	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
87		80		MECHANICAL ENGINEERING	Sri Ranganathar Institute of Engineering and Technology, S.F No:162, Athipalayam village, Thudiyalur-kovilpalayam Road, Coimbatore-641110.	2342
85				AGRICULTURAL ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
109.5		88		CIVIL ENGINEERING	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
90				ROBOTICS AND AUTOMATION	Dhirajlal Gandhi College of Technology, Sikkanampatty, Opposite to Airport,Omalur Taluk, Salem District-636309.	2345
111.5				Artificial Intelligence and Data Science	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
105.5				BIO MEDICAL ENGINEERING	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
85.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
85				ELECTRICAL AND ELECTRONICS ENGINEERING	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
88.5				INFORMATION TECHNOLOGY	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
90				MECHANICAL ENGINEERING	Shree Sathyam College of Engineering and Technology, Manjakkal Patti, Kuppanur Post, Sankari Taluk, Salem District-637301.	2346
102				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
93				BIO MEDICAL ENGINEERING	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
119.5	104	91		COMPUTER SCIENCE AND ENGINEERING	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
105	87			ROBOTICS AND AUTOMATION	Dhaanish Ahmed Institute of Technology, Pitchanur Village, Coimbatore-641018.	2349
195.5				CIVIL ENGINEERING	Jairupaa College of Engineering, Thottiapalayam, Kathankanni-Po, Kangayam-Tk, Tiruppur-641604.	2350
81				COMPUTER SCIENCE AND ENGINEERING	Jairupaa College of Engineering, Thottiapalayam, Kathankanni-Po, Kangayam-Tk, Tiruppur-641604.	2350
ELECTRONICS AND COMMUNICATION ENGINEERING	Jairupaa College of Engineering, Thottiapalayam, Kathankanni-Po, Kangayam-Tk, Tiruppur-641604.	2350
ELECTRICAL AND ELECTRONICS ENGINEERING	Jairupaa College of Engineering, Thottiapalayam, Kathankanni-Po, Kangayam-Tk, Tiruppur-641604.	2350
MECHANICAL ENGINEERING	Jairupaa College of Engineering, Thottiapalayam, Kathankanni-Po, Kangayam-Tk, Tiruppur-641604.	2350
90.5				CIVIL ENGINEERING	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
109	102	93		ELECTRONICS AND COMMUNICATION ENGINEERING	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
102	96.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Pollachi Institute of Engineering and Technology, 107/1, Poosaripatti Village, Pollachi to Dharapuram road, Poosaripatti(post) Pollachi, Coimbatore-642205.	2354
101				Artificial Intelligence and Data Science	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
CIVIL ENGINEERING	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
111.5				COMPUTER SCIENCE AND ENGINEERING	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
ELECTRONICS AND COMMUNICATION ENGINEERING	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
ELECTRICAL AND ELECTRONICS ENGINEERING	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
116				MECHANICAL ENGINEERING	Arulmurugan College of Engineering, Karvazhi Road, Thennilai, Aravakurichy Taluk, Karur-639206.	2356
94.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
94.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
92.5				CIVIL ENGINEERING	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
89.5				MECHANICAL ENGINEERING	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
87.5				Computer Science and Engineering (Cyber Security)	Arjun College of Technology, 310/1B, Chettiyakkapalayam, Kinathukadavu, Coimbatore-642120.	2367
127				CIVIL ENGINEERING	Vishnu Lakshmi College of Engineering and Technology, 10/1,Kambar Street, Kanjikonampalayam, Vellalore(PO), Coimbatore-641111.	2368
COMPUTER SCIENCE AND ENGINEERING	Vishnu Lakshmi College of Engineering and Technology, 10/1,Kambar Street, Kanjikonampalayam, Vellalore(PO), Coimbatore-641111.	2368
ELECTRONICS AND COMMUNICATION ENGINEERING	Vishnu Lakshmi College of Engineering and Technology, 10/1,Kambar Street, Kanjikonampalayam, Vellalore(PO), Coimbatore-641111.	2368
ELECTRICAL AND ELECTRONICS ENGINEERING	Vishnu Lakshmi College of Engineering and Technology, 10/1,Kambar Street, Kanjikonampalayam, Vellalore(PO), Coimbatore-641111.	2368
MECHANICAL ENGINEERING	Vishnu Lakshmi College of Engineering and Technology, 10/1,Kambar Street, Kanjikonampalayam, Vellalore(PO), Coimbatore-641111.	2368
COMPUTER SCIENCE AND ENGINEERING	Cheran College of Technology, Cheran Nagar, Thittuparai, Kangeyam, Tiruppur-638701.	2378
152.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Cheran College of Technology, Cheran Nagar, Thittuparai, Kangeyam, Tiruppur-638701.	2378
MECHANICAL ENGINEERING	Cheran College of Technology, Cheran Nagar, Thittuparai, Kangeyam, Tiruppur-638701.	2378
Computer Science and Engineering (Cyber Security)	Cheran College of Technology, Cheran Nagar, Thittuparai, Kangeyam, Tiruppur-638701.	2378
83.5				AERONAUTICAL ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
100.5				CIVIL ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
86				CHEMICAL ENGINEERING	Adhiyamaan College of Engineering (Autonomous), Aeri Campus, Dr.M.G.R.Nagar, Hosur, Krishnagiri District-635109.	2601
110.5	84.5			Artificial Intelligence and Data Science	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
AGRICULTURAL ENGINEERING	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
103.5				COMPUTER SCIENCE AND ENGINEERING	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
ELECTRONICS AND COMMUNICATION ENGINEERING	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
97				INFORMATION TECHNOLOGY	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
117				MEDICAL ELECTRONICS	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
MECHANICAL ENGINEERING	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
ROBOTICS AND AUTOMATION	Annai Mathammal Sheela Engineering College, Erumapatty Post, Namakkal-637013.	2602
100.5	94.5			AGRICULTURAL ENGINEERING	Muthayammal Engineering College (Autonomous), Kakkaveri, Rasipuram (Tk), Namakkal District-637408.	2610
108	97	100.5		AGRICULTURAL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
96	91	83.5		CIVIL ENGINEERING	Paavai Engineering College (Autonomous), NH-7, Paavai Nagar, Pachal, Namakkal-637018.	2611
90				BIO MEDICAL ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
90.5				CIVIL ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
87	82.5	85.5		ELECTRONICS AND COMMUNICATION ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
90				ELECTRICAL AND ELECTRONICS ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
88.5				MECHANICAL ENGINEERING	PGP College of Engineering and Technology, Namakkal-Paramathi NH 7 Road, Namakkal-637207.	2612
CIVIL ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
87.5				ELECTRICAL AND ELECTRONICS ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
80.5				MECHANICAL ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
84				PETRO CHEMICAL TECHNOLOGY	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
121				PETROLEUM ENGINEERING	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
TEXTILE CHEMISTRY	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
92				TEXTILE TECHNOLOGY	SSM College of Engineering, NH-47 Salem Main Road, Komarapalayam, Namakkal District-638183.	2614
Artificial Intelligence and Data Science	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
CIVIL ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
COMPUTER SCIENCE AND ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
ELECTRONICS AND COMMUNICATION ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
ELECTRICAL AND ELECTRONICS ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
ELECTRONICS AND INSTRUMENTATION ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
INFORMATION TECHNOLOGY	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
MECHANICAL ENGINEERING	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
Computer Science and Engineering (Cyber Security)	Sapthagiri College of Engineering, NH-7, Krishnagiri Main Road,Palacode Taluk Periyanahalli Village & Post Dharmapuri District-635205.	2616
100				CIVIL ENGINEERING	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
88				MECHANICAL ENGINEERING	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
82.5				ROBOTICS AND AUTOMATION	Sengunthar Engineering College (Autonomous), Kosavampalayam, Kumaramangalam (Post),Tiruchengode (Taluk),Namakkal District-637205.	2617
103.5	89			AGRICULTURAL ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
120.5	95.5			CHEMICAL ENGINEERING	The Kavery Engineering College, M. Kalipatti, Mecheri (Post), Mettur Taluk, Salem District-636453.	2625
84.5				BIO MEDICAL ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
87.5				BIO TECHNOLOGY	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
127				CIVIL ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
98.5	88.5	81		ELECTRICAL AND ELECTRONICS ENGINEERING	Selvam College of Technology (Autonomous), Salem Road NH-7, Pappinaickenpatti (Post), Ponnusamy Nagar, Namakkal (Tk & Dt)-637003.	2627
102				AUTOMOBILE ENGINEERING	Paavai College of Engineering, Paavai Nagar, NH-7,Pachal, Namakkal-637018.	2628
83				COMPUTER SCIENCE AND ENGINEERING	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
84				ELECTRONICS AND COMMUNICATION ENGINEERING	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
110				ELECTRICAL AND ELECTRONICS ENGINEERING	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
MECHANICAL ENGINEERING	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
80				Computer Science and Engineering (Cyber Security)	Vidyaa Vikas College of Engineering and Technology, Varahoorampatti Village, Tiruchengode Taluk, Namakkal-637214.	2633
101				Artificial Intelligence and Data Science	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
81.5				BIO MEDICAL ENGINEERING	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
96				COMPUTER SCIENCE AND ENGINEERING	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
104.5				ELECTRONICS AND COMMUNICATION ENGINEERING	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
95				ELECTRICAL AND ELECTRONICS ENGINEERING	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
90	85.5			MECHANICAL ENGINEERING	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
80.5				Computer Science and Engineering (Cyber Security)	CMS College of Engineering, CMS Nagar, Eranapuram Post, Namakkal-637003.	2635
98.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Mahendra Engineering College for Women, Komaramanagalam Post,Tiruchengode Taluk,Namakkal District-637205.	2638
90.5	84.5			ELECTRICAL AND ELECTRONICS ENGINEERING	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
88	81.5			MECHANICAL ENGINEERING	R P Sarathy Institute of Technology , Poosaripatty(PO), Omalur Taluk, Salem-636305.	2639
102.5				AGRICULTURAL ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
89				CIVIL ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
80.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
85				MECHANICAL ENGINEERING	Jayalakshmi Institute of Technology, Thoppur, Dharmapuri District-636352.	2640
96				CIVIL ENGINEERING	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
93	83.5			COMPUTER SCIENCE AND ENGINEERING	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
83.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
99				ELECTRICAL AND ELECTRONICS ENGINEERING	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
86				INFORMATION TECHNOLOGY	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
87				MECHANICAL ENGINEERING	Varuvan Vadivelan Institute of Technology, NH 7, Krishnagiri Main Road, Gundalapatty, Dharmapuri-636703.	2641
117				CIVIL ENGINEERING	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
83.5				MECHANICAL ENGINEERING	Tagore Institute of Engineering and Technology, Salem-Chennai Bye Pass Road, Deviyakurichi (Po), Attur (Tk), Salem (Dt)-636112.	2646
87.5				ELECTRICAL AND ELECTRONICS ENGINEERING	J.K.K.Nataraja College of Engineering and Technology, Sf No. 147/1,2,4 Komarapalayam Amani, Thattankuttai Panchayat, Tiruchengode, Namakkal-638183.	2647
80				MECHANICAL ENGINEERING	J.K.K.Nataraja College of Engineering and Technology, Sf No. 147/1,2,4 Komarapalayam Amani, Thattankuttai Panchayat, Tiruchengode, Namakkal-638183.	2647
83	77.5	82.5		AUTOMOBILE ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
82.5				CIVIL ENGINEERING	Annapoorana Engineering College (Autonomous), Sankari Main Road (NH-47), Periyaseeragapadi, Salem-636308.	2648
98	81.5		80.5	ELECTRONICS AND COMMUNICATION ENGINEERING	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
ELECTRICAL AND ELECTRONICS ENGINEERING	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
81				MECHANICAL ENGINEERING	Christ The King Engineering College, Cecilia Gardens, Chikkarampalayam Village, Karamadai, Coimbatore-641104.	2650
103.5	93.5			COMPUTER SCIENCE AND ENGINEERING	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
103.5				ELECTRONICS AND COMMUNICATION ENGINEERING	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
91				ELECTRICAL AND ELECTRONICS ENGINEERING	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
100				MECHANICAL ENGINEERING	AL-Ameen Engineering College (Autonomous), Karundevanpalayam, Nanjai Uthukkuli Post, Erode District-638104.	2652
82				BIO MEDICAL ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
CIVIL ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
90.5				COMPUTER SCIENCE AND ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
83.5				ELECTRONICS AND COMMUNICATION ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
93.5				ELECTRICAL AND ELECTRONICS ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
102.5	96.5	98		INFORMATION TECHNOLOGY	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
MECHANICAL ENGINEERING	V S A Group of Institutions, NH-47 Main Road, Uthamasolapuram Post, Salem-636010.	2658
136	97	124		Artificial Intelligence and Data Science	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
117.5	84	116.5		BIO TECHNOLOGY	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
CIVIL ENGINEERING	Salem College of Engineering and Technology, NH-68 Salem-Attur Main Road, Mettupatty Perumapalayam, Salem-636111.	2659
102	80			Artificial Intelligence and Data Science	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
92				AGRICULTURAL ENGINEERING	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
91.5				BIO MEDICAL ENGINEERING	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
84				MECHANICAL ENGINEERING	Shreenivasa Engineering College, B.Pallipatti, Bommidi, Pappireddipatti Taluk, Dharmapuri District-635301.	2683
93.5		89		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
110.5				CIVIL ENGINEERING	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
132.5				ELECTRICAL AND ELECTRONICS ENGINEERING	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
86				MECHANICAL ENGINEERING	CSI College of Engineering, Ketti Valley, The Nilgiris-643215.	2705
82				MECHANICAL ENGINEERING (TAMIL MEDIUM)	Erode Sengunthar Engineering College (Autonomous), Thudupathi, Perundurai (Tk), Erode District-638057.	2707
105				CIVIL ENGINEERING	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
83.5				ELECTRICAL AND ELECTRONICS ENGINEERING	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
88.5		80		MECHANICAL ENGINEERING	M.P.Nachimuthu M.Jaganathan Engineering College, Chennimalai, Erode-638112.	2713
94				AGRICULTURAL ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
103				ELECTRICAL AND ELECTRONICS ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
86				GEO INFORMATICS	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
104				MEDICAL ELECTRONICS	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
95	95			MECHANICAL ENGINEERING	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
99				Mechatronics Engineering	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
93				TEXTILE TECHNOLOGY	Park College of Engineering and Technology, Avinashi Road (NH-47), Kaniyur,Coimbatore-641659.	2716
103.5				CIVIL ENGINEERING	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
89.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
96	95.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
84				MECHANICAL ENGINEERING	Sasurie College of Engineering, Vijayamangalam, Tirupur District-638056.	2717
106.5				AUTOMOBILE ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
118.5				CIVIL ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
118				ELECTRICAL AND ELECTRONICS ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
99.5	89.5	98		INSTRUMENTATION AND CONTROL ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
MECHANICAL ENGINEERING	Tamilnadu College of Engineering, Palanisame Ravi Nagar, Karumathampatti Post, Coimbatore-641659.	2721
100				MECHANICAL ENGINEERING	Info Institute of Engineering, S F No.194-200, N.H.209, Sathy Road, Sarakarsamakulam, Kovilpalayam, Coimbatore-641107.	2732
CIVIL ENGINEERING	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
105				COMPUTER SCIENCE AND ENGINEERING	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
91				ELECTRONICS AND COMMUNICATION ENGINEERING	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
ELECTRICAL AND ELECTRONICS ENGINEERING	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
95				FASHION TECHNOLOGY	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
MECHANICAL ENGINEERING	Angel College of Engineering and Technology, PK Palayam PO,Dharapuram Main Road, Ugayanur village, Tiruppur-641665.	2733
81.5				CIVIL ENGINEERING	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
94.5		83		MECHANICAL ENGINEERING	Sri Sai Ranganathan Engineering College , Viraliyur Post, Thondamuthur(via), Coimbatore-641109.	2737
112.5	99	84		CIVIL ENGINEERING	Adithya Institute of Technology (Autonomous), S.F.No. 348/1,349/1, Kurumbapalayam, SS Kulam(PO), Coimbatore-641107.	2744
89.5				CIVIL ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
89.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
85				MECHANICAL ENGINEERING	Shree Venkateshwara Hi-Tech Engineering College (Autonomous), Erode-Sathy Main Road,Sri Kalaivani Nagar, Othakuthirai,K, Mettupalayam (Po), Gobichettipalayam (Tk), Erode (Dt)-638455.	2747
96	85			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
81.25				CIVIL ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
83				ELECTRONICS AND COMMUNICATION ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
94.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
77.5				MECHANICAL ENGINEERING	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
108	102	100		Computer Science and Engineering (Cyber Security)	Surya Engineering College, Perundurai Road,Manalmedu, Mettukadai,Kathirampatti Post, Erode-638107.	2748
88.5				AGRICULTURAL ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
104.5	88.5			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
92	86.5	89		BIO MEDICAL ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
87.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
83				MECHANICAL ENGINEERING	Easa College of Engineering and Technology, NH-47, Palakkad main Road, Navakkarai Post, Coimbatore-641105.	2749
95				Artificial Intelligence and Data Science	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
98.5				AUTOMOBILE ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
126.5				CIVIL ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
82.5				COMPUTER SCIENCE AND ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
86				ELECTRONICS AND COMMUNICATION ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
94				ELECTRICAL AND ELECTRONICS ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
96				INFORMATION TECHNOLOGY	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
89				MECHANICAL ENGINEERING	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
86				Computer Science and Engineering (Cyber Security)	JKK Munirajah College of Technology (Autonomous), 377/1A, Punjai Thurayampalayam, Thookkanickenpalayam (Post), Thookkanickenpalayam, Gobi (Tk), Erode-638506.	2758
89.5				CIVIL ENGINEERING	Jansons Institute of Technology (Autonomous), SF.NO.443/1,2, 442/1A & 442/1B Karumathampatty, Coimbatore-641659.	2762
82				CIVIL ENGINEERING	Akshaya College of Engineering and Technology, SF No.112/1CPT,114/1,115/1,116/2C, Bagavathipalayam Road,Kinathukadavu, Coimbatore-642109.	2763
92				BIO MEDICAL ENGINEERING	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
CIVIL ENGINEERING	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
82				COMPUTER SCIENCE AND ENGINEERING	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
ELECTRICAL AND ELECTRONICS ENGINEERING	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
81.5				INFORMATION TECHNOLOGY	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
MECHANICAL ENGINEERING	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
88.5				Computer Science and Engineering (Cyber Security)	SRG Engineering College, SH-95,Mohanur Road, Aniyapuram, Namakkal-637017.	2767
104.5				Artificial Intelligence and Data Science	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
105				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
87.5				CIVIL ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
80				COMPUTER SCIENCE AND ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
96				ELECTRONICS AND COMMUNICATION ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
101.5				ENVIRONMENTAL ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
MECHANICAL ENGINEERING	Park College of Technology, Prema Ravi Nagar, Karumathampatty, Coimbatore-641659.	2768
122				MECHANICAL ENGINEERING	Studyworld College of Engineering, Alagu Nachiamman Koil Road, Palathurai Post, Coimbatore-641105.	2770
83				MECHANICAL ENGINEERING	C M S College of Engineering and Technology, Appachigoundapathy, Kumittipathy Post, Coimbatore-641032.	2772
101				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Tiruchirappalli (Bharathidasan Institute of Technology) Tiruchirappalli District 620024	3011
83				CIVIL ENGINEERING	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
93				MECHANICAL ENGINEERING	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
109				CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Ariyalur Kathankudikadu Village Thelur Post Ariyalur District 621704	3016
96				CIVIL ENGINEERING	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
98.5	98	85.5		CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
84				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Thirukkuvalai Nagappattinam District 610204	3018
102	96.5	88		CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
80				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Panruti Chennai-Kumbakonam Highway Panikkankuppam Panruti Cuddalore District 607106	3019
112				CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
86				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Pattukkottai ECR Road Rajamadam Pattukkottai Taluk Thanjavur District 614701	3021
96				CIVIL ENGINEERING	Krishnasamy College of Engineering and Technology, Nellikuppam Main Road, S.Kumarapuram, Cuddalore-607109.	3410
116.5	103	96		MECHANICAL ENGINEERING	C.K. College of Engineering & Technology, Jayaram Nagar, Chellangkuppam, Cuddalore-607003.	3425
127.5	80.5	108		AGRICULTURAL ENGINEERING	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
107				CIVIL ENGINEERING	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
117.5	95.5			MECHANICAL ENGINEERING	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
120	101			Computer Science and Engineering (Cyber Security)	Sri Ramakrishna College of Engineering, Sri Saradha Nagar, NH - 45, Perambalur-621113.	3454
92.5				AGRICULTURAL ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
84				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
92				ELECTRONICS AND COMMUNICATION ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
98.5				ELECTRICAL AND ELECTRONICS ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
86				MECHANICAL ENGINEERING	KSK College of Engineering and Technology, Thanjavur Main Road, Ammapet (Village), Dharasuram Post, Kumbakonam Taluk, Thanjavur District-612702.	3456
CIVIL ENGINEERING	Surya College of Engineering , Somu Nagar, Konalai, Tiruchirappalli-621132.	3460
93				COMPUTER SCIENCE AND ENGINEERING	Surya College of Engineering , Somu Nagar, Konalai, Tiruchirappalli-621132.	3460
88				ELECTRICAL AND ELECTRONICS ENGINEERING	Surya College of Engineering , Somu Nagar, Konalai, Tiruchirappalli-621132.	3460
85				MECHANICAL ENGINEERING	Surya College of Engineering , Somu Nagar, Konalai, Tiruchirappalli-621132.	3460
99				ELECTRONICS AND COMMUNICATION ENGINEERING	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
90.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
83.5				MECHANICAL ENGINEERING	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
81.5				Computer Science and Engineering (Cyber Security)	Arifa Institute of Technology, Esanoor, Keelaiyur Post, Tirukkuvalai Taluk, Nagapattinam District-611103.	3461
81.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Nelliandavar Institute of Technology, Nerunjikorai Village, Pudhupalayam, Ariyalur Taluk & District-621704.	3466
88.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Nelliandavar Institute of Technology, Nerunjikorai Village, Pudhupalayam, Ariyalur Taluk & District-621704.	3466
87				MECHANICAL ENGINEERING	Nelliandavar Institute of Technology, Nerunjikorai Village, Pudhupalayam, Ariyalur Taluk & District-621704.	3466
Artificial Intelligence and Data Science	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
CIVIL ENGINEERING	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
112				COMPUTER SCIENCE AND ENGINEERING	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
ELECTRONICS AND COMMUNICATION ENGINEERING	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
87				ELECTRICAL AND ELECTRONICS ENGINEERING	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
83				MECHANICAL ENGINEERING	Star Lion College of Engineering and Technology, Main Road, Manankorai, Thanjavur-614206.	3766
83				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
80.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
108.5	91	87		ELECTRONICS AND COMMUNICATION ENGINEERING	OASYS Institute of Technology, Tiruchirappalli-Thuraiyur Mani Road, Pulivalam P.O Musiri Taluk, Tiruchirappalli-621006.	3782
96.5	87			AERONAUTICAL ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
96				ELECTRICAL AND ELECTRONICS ENGINEERING	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
88				Mechatronics Engineering	M.A.M. School of Engineering (Autonomous), Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3786
117	96.5	95.5		CIVIL ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
119	105			INSTRUMENTATION AND CONTROL ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
114.5	106.5	109.5		MECHANICAL ENGINEERING	A.V.C. College of Engineering, Mannampandal, Mayiladuthurai, Nagapattinam-609305.	3801
Civil Engineering	Shri Angalamman College of Engineering and Technology, Ramanan Nagar, Siruganoor, Tiruchirappalli-621105.	3802
Computer Science and Engineering	Shri Angalamman College of Engineering and Technology, Ramanan Nagar, Siruganoor, Tiruchirappalli-621105.	3802
Electrical and Electronics Engineering	Shri Angalamman College of Engineering and Technology, Ramanan Nagar, Siruganoor, Tiruchirappalli-621105.	3802
Mechanical Engineering	Shri Angalamman College of Engineering and Technology, Ramanan Nagar, Siruganoor, Tiruchirappalli-621105.	3802
97.5				CHEMICAL ENGINEERING	Anjalai Ammal Mahalingam Engineering College, Kovilvenni, Thiruvarur-614403.	3803
93				BIO MEDICAL ENGINEERING	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
91				ELECTRICAL AND ELECTRONICS ENGINEERING	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
83.5				MECHANICAL ENGINEERING	Arasu Engineering College, Chennai Main Road, Thiruvisanallur - Village, Thiruvidaimaruthur - Taluk, Kumbakonam,Thanjavur-612501.	3804
93.5				AGRICULTURAL ENGINEERING	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
111.5		107		BIO TECHNOLOGY	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
87.5				PHARMACEUTICAL TECHNOLOGY	Dhanalakshmi Srinivasan Engineering College (Autonomous), Thuraiyur Road, Perambalur-621212.	3805
110.5	101.5			AERONAUTICAL ENGINEERING	J.J. College of Engineering and Technology, Ammapettai, Poolankulathupatti Post, Tiruchirappalli-620009.	3807
CIVIL ENGINEERING	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
COMPUTER SCIENCE AND ENGINEERING	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
ELECTRONICS AND COMMUNICATION ENGINEERING	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
ELECTRICAL AND ELECTRONICS ENGINEERING	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
INFORMATION TECHNOLOGY	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
MECHANICAL ENGINEERING	Jayaram College of Engineering and Technology, Karattampatty, Pagalavadi, Thuraiyur Taluk, Tiruchirappalli-621014.	3808
84				AGRICULTURAL ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
99.5				BIO TECHNOLOGY	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
96		94		CIVIL ENGINEERING	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
90				FOOD TECHNOLOGY	M A M College of Engineering, Trichy-Chennai Trunk Road, Siruganur, Tiruchirappalli-621105.	3810
97.5				BIO MEDICAL ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
87.5				CIVIL ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
86.5				ELECTRICAL AND ELECTRONICS ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
87				MECHANICAL ENGINEERING	M.I.E.T. Engineering College (Autonomous), Trichy - Pudukkottai Road, Gundur, Tiruchirappalli-620007.	3811
92				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
87				CIVIL ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
94	83.5	89.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
106.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
95				ELECTRONICS AND INSTRUMENTATION ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
85				INFORMATION TECHNOLOGY	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
97.5				MECHANICAL ENGINEERING	Mookambigai College of Engineering, Srinivasa Nagar, Kalamavur (PO), Keeranur, Pudukkottai-622502.	3812
91.5				CIVIL ENGINEERING	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
97				COMPUTER SCIENCE AND ENGINEERING	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
ELECTRONICS AND COMMUNICATION ENGINEERING	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
ELECTRICAL AND ELECTRONICS ENGINEERING	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
111				INFORMATION TECHNOLOGY	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
MECHANICAL ENGINEERING	Oxford Engineering College, Pirattiyur, Tiruchirappalli-620009.	3813
88.5				Artificial Intelligence and Data Science	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
109.5				CIVIL ENGINEERING	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
96				COMPUTER SCIENCE AND ENGINEERING	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
118.5				ELECTRONICS AND COMMUNICATION ENGINEERING	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
ELECTRICAL AND ELECTRONICS ENGINEERING	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
MECHANICAL ENGINEERING	P.R. Engineering College, Thanjavur-Trichy High ways, Vallam, Thanjavur-613403.	3814
ELECTRICAL AND ELECTRONICS ENGINEERING	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
108				MECHANICAL ENGINEERING	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
TEXTILE TECHNOLOGY	Pavendar Bharathidasan College of Engineering and Technology, Thanjai Natarajan Nagar, Opp. to Bharathidasan University, Pudukkottai Main Raod, Mathur, Kulathur, Pudukkottai-622515.	3815
102				CIVIL ENGINEERING	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
104.5	89			ELECTRICAL AND ELECTRONICS ENGINEERING	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
90.5				MECHANICAL ENGINEERING	Roever Engineering College, Elambalur (Post), Perambalur-621212.	3817
129.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
158.5				CIVIL ENGINEERING	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
109				ELECTRONICS AND COMMUNICATION ENGINEERING	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
112				ELECTRICAL AND ELECTRONICS ENGINEERING	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
MECHANICAL ENGINEERING	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
134				Mechatronics Engineering	Trichy Engineering College, somu Nagr,Konalai, Tiruchirappalli-621132.	3820
134.5				AGRICULTURAL ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
89.5				BIO MEDICAL ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
CIVIL ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
86.5				COMPUTER SCIENCE AND ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
113.5				ELECTRICAL AND ELECTRONICS ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
105				MECHANICAL ENGINEERING	A.R.J College of Engineering and Technology, Thirumakkottai Main Road, Edayarnatham Village, Sundarakkottai (PO), Mannargudi Taluk, Thiruvarur-614001.	3821
87.5				Artificial Intelligence and Data Science	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
89				BIO MEDICAL ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
CIVIL ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
87				COMPUTER SCIENCE AND ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
108.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
117				ELECTRICAL AND ELECTRONICS ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
86.5				INFORMATION TECHNOLOGY	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
102				MECHANICAL ENGINEERING	Dr.Navalar Nedunchezhiyan College of Engineering, Raja Nagar, Vaithiyanathapuram, Tholudur, Cuddalore-606303.	3822
96.5				AGRICULTURAL ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
97				BIO MEDICAL ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
89				ELECTRONICS AND COMMUNICATION ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
ELECTRICAL AND ELECTRONICS ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
81.5				INFORMATION TECHNOLOGY	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
100				MECHANICAL ENGINEERING	Indra Ganesan College of Engineering, Madurai Main Road, Manikandam, Tiruchirappalli-620012.	3831
102				AERONAUTICAL ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
CIVIL ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
89				ELECTRONICS AND COMMUNICATION ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
100				ELECTRICAL AND ELECTRONICS ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
95				MECHANICAL ENGINEERING	Parisutham Institute of Technology and Science (Autonomous), NH 67 Ring Road, Nanjikottai, Thanjavur-613006.	3833
Bachelor of Design	CARE College of Engineering (Autonomous), No.27, Thayanoor village, Kuttapatti, Tiruchirappalli-620009.	3841
114	87.5			CIVIL ENGINEERING	MRK Institute of Technology, Nattarmangalam Post, Kattumannarkoil, Cuddalore-608301.	3843
93.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
93.5	90			INFORMATION TECHNOLOGY	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
89				MECHANICAL ENGINEERING	Shivani Engineering College, Poolangulathupatti (Post), Srirangam (Taluk), Tiruchirappalli-620009.	3844
92.5	86	91.5		COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
83				ELECTRONICS AND COMMUNICATION ENGINEERING	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
84				ELECTRICAL AND ELECTRONICS ENGINEERING	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
80				MECHANICAL ENGINEERING	Imayam College of Engineering, Kannanur Post, Thuraiyur Taluk, Tiruchirappalli-621206.	3845
88	87	80.5		COMPUTER SCIENCE AND BUSSINESS SYSTEM	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
93.5				CIVIL ENGINEERING	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
98				ELECTRONICS AND COMMUNICATION ENGINEERING	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
114.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
86				MECHANICAL ENGINEERING	Mother Terasa College of Engineering and Technology, Mettusalai, Illuppur (Post & Taluk), Pudukkottai District-622102.	3846
120				Artificial Intelligence and Data Science	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
CIVIL ENGINEERING	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
95				COMPUTER SCIENCE AND ENGINEERING	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
101.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
ELECTRICAL AND ELECTRONICS ENGINEERING	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
96				INFORMATION TECHNOLOGY	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
MECHANICAL ENGINEERING	Vandayar Engineering College, Pulavarnatham (Post), Mariammankovil (via), Nagai Main Road, Thanjavur-613501.	3848
96	92.5	94.5		Artificial Intelligence and Data Science	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
CIVIL ENGINEERING	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
91.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
87				ELECTRICAL AND ELECTRONICS ENGINEERING	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
94.5				MECHANICAL ENGINEERING	Annai College of Engineering and Technology, Anakudi Road, Kovilacheri, Kumbakonam, Thanjavur District-612503.	3849
Artificial Intelligence and Data Science	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
COMPUTER SCIENCE AND ENGINEERING	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
ELECTRONICS AND COMMUNICATION ENGINEERING	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
ELECTRICAL AND ELECTRONICS ENGINEERING	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
96.5	89.5			INFORMATION TECHNOLOGY	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
MECHANICAL ENGINEERING	Vetri Vinayaha College of Engineering and Technology, Tholurpatti, Thottiam, Tiruchirappalli-621215.	3850
105.5				CIVIL ENGINEERING	Sri Bharathi Engineering College for Women, Aranthangi Road, Kaikurichi, Alangudi Taluk, Pudukkottai-622303.	3852
92.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Bharathi Engineering College for Women, Aranthangi Road, Kaikurichi, Alangudi Taluk, Pudukkottai-622303.	3852
108				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Bharathi Engineering College for Women, Aranthangi Road, Kaikurichi, Alangudi Taluk, Pudukkottai-622303.	3852
87.5				AGRICULTURAL ENGINEERING	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
CIVIL ENGINEERING	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
80				COMPUTER SCIENCE AND ENGINEERING	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
97				ELECTRICAL AND ELECTRONICS ENGINEERING	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
89				INFORMATION TECHNOLOGY	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
90.5				MECHANICAL ENGINEERING	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
93.5				Computer Science and Engineering (Cyber Security)	Mahath Amma Institute of Engineering and Technology, Ariyur, Mathiyanaloor-Post, Annavasal Road, Illupur Taluk, Pudukkottai-622101.	3854
87.5				Artificial Intelligence and Data Science	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
CIVIL ENGINEERING	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
111.5				COMPUTER SCIENCE AND ENGINEERING	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
ELECTRONICS AND COMMUNICATION ENGINEERING	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
123				ELECTRICAL AND ELECTRONICS ENGINEERING	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
87.5				INFORMATION TECHNOLOGY	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
MECHANICAL ENGINEERING	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
90.5				Computer Science and Engineering (Cyber Security)	As-Salam College of Engineering and Technology, Thirumangalakudi-Aduthurai, Thiruvidaimaruthur, Thanjavur-612102.	3855
86.5				AGRICULTURAL ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
CIVIL ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
111		96.5		ELECTRONICS AND COMMUNICATION ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
88				ELECTRICAL AND ELECTRONICS ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
91				MECHANICAL ENGINEERING	Meenakshi Ramaswamy Engineering College, M.R.Kalvi Nagar, Thathanur Post, Udayarpalayam Taluk, Ariyalur District-621804.	3857
87.5	83.5			COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	St.Anne's College of Engineering and Technology, Anguchettypalayam, Siruvathur Post, Panruti Taluk, Cuddalore District-607110.	3860
83.5				ELECTRONICS AND COMMUNICATION ENGINEERING	St.Anne's College of Engineering and Technology, Anguchettypalayam, Siruvathur Post, Panruti Taluk, Cuddalore District-607110.	3860
84				ELECTRICAL AND ELECTRONICS ENGINEERING	St.Anne's College of Engineering and Technology, Anguchettypalayam, Siruvathur Post, Panruti Taluk, Cuddalore District-607110.	3860
82				MECHANICAL ENGINEERING	St.Anne's College of Engineering and Technology, Anguchettypalayam, Siruvathur Post, Panruti Taluk, Cuddalore District-607110.	3860
95.5				CIVIL ENGINEERING	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
88.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
86	81.5			MECHANICAL ENGINEERING	Shanmuganathan Engineering College, Arasampatti, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3918
94.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
100				CIVIL ENGINEERING	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
118				ELECTRONICS AND COMMUNICATION ENGINEERING	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
84				ELECTRICAL AND ELECTRONICS ENGINEERING	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
MECHANICAL ENGINEERING	Sudharsan Engineering College, Sathiyamangalam, Kulathur Taluk, Pudukkottai District-622501.	3920
85				Artificial Intelligence and Data Science	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
96.5				AGRICULTURAL ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
CIVIL ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
99.5				COMPUTER SCIENCE AND ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
ELECTRONICS AND COMMUNICATION ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
ELECTRICAL AND ELECTRONICS ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
MECHANICAL ENGINEERING	MNSK College of Engineering, Dhakshinapuram Village, Vallathirakottai (Post), Alangudi Taluk, Pudukkottai-622305.	3923
125.5				CIVIL ENGINEERING	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
85				ELECTRONICS AND COMMUNICATION ENGINEERING	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
85.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
82				MECHANICAL ENGINEERING	Chendhuran College of Engineering and Technology, Madurai Main Road, Lena Vilakku, Pilivalam Post, Thirumayam Taluk, Pudukkottai District-622507.	3926
92.5				CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
89.5				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Nagercoil Nagercoil Industrial Estate Konam Kanyakumari District 629004	4023
95				MECHANICAL ENGINEERING	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
108				CIVIL ENGINEERING (TAMIL MEDIUM)	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
104.5				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University V.O.C. College of Engineering Thoothukudi Near V.O.C. College Millerpuram Thoothukudi District 628008	4024
82				Artificial Intelligence and Data Science	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
107				CIVIL ENGINEERING	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
93				ELECTRICAL AND ELECTRONICS ENGINEERING	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
82				MECHANICAL ENGINEERING	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
94.5				Computer Science and Engineering (Cyber Security)	Thamirabharani Engineering College, Ward - 1, Thatchanallur, Chattiram Puthukullam Village, Vepakullam - Chidhabra Nagar Road, Tirunelveli-627358.	4669
97.5				CIVIL ENGINEERING	Stella Mary's College of Engineering, Arunthenkanvilai, Azhikal, Kanyakumari-629202.	4672
96.5				Artificial Intelligence and Data Science	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
96.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
90.5				CIVIL ENGINEERING	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
86				ELECTRICAL AND ELECTRONICS ENGINEERING	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
89.5				MECHANICAL ENGINEERING	Universal College of Engineering and Technology, Anbagam Campus, Kadambankulam, Villakku, Radhapuram Road, Vallioor, Tirunelveli-627117.	4675
106.5	100.5			ELECTRICAL AND ELECTRONICS ENGINEERING	Renganayagi Varatharaj College of Engineering, Salvarpatti Village & Post, Thayilpatti Via, Sivakasi Taluk, Virudhunagar-626128.	4676
102				Artificial Intelligence and Data Science	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
CIVIL ENGINEERING	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
88				ELECTRONICS AND COMMUNICATION ENGINEERING	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
113				INFORMATION TECHNOLOGY	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
95.5				MECHANICAL ENGINEERING	Good Shepherd College of Engineering and Technology, Maruthamparai, Kaliyal Village, Kaliyal, Kanyakumari-629151.	4686
80				CIVIL ENGINEERING	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
80.5				MECHANICAL ENGINEERING	V V College of Engineering, V.V. Nagar, Arasur Village, Idaichivilai Post, Sathankulam Taluk, Tuticorin District, Tirunelveli-628656.	4864
82				AGRICULTURAL ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
115.5				CHEMICAL ENGINEERING	Sethu Institute of Technology (Autonomous), Pulloor, Kariapatti, Virudhunagar-626115.	4917
100.5				Artificial Intelligence and Data Science	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
AUTOMOBILE ENGINEERING	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
84				CHEMICAL ENGINEERING	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
125				COMPUTER SCIENCE AND ENGINEERING	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
85				FOOD TECHNOLOGY	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
129				INFORMATION TECHNOLOGY	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
MEDICAL ELECTRONICS	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
123.5				PETRO CHEMICAL TECHNOLOGY	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
93				PHARMACEUTICAL TECHNOLOGY	Sun College of Engineering and Technology, Udaya Nagar, Ammandivilai & Post, Kadiyapattanam, Kanyakumari-629204.	4925
AUTOMOBILE ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
CIVIL ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
ELECTRONICS AND COMMUNICATION ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
101				ELECTRICAL AND ELECTRONICS ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
95.5				MECHANICAL ENGINEERING	Maria College of Engineering and Technology, Attoor Puliyamoodu Junction, Thiruvattar P.O, Attoor, Kanyakumari-629177.	4927
92.5				CIVIL ENGINEERING	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
91.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Mar Ephraem College of Engineering and Technology, Malankara Hills, Elavuvillai, Kanyakumari-629171.	4928
86				Artificial Intelligence and Data Science	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
CIVIL ENGINEERING	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
89.5				COMPUTER SCIENCE AND ENGINEERING	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
104				ELECTRONICS AND COMMUNICATION ENGINEERING	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
ELECTRICAL AND ELECTRONICS ENGINEERING	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
MECHANICAL ENGINEERING	M.E.T. Engineering College, No.13/142A9/9,Mogals Garden, Chenbagaramanputhur, Thovalai Taluk, Kanyakumari district, Nagercoil-629304.	4929
93				CIVIL ENGINEERING	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
96				ELECTRICAL AND ELECTRONICS ENGINEERING	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
96.5				MECHANICAL ENGINEERING	Grace College of Engineering , Chandy Nagar, Mullakkadu, Thoothukudi -628005.	4931
181.5				Artificial Intelligence and Data Science	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
AERONAUTICAL ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
AGRICULTURAL ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
BIO MEDICAL ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
CIVIL ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
93				COMPUTER SCIENCE AND ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
ELECTRONICS AND COMMUNICATION ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
ELECTRICAL AND ELECTRONICS ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
109.5				INFORMATION TECHNOLOGY	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
MECHANICAL ENGINEERING	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
ROBOTICS AND AUTOMATION	Immanuel Arasar JJ College of Engineering, Edavilagam, Nattalam, Marthandam, Kanyakumari-629195.	4932
105.5	99	103.5		ELECTRICAL AND ELECTRONICS ENGINEERING	St. Mother Theresa Engineering College, Vagaikulam, Mudivaithanendal Post, Tuticorin District-628102.	4933
84.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Holy Cross Engineering College, 7/131, Vagaikulam Srivaikuntam Express Road, Sri Mulakarai, Thannoothu Village, Srivaikuntam Taluk, Thoothukudi-628851.	4934
CIVIL ENGINEERING	A.R College of Engineering and Technology, Kadayam - Alangulam Road, Near Railway Station, Kadayam, Therkkumadathur, Tirunelveli-627423.	4937
COMPUTER SCIENCE AND ENGINEERING	A.R College of Engineering and Technology, Kadayam - Alangulam Road, Near Railway Station, Kadayam, Therkkumadathur, Tirunelveli-627423.	4937
ELECTRONICS AND COMMUNICATION ENGINEERING	A.R College of Engineering and Technology, Kadayam - Alangulam Road, Near Railway Station, Kadayam, Therkkumadathur, Tirunelveli-627423.	4937
ELECTRICAL AND ELECTRONICS ENGINEERING	A.R College of Engineering and Technology, Kadayam - Alangulam Road, Near Railway Station, Kadayam, Therkkumadathur, Tirunelveli-627423.	4937
MECHANICAL ENGINEERING	A.R College of Engineering and Technology, Kadayam - Alangulam Road, Near Railway Station, Kadayam, Therkkumadathur, Tirunelveli-627423.	4937
96				Artificial Intelligence and Data Science	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
103.5				AGRICULTURAL ENGINEERING	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
CIVIL ENGINEERING	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
ELECTRICAL AND ELECTRONICS ENGINEERING	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
MECHANICAL ENGINEERING	Sivaji College of Engineering and Technology, Manivilai Post, Kanyakumari -629171.	4938
82				Artificial Intelligence and Data Science	Unnamalai Institute of Technology, Suba Nagar, Ayyaneri Post, Kovilpatti, Thoothukudi District-628502.	4941
88.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Unnamalai Institute of Technology, Suba Nagar, Ayyaneri Post, Kovilpatti, Thoothukudi District-628502.	4941
82				ELECTRICAL AND ELECTRONICS ENGINEERING	Unnamalai Institute of Technology, Suba Nagar, Ayyaneri Post, Kovilpatti, Thoothukudi District-628502.	4941
83.5				Computer Science and Engineering (Cyber Security)	Unnamalai Institute of Technology, Suba Nagar, Ayyaneri Post, Kovilpatti, Thoothukudi District-628502.	4941
126				AERONAUTICAL ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
CIVIL ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
93				ELECTRONICS AND COMMUNICATION ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
127.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
91				MECHANICAL ENGINEERING	Satyam College of Engineering and Technology, Satyam Nagar, Kannappannalur, Aralvoimozhi, Kanyakumari District-629301.	4943
95				ELECTRONICS AND COMMUNICATION ENGINEERING	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
90.5				ELECTRICAL AND ELECTRONICS ENGINEERING	DMI Engineering College, Kumarapuram Road, Aralvaimozhi, Kanyakumari District-629301.	4946
86				Artificial Intelligence and Data Science	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
89.5				CIVIL ENGINEERING	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
98.5	89.5	86.5		COMPUTER SCIENCE AND ENGINEERING	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
85				ELECTRONICS AND COMMUNICATION ENGINEERING	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
92				ELECTRICAL AND ELECTRONICS ENGINEERING	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
82				INDUSTRIAL ENGINEERING AND MANAGEMENT	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
85				INFORMATION TECHNOLOGY	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
85				MECHANICAL ENGINEERING	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
136.5				Mechatronics Engineering	PSN Institute of Technology and Science, Melathediyoor, Palayamkottai Taluk, Tirunelveli-627152.	4949
108				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
94.5				CIVIL ENGINEERING	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
81.5				COMPUTER SCIENCE AND ENGINEERING	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
132				ELECTRONICS AND COMMUNICATION ENGINEERING	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
85.5				ELECTRICAL AND ELECTRONICS ENGINEERING	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
85.5				INFORMATION TECHNOLOGY	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
90.5				MECHANICAL ENGINEERING	C.S.I. Institute of Technology, Thovalai & PO, Kanyakumari District, Nagercoil-629302.	4952
CIVIL ENGINEERING	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
94.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
86.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
81.5				INFORMATION TECHNOLOGY	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
83				MECHANICAL ENGINEERING	Cape Institute of Technology, Rajakrishnapuram Post, Radhapuram Taluk, Levengipuram, Tirunelvei-627114.	4953
92				CIVIL ENGINEERING	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
101				MECHANICAL ENGINEERING	Dr Sivanthi aditanar College of Engineering, Tirunelveli Road, Tiruchendur, Thoothukudi-628215.	4954
CIVIL ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
113.5				COMPUTER SCIENCE AND ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
ELECTRONICS AND COMMUNICATION ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
ELECTRICAL AND ELECTRONICS ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
111				INSTRUMENTATION AND CONTROL ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
MECHANICAL ENGINEERING	Jayamatha Engineering College, Thirurajapuram Muppandal, Aralvaimozhi, Kanyakumari-629301.	4956
89.5		83		MECHANICAL ENGINEERING	Jayaraj Annapackiam CSI College of Engineering, Margoschis Nagar, Nazareth, Thoothukudi District-628617.	4957
128				Artificial Intelligence and Data Science	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
111.5				CIVIL ENGINEERING	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
80				COMPUTER SCIENCE AND ENGINEERING	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
92				ELECTRONICS AND COMMUNICATION ENGINEERING	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
85.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
88				MECHANICAL ENGINEERING	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
86				Computer Science and Engineering (Cyber Security)	Nellai College of Engineering , Maruthakulam P.O, Nanguneri Taluk, Tirunelveli-627151.	4961
88				AERONAUTICAL ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
82				BIO MEDICAL ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
CIVIL ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
88.5				ELECTRONICS AND COMMUNICATION ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
86.5				ELECTRICAL AND ELECTRONICS ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
84.5				MECHANICAL ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
MARINE ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
82.5				MECHANICAL AND AUTOMATION ENGINEERING	PSN College of Engineering and Technology (Autonomous) Melathediyoor Tirunelveli-627 152	4964
94				CIVIL ENGINEERING	PET Engineering College, Thiruchendur Road, Vallioor, Tirunelveli -627117.	4966
89				Artificial Intelligence and Data Science	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
89.5				CIVIL ENGINEERING	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
115				ELECTRONICS AND COMMUNICATION ENGINEERING	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
95				ELECTRICAL AND ELECTRONICS ENGINEERING	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
106.5				INFORMATION TECHNOLOGY	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
95.5				MECHANICAL ENGINEERING	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
95	85.5			Computer Science and Engineering (Cyber Security)	S. Veerasamy Chettiar College of Engineering and Technology, S.V.Nagar, Puliangudi (Post), Sivagiri (Taluk), Tirunelveli District-627855.	4967
CIVIL ENGINEERING	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
88.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
94				ELECTRICAL AND ELECTRONICS ENGINEERING	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
MECHANICAL ENGINEERING	Sardar Raja College of Engineering, Raja Nagar, Alangulam, Tirunelveli Distict-627808.	4968
80.5				CIVIL ENGINEERING	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
87.5				MECHANICAL ENGINEERING	SCAD College of Engineering and Technology, Scad Nagar, Cheranmahadevi, Tirunelveli-627414.	4969
111.5				CIVIL ENGINEERING	Sree Sowdambika College of Engineering, Chettikurichi, Aruppukottai, Virudhunagar-626134.	4970
97.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sree Sowdambika College of Engineering, Chettikurichi, Aruppukottai, Virudhunagar-626134.	4970
83.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sree Sowdambika College of Engineering, Chettikurichi, Aruppukottai, Virudhunagar-626134.	4970
103.5				MECHANICAL ENGINEERING	Sree Sowdambika College of Engineering, Chettikurichi, Aruppukottai, Virudhunagar-626134.	4970
108				CIVIL ENGINEERING	Dr G.U. Pope College of Engineering, Pope Nagar, Sawyerpuram, Thoothukudi-628251.	4975
90				ELECTRICAL AND ELECTRONICS ENGINEERING	Dr G.U. Pope College of Engineering, Pope Nagar, Sawyerpuram, Thoothukudi-628251.	4975
82				MECHANICAL ENGINEERING	Dr G.U. Pope College of Engineering, Pope Nagar, Sawyerpuram, Thoothukudi-628251.	4975
94				AERONAUTICAL ENGINEERING	Infant Jesus College of Engineering, Kamarajar Nagar, Tirunelveli-Thoothukudi Highway (NH-7A), Keelavallanadu Village, Ellanayakkan Patti Post, Srivaikundam Taluk, Thoothukudi District-628851.	4976
85				AGRICULTURAL ENGINEERING	Infant Jesus College of Engineering, Kamarajar Nagar, Tirunelveli-Thoothukudi Highway (NH-7A), Keelavallanadu Village, Ellanayakkan Patti Post, Srivaikundam Taluk, Thoothukudi District-628851.	4976
113				ELECTRONICS AND COMMUNICATION ENGINEERING	Infant Jesus College of Engineering, Kamarajar Nagar, Tirunelveli-Thoothukudi Highway (NH-7A), Keelavallanadu Village, Ellanayakkan Patti Post, Srivaikundam Taluk, Thoothukudi District-628851.	4976
102.5				MECHANICAL ENGINEERING	Infant Jesus College of Engineering, Kamarajar Nagar, Tirunelveli-Thoothukudi Highway (NH-7A), Keelavallanadu Village, Ellanayakkan Patti Post, Srivaikundam Taluk, Thoothukudi District-628851.	4976
CIVIL ENGINEERING	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
85.5				COMPUTER SCIENCE AND ENGINEERING	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
81				ELECTRONICS AND COMMUNICATION ENGINEERING	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
104				ELECTRICAL AND ELECTRONICS ENGINEERING	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
112.5				MECHANICAL ENGINEERING	Narayanaguru College of Engineering, Chittadavu, Manjalumoodu, Vilavancode Taluk, Kuzhithurai, Kanyakumari District-629151.	4977
97				AERONAUTICAL ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
99				AGRICULTURAL ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
81.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
94.5				BIO TECHNOLOGY	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
117				CIVIL ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
83				COMPUTER SCIENCE AND ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
92.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
95.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
82				MECHANICAL ENGINEERING	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
97.5				ROBOTICS AND AUTOMATION	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
93.5				Computer Science and Engineering (Cyber Security)	Udaya School of Engineering, Udaya Nagar, Vellamadi Junction,Ammandivilai Post, Kanyakumarai District, Nagercoil-629204.	4978
101.5				Artificial Intelligence and Data Science	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
CIVIL ENGINEERING	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
103				COMPUTER SCIENCE AND ENGINEERING	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
152				ELECTRONICS AND COMMUNICATION ENGINEERING	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
ELECTRICAL AND ELECTRONICS ENGINEERING	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
101.5				INFORMATION TECHNOLOGY	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
Computer Science and Engineering (Cyber Security)	Arul Tharum VPMM College of Engineering and Technology, V.P.M. Nagar, Krishnankovil, Srivilliputur, Virudhunagar-626190.	4979
96.5				CIVIL ENGINEERING	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
91.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
102.5				MECHANICAL ENGINEERING	Einstein College of Engineering, Sir.C.V.Raman Nagar, Seethaparpanallur, Tirunelveli-627012.	4980
96				CIVIL ENGINEERING	Ponjesly College of Engineering, Near Parvathipuram, Alamparai, Veturnimadam Post, Nagercoil-629003.	4981
84.5				Artificial Intelligence and Data Science	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
107				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
CIVIL ENGINEERING	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
92.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
143				ELECTRICAL AND ELECTRONICS ENGINEERING	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
85.5				MECHANICAL ENGINEERING	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
85				Computer Science and Engineering (Cyber Security)	Vins Christian College of Engineering, Vins Nagar, Chunkankadai, Nagercoil, Kanyakumari-629807.	4982
AERONAUTICAL ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
AGRICULTURAL ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
CIVIL ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
91.5				COMPUTER SCIENCE AND ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
ELECTRONICS AND COMMUNICATION ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
ELECTRICAL AND ELECTRONICS ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
93				MECHANICAL ENGINEERING	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
137.5				ROBOTICS AND AUTOMATION	Lord Jegannath College of Engineering and Technology, PSN Nagar, Ramanathichanputhur, Marungoor, Kanyakumari District, Nagercoil-629402.	4983
97.5				Artificial Intelligence and Data Science	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
CIVIL ENGINEERING	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
89.5				COMPUTER SCIENCE AND ENGINEERING	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
97.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
ELECTRICAL AND ELECTRONICS ENGINEERING	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
91.5				INFORMATION TECHNOLOGY	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
83.5				MECHANICAL ENGINEERING	Marthandam College of Engineering and Technology, P.M.Village Road,Kuttakuzhi, Veeyannoor Post, Marthandam, Kanyakumari District-629177.	4984
127				Artificial Intelligence and Data Science	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
129.5				COMPUTER SCIENCE AND ENGINEERING	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
ELECTRONICS AND COMMUNICATION ENGINEERING	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
ELECTRICAL AND ELECTRONICS ENGINEERING	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
INFORMATION TECHNOLOGY	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
117.5				MECHANICAL ENGINEERING	Noorul Islam College of Engineering and Technology, Punkarai, Thiruvithancode (PO), Kanyakumari-629174.	4986
102				Artificial Intelligence and Data Science	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
AGRICULTURAL ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
AUTOMOBILE ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
118.5				BIO MEDICAL ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
CIVIL ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
85				ELECTRONICS AND COMMUNICATION ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
99.5				INFORMATION TECHNOLOGY	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
MECHANICAL ENGINEERING	PSN Engineering College, Melathediyoor, Palayamkottai, Tirunelveli-627152.	4989
109				CIVIL ENGINEERING	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
97.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
116				ELECTRICAL AND ELECTRONICS ENGINEERING	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
81				INFORMATION TECHNOLOGY	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
86				MECHANICAL ENGINEERING	Bethlahem Institute of Engineering, Nadutheri, Karungal, Kanyakumari-629157.	4992
90				AGRICULTURAL ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
80				ELECTRICAL AND ELECTRONICS ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
85.5				MECHANICAL ENGINEERING	Loyola Institute of Technology and Science, P.Bo. No.2, Thovalai - Rajavoor Road, Loyola Nagar, Theroor Village, Thovalai, Kanyakumari District-629302.	4993
80.5				ELECTRICAL AND ELECTRONICS ENGINEERING	P.S.R.R College of Engineering, Appayanaickenpatti, Sevalpatti, Sivakasi, Virudhunagar -626140.	4995
81.5				COMPUTER SCIENCE AND BUSSINESS SYSTEM	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
103.5				CIVIL ENGINEERING	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
87.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
105.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
104				MECHANICAL ENGINEERING	Sri Vidya College of Engineering and Technology, Sivakasi Main Road, P.Kumaralingapuram, Virudhunagar-626005.	4996
CIVIL ENGINEERING	Mahakavi Bharathiyar College of Engineering and Technology, Kovil Nagar, Vasudevanallur, Sivagiri Taluk, Tirunelveli District -627758.	4998
87.5				COMPUTER SCIENCE AND ENGINEERING	Mahakavi Bharathiyar College of Engineering and Technology, Kovil Nagar, Vasudevanallur, Sivagiri Taluk, Tirunelveli District -627758.	4998
ELECTRONICS AND COMMUNICATION ENGINEERING	Mahakavi Bharathiyar College of Engineering and Technology, Kovil Nagar, Vasudevanallur, Sivagiri Taluk, Tirunelveli District -627758.	4998
ELECTRICAL AND ELECTRONICS ENGINEERING	Mahakavi Bharathiyar College of Engineering and Technology, Kovil Nagar, Vasudevanallur, Sivagiri Taluk, Tirunelveli District -627758.	4998
MECHANICAL ENGINEERING	Mahakavi Bharathiyar College of Engineering and Technology, Kovil Nagar, Vasudevanallur, Sivagiri Taluk, Tirunelveli District -627758.	4998
92.5				BIO MEDICAL ENGINEERING	Annai Vailankanni College of Engineering, AVK Nagar, Pothaiyadisalai Pottalkulam, Azhagappapuram PO, Kanyakumari District, Nagercoil-629401.	4999
84.5				MECHANICAL ENGINEERING	Annai Vailankanni College of Engineering, AVK Nagar, Pothaiyadisalai Pottalkulam, Azhagappapuram PO, Kanyakumari District, Nagercoil-629401.	4999
85				CIVIL ENGINEERING	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
87.5				CIVIL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Ramanathapuram Pullangudi Ramanathapuram District 623513	5017
96				MECHANICAL ENGINEERING (TAMIL MEDIUM)	University College of Engineering Dindigul Mangarai Pirivu Reddiyarchathiram Dindigul District 624622	5022
151.5				AGRICULTURAL ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
CIVIL ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
82.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
84.5				MECHANICAL ENGINEERING	Sri Raajaraajan College of Engineering and Technology, No.146/4B1, Amaravathi Village, Amaravathypudhur(Post), Karaikudi Taluk, Sivagangai District-630301.	5502
93.5		80		CIVIL ENGINEERING	SSM Institute of Engineering and Technology, Kuttathupatti Village, Begambur Post, Dindigul Taluk & District-624002.	5530
103.5				CIVIL ENGINEERING	Vaigai College of Engineering, Therkutheru, Melur Taluk, Madurai-625122.	5532
88.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Vaigai College of Engineering, Therkutheru, Melur Taluk, Madurai-625122.	5532
97.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Vaigai College of Engineering, Therkutheru, Melur Taluk, Madurai-625122.	5532
100				MECHANICAL ENGINEERING	Vaigai College of Engineering, Therkutheru, Melur Taluk, Madurai-625122.	5532
124				CIVIL ENGINEERING	Karaikudi Institute of Technology & Karaikudi Institute of Management, Keeranipatti Village, Thalakkavur Panchayat, Karaikudi, Sivaganga-630307.	5533
88.5		82.5		COMPUTER SCIENCE AND ENGINEERING	Karaikudi Institute of Technology & Karaikudi Institute of Management, Keeranipatti Village, Thalakkavur Panchayat, Karaikudi, Sivaganga-630307.	5533
151				ELECTRONICS AND COMMUNICATION ENGINEERING	Karaikudi Institute of Technology & Karaikudi Institute of Management, Keeranipatti Village, Thalakkavur Panchayat, Karaikudi, Sivaganga-630307.	5533
153.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Karaikudi Institute of Technology & Karaikudi Institute of Management, Keeranipatti Village, Thalakkavur Panchayat, Karaikudi, Sivaganga-630307.	5533
96				MECHANICAL ENGINEERING	Karaikudi Institute of Technology & Karaikudi Institute of Management, Keeranipatti Village, Thalakkavur Panchayat, Karaikudi, Sivaganga-630307.	5533
Artificial Intelligence and Data Science	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
BIO MEDICAL ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
CIVIL ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
86.5				COMPUTER SCIENCE AND ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
ELECTRONICS AND COMMUNICATION ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
ELECTRICAL AND ELECTRONICS ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
MECHANICAL ENGINEERING	Jainee College of Engineering and Technology, Dindigul-Theni Main Road, (NHB Extn.), Aathupattiprivu, Veerakkal B.P.O.N. Panjampatti Post, Dindigul-624303.	5537
113.5				AGRICULTURAL ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
96.5				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
93				CIVIL ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
114.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
84.5				MECHANICAL ENGINEERING	Christian College of Engineering and Technology, Near Check Post, Oddanchatram, Dindigul-624619.	5703
116.5				CIVIL ENGINEERING	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
105.5				MECHANICAL ENGINEERING	SRM Madurai College for Engineering and Technology, Pottapalayam Village, Manamadurai Taluk, Sivagangai District-630611.	5842
133.5				CIVIL ENGINEERING	Veerammal Engineering College, PVP Nagar, K.Singrakottai, Dindigul-624708.	5851
109.5				COMPUTER SCIENCE AND ENGINEERING	Veerammal Engineering College, PVP Nagar, K.Singrakottai, Dindigul-624708.	5851
103				ELECTRONICS AND COMMUNICATION ENGINEERING	Veerammal Engineering College, PVP Nagar, K.Singrakottai, Dindigul-624708.	5851
93				ELECTRICAL AND ELECTRONICS ENGINEERING	Veerammal Engineering College, PVP Nagar, K.Singrakottai, Dindigul-624708.	5851
119				AERONAUTICAL ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
94.5				AGRICULTURAL ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
90.5				AUTOMOBILE ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
85				COMPUTER SCIENCE AND BUSSINESS SYSTEM	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
CIVIL ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
100				MECHANICAL ENGINEERING	R V S Educational Trust's Group of Institutions, RVS Nagar, N.Paraipatti Post, Dindigul-624005.	5862
81				CIVIL ENGINEERING	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
94.5				ELECTRICAL AND ELECTRONICS ENGINEERING	Nadar Saraswathi College of Engineering and Technology, Vadapudupatti, Annanji Post, Theni -625531.	5865
163.5				AGRICULTURAL ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
CIVIL ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
112	87.5	102		ELECTRICAL AND ELECTRONICS ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
91.5				MECHANICAL ENGINEERING	Bharath Niketan Engineering College, Shri Gowri Nagar, Thimmarasanaickanoor, Aundipatti, Theni District-625536.	5902
108.5				AERONAUTICAL ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
92.5				CHEMICAL ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
160.5				MARINE ENGINEERING	Mohamed Sathak Engineering College, Sathak Nagar, East Coast Road, Pudhu Mayakulam, Kilakarai, Ramanathapuram District-623806.	5907
99.5				Artificial Intelligence and Data Science	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
BIO MEDICAL ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
COMPUTER SCIENCE AND BUSSINESS SYSTEM	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
110				CIVIL ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
96				ELECTRONICS AND COMMUNICATION ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
ELECTRICAL AND ELECTRONICS ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
MECHANICAL ENGINEERING	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
107				Computer Science and Engineering (Cyber Security)	P.T.R. College of Engineering and Technology, Thanapandiyan Nagar, Madurai - Tirumangalam Road, Madurai-625008.	5911
84.5				CIVIL ENGINEERING	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
100				ELECTRICAL AND ELECTRONICS ENGINEERING	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
92.5				MECHANICAL ENGINEERING	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
108				Computer Science and Engineering (Cyber Security)	Pandian Saraswathi Yadav Engineering College, Arasanoor Village, Thirumansolai Post, Sivaganagi District-630561.	5912
109				CIVIL ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
98.5				CHEMICAL ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
COMPUTER AND COMMUNICATION ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
81.5				ELECTRICAL AND ELECTRONICS ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
89.5				FASHION TECHNOLOGY	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
83				MECHANICAL ENGINEERING	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
97.5				PETRO CHEMICAL TECHNOLOGY	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
TEXTILE TECHNOLOGY	R.V.S. College of Engineering, RVS Nagar, Karur Road, N.Paraipatti Post, Dindigul-624005.	5913
90.5				MECHANICAL ENGINEERING	Solamalai College of Engineering , S.V Raja Nagar, Veerapanjan, Madurai-625020.	5914
81				CIVIL ENGINEERING	SACS M.A.V.M.M. Engineering College, 446, Melur - Alagarkoil Road, Kidaripatti (PO), Alagarkoil Via, Melur Taluk, Madurai-625301.	5915
86				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
110				BIO MEDICAL ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
97				BIO TECHNOLOGY	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
85				CHEMICAL ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
88.5				COMPUTER SCIENCE AND ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
89.5				ELECTRONICS AND COMMUNICATION ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
85.5				ELECTRICAL AND ELECTRONICS ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
90				MECHANICAL ENGINEERING	St. Michael College of Engineering and Technology, St. Santhiagaper Nagar, Kalayarkoil, Sivaganga District-630551.	5919
88.5				CIVIL ENGINEERING	Syed Ammal Engineering College (Autonomous), Dr. E.M.Abdullah Campus, Lanthai, Achunthanvayal Post, Ramanathapuram-623502.	5921
87				Artificial Intelligence and Data Science	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
81				CIVIL ENGINEERING	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
83.5				COMPUTER SCIENCE AND ENGINEERING	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
126				ELECTRONICS AND COMMUNICATION ENGINEERING	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
142				ELECTRICAL AND ELECTRONICS ENGINEERING	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
INFORMATION TECHNOLOGY	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
129.5				MECHANICAL ENGINEERING	Ganapathy Chettiar College of Engineering and Technology, Melakavanur (PO), Paramakudi, Ramanathapuram District-623706.	5924
109.5	94			Artificial Intelligence and Data Science	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
102.5				BIO MEDICAL ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
86				CIVIL ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
83				ELECTRONICS AND COMMUNICATION ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
98.5				ELECTRICAL AND ELECTRONICS ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
93				MECHANICAL ENGINEERING	SBM College of Engineering and Technology, SBM Nagar, Thamaraipadi(PO), Trichy Road, Dindigul-624005.	5930
102				COMPUTER SCIENCE AND ENGINEERING (AI AND MACHINE LEARNING)	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
93.5				AUTOMOBILE ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
80				CIVIL ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
93				ELECTRICAL AND ELECTRONICS ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
94.5				MECHANICAL ENGINEERING	Fatima Michael College of Engineering and Technology, Senkottai Village, Kalimangalam Panchayat,Sivaganga Main Road, Madurai-625020.	5935
91.5				CIVIL ENGINEERING	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
94				ELECTRONICS AND COMMUNICATION ENGINEERING	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
ELECTRICAL AND ELECTRONICS ENGINEERING	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
90				MECHANICAL ENGINEERING	Ultra College of Engineering and Technology , 69/1, Ultra Nagar, Kodikulam I Bit, Madurai - Chennai Highway, Madurai-625104.	5942
90.5				CIVIL ENGINEERING	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
84				ELECTRICAL AND ELECTRONICS ENGINEERING	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
95.5				MECHANICAL ENGINEERING	Theni Kammavar Sangam College of Technology, Theni Main road, Koduvilarpatti (PO), Veerapandi(Via), Theni District-625534.	5988
CIVIL ENGINEERING	Latha Mathavan Engineering College, Latha Mathavan Nagar, Kidaripatti, Melur Taluk, Madurai-625301.	5990
85.5				ELECTRONICS AND COMMUNICATION ENGINEERING	Latha Mathavan Engineering College, Latha Mathavan Nagar, Kidaripatti, Melur Taluk, Madurai-625301.	5990
102				ELECTRICAL AND ELECTRONICS ENGINEERING	Latha Mathavan Engineering College, Latha Mathavan Nagar, Kidaripatti, Melur Taluk, Madurai-625301.	5990
98.5				MECHANICAL ENGINEERING	Latha Mathavan Engineering College, Latha Mathavan Nagar, Kidaripatti, Melur Taluk, Madurai-625301.	5990
`;
