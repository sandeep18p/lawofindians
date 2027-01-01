// VACANCY LIST: nayi vacancy jodni ho to ek block copy karke badal do.
// last  = aakhri din "YYYY-MM-DD". Ye din nikalte hi card apne aap hat jaata hai.
// time  = aakhri din ka samay (24 ghante wala), pata na ho to mat likho.
// start = form khulne ka din. start aur last dono ho to khulte hi card "Abhi open" me chala jaata hai.
// approx: true = last date notice se gin kar nikali hai, notice me seedhi nahi likhi.
const CHECKED = "1 January 2027";

const JOBS = [
  { title: "UP Civil Judge (Junior Division)", org: "UPPSC", place: "Uttar Pradesh", posts: 365, start: "2026-11-20", last: "2027-01-02",
    who: "LLB + 1 saal practice, age 22 se 35, Hindi aani chahiye", fee: "₹125, SC/ST ₹65, PwD ₹25",
    notice: "https://uppsc.up.nic.in/", apply: "https://uppsc.up.nic.in/CandidatePages/Notifications.aspx" },
  { title: "Legal Advisor, GM aur DGM (Law)", org: "Bangalore Metro (BMRCL)", place: "Bengaluru", posts: 3, last: "2027-01-05",
    who: "LLB + post ke hisaab se 10 se 20 saal ka anubhav, Kannada zaroori", fee: "",
    notice: "https://www.bmrc.co.in:8282/Kannada/uploads/career/kannada//fileuploads/BMRCL_HR_0008_PRJ_2026.pdf", apply: "https://www.bmrc.co.in/",
    how: "Online form, phir print copy 8 January tak pahunchni chahiye" },
  { title: "Legal Advisor", org: "IIIT Sonepat", place: "Haryana", posts: 1, last: "2027-01-05", time: "17:00",
    who: "LLB + 10 saal ka legal anubhav", fee: "", notice: "https://iiitsonepat.ac.in/uploads/56a48081fcc71886cd9c904ef0099d0b.pdf", how: "CV email se, ₹30,000 mahina" },
  { title: "Consultant (Legal)", org: "RML Hospital", place: "Delhi", posts: 2, last: "2027-01-07", time: "16:00", approx: true,
    who: "LLB + 3 saal ka anubhav, age 35 tak", fee: "", notice: "https://rmlh.mohfw.gov.in/WriteReadData/LINKS/consultant5ffd4dc9-9b57-41ec-9289-d99b2f97f8a3.pdf", how: "Form hospital me jama hoga, ₹60,000 mahina" },
  { title: "Special Judicial Magistrate (II Class)", org: "District Court, East Godavari", place: "Andhra Pradesh", posts: 2, last: "2027-01-07", time: "17:00",
    who: "Retired judicial officer/court staff, ya 5 saal practice wale jo ab Bar Council roll par nahi. Age 45 se 65", fee: "",
    notice: "https://cdnbbsr.s3waas.gov.in/s3ec01a0ba2648acd23dc7a5829968ce53/uploads/2026/12/2026122587.pdf", how: "Offline form, do copy me" },
  { title: "Legal Officer (contract)", org: "Zilla Parishad Amravati", place: "Maharashtra", posts: 1, last: "2027-01-10", time: "17:00",
    who: "LLB + Sanad + 5 saal practice, Marathi, Hindi aur English", fee: "", notice: "https://cdnbbsr.s3waas.gov.in/s328b60a16b55fd531047c0c958ce14b95/uploads/2026/12/202612311548558476.pdf", how: "Form post se ya khud jaakar, ₹45,000 mahina" },
  { title: "Legal Advisor aur Legal Officer", org: "Maharashtra CID", place: "Pune", posts: 3, last: "2027-01-10", time: "18:00",
    who: "LLB + Sanad. Officer ke liye 5 saal, Advisor ke liye 10 saal practice. Marathi zaroori", fee: "", notice: "https://mahacid.gov.in/public//uploads/file/recruitment/_-_.pdf", how: "Offline form, ₹28,000 ya ₹40,000 mahina" },
  { title: "Legal Officer", org: "IIM Sambalpur", place: "Odisha", posts: 1, start: "2026-12-18", last: "2027-01-11", time: "17:30",
    who: "LLB first class + 10 saal ka anubhav, age 50 tak", fee: "UR ₹2,000, OBC ₹1,000, SC/ST/EWS free",
    notice: "https://iimsambalpur.ac.in/uploads/documents/20261218105948_263c6e95a19d9003.pdf", apply: "https://ntrecruit.iimsambalpur.ac.in/" },
  { title: "Law Officer", org: "Khasi Hills Council (KHADC)", place: "Shillong", posts: 1, last: "2027-01-11", time: "17:00",
    who: "Sirf Meghalaya ke ST, Khasi bhasha. LLB + AIBE + 7 saal practice, age 25 se 37", fee: "₹500",
    notice: "https://khadc.nic.in/acts_rules_regulations_bills/Notification_update/Law_Officer.pdf", apply: "https://khadc.nic.in/acts_rules_regulations_bills/Notification_update/Corigendum_Post%20Law_Officer.pdf", applyText: "Nayi last date", how: "Offline form. Last date 15 December se badhkar 11 January hui hai" },
  { title: "Lawyer, Criminal Justice Clinic", org: "NLSIU", place: "Bengaluru", posts: 1, last: "2027-01-12", time: "17:00",
    who: "LLB + AIBE + 2 se 4 saal trial court, Kannada zaroori", fee: "", notice: "https://www.nls.ac.in/news-events/call-for-applications-lawyer-criminal-justice-clinic/", apply: "https://forms.gle/GnxuxX7Dd6dEwFUp7" },
  { title: "Legal cum Probation Officer", org: "Child Protection Unit, Karur", place: "Tamil Nadu", posts: 1, last: "2027-01-13", time: "17:00",
    who: "LLB + 2 saal sarkari/NGO anubhav, age 42 tak", fee: "", notice: "https://cdn.s3waas.gov.in/s3bbf94b34eb32268ada57a3be5062fe7d/uploads/2026/12/17982602401792.pdf", how: "Offline form, ₹27,804 mahina" },
  { title: "District Judge (Entry Level)", org: "Calcutta High Court", place: "West Bengal", posts: 11, last: "2027-01-14", time: "16:30",
    who: "7 saal practice, age 35 se 45", fee: "₹3,000, SC/ST ₹1,500", notice: "https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/18711", how: "Offline form, post ya courier se" },
  { title: "Legal Fellow", org: "NALSAR", place: "Pune", posts: 1, last: "2027-01-15", time: "23:00",
    who: "Advocate, 3 se 7 saal criminal trial, Marathi zaroori", fee: "", notice: "https://nalsar.ac.in/wp-content/uploads/2026/12/FTP-Call-for-applications-for-Legal-Fellow-Pune-1.pdf", apply: "https://forms.gle/XvbYrp3PPFSbFCBB7" },
  { title: "Legal Consultant", org: "Enforcement Directorate (ED)", place: "All India", posts: 124, last: "2027-01-20", approx: true,
    who: "LLB + 3 saal practice (criminal aur fiscal law), age 35 tak", fee: "", notice: "https://enforcementdirectorate.gov.in/media/vacancy-documents/da8b065c-15af-4e79-9b7e-2ea33787cdbd_Notice%20for%20hiring%20the%20additional%20124%20LCs.pdf", how: "Email + Google Form (link notice me), ₹80,000 mahina" },
  { title: "Consultant (Legal)", org: "NCAHP", place: "Delhi", posts: 1, last: "2027-01-20",
    who: "LLB 60% + AIBE + 2 saal ka anubhav", fee: "", notice: "https://ncahp.abdm.gov.in/vacancy/ConsLegal21Dec2026.pdf", how: "Form email se, ₹60,000 se ₹90,000 mahina" },
  { title: "Senior Manager (Legal)", org: "JNPA Port", place: "Navi Mumbai", posts: 1, last: "2027-01-20",
    who: "LLB + 10 saal corporate legal anubhav, age 45 tak", fee: "", notice: "https://www.jnport.gov.in/uploads/content_manager/Sr_Manager_Legal-Advt_29122026.pdf", how: "Offline form, post ya courier se" },

  { title: "Punjab ADJ (Superior Judicial Service)", org: "Punjab & Haryana High Court", place: "Punjab", posts: 32, start: "2027-01-05", last: "2027-01-31",
    who: "7 saal practice, age 35 se 45, matric me Punjabi", fee: "₹1,000, Punjab ke reserved ₹500",
    notice: "https://highcourtchd.gov.in/sub_pages/left_menu/recruitments/judicialofficers/openings/advts_psjs_28122026_0242e.pdf", apply: "https://highcourtchd.gov.in/" },
  { title: "Haryana ADJ (Superior Judicial Service)", org: "Punjab & Haryana High Court", place: "Haryana", posts: 32, start: "2027-01-05", last: "2027-01-31",
    who: "7 saal practice, age 35 se 45, matric me Hindi", fee: "₹1,000, sabhi women aur Haryana ke reserved ₹500",
    notice: "https://highcourtchd.gov.in/sub_pages/left_menu/recruitments/judicialofficers/openings/advts_hsjs_28122026_b0c05.pdf", apply: "https://highcourtchd.gov.in/" },
  { title: "SEBI Grade A (Legal)", org: "SEBI", place: "All India", posts: 26, start: "2027-01-29", fresher: true,
    who: "LLB, age 30 tak (31 December 2026 ko)", fee: "₹1,000 + tax, SC/ST/PwBD ₹100 + tax",
    notice: "https://www.sebi.gov.in/sebi_data/careerfiles/dec-2026/1798022178792.pdf", apply: "https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doVacancies=yes", how: "SEBI ye date badal sakta hai" },
  { title: "RBI Legal Officer (Grade B)", org: "Reserve Bank of India", place: "All India", month: "February 2027", sort: "2027-02-01",
    who: "Poori eligibility notice me aayegi", fee: "Notice me aayegi", how: "Exam March/April 2027 me",
    notice: "https://opportunities.rbi.org.in/downloads/Class_I_(Officers)_Annual_Recruitment_Calendar_2027.pdf", apply: "https://opportunities.rbi.org.in/Scripts/Vacancies.aspx" },
  { title: "UP Higher Judicial Service", org: "Allahabad High Court", place: "Uttar Pradesh", posts: 105, start: "2027-02-15", last: "2027-03-15",
    who: "7 saal practice + 3 saal me 30 case (reserved 24), age 35 se 45", fee: "₹2,000, UP ke SC/ST ₹1,500, UP ke PwBD ₹500 se ₹750",
    notice: "https://www.allahabadhighcourt.in/event/event_28021_24-12-2026.pdf", apply: "https://www.allahabadhighcourt.in/" },
  { title: "Andhra Assistant Public Prosecutor", org: "SLPRB Andhra Pradesh", place: "Andhra Pradesh", posts: 32, month: "Date jald aayegi", sort: "2027-03-01",
    who: "LLB + Andhra me 3 saal practice, age 44 se kam", fee: "₹600, AP ke SC/ST ₹300",
    notice: "https://slprb.ap.gov.in//2026_PDFS/Asst_Public_Prosecutor_Notification_2026.pdf", apply: "https://slprb.ap.gov.in/" },
  { title: "Assistant Law Officer", org: "NTPC Mining", place: "All India", month: "Date jald aayegi", sort: "2027-03-02",
    who: "Law graduate jisne CLAT PG 2027 diya ho", fee: "Notice me aayegi",
    notice: "https://nml.co.in/media/vuybtepg/pre-advt_english_nml_02_2026.pdf", apply: "https://nml.co.in/en/jobs/" }
];

// Inki official date nahi aayi. Sirf nazar rakhne ke liye.
const WATCH = [
  { title: "Supreme Court Law Clerk", why: "Pichhli baar form 20 January se 7 February tak tha", url: "https://www.sci.gov.in/recruitments/" },
  { title: "Army JAG Entry", why: "Pichhle saal January me bhi form aaya tha", url: "https://www.joinindianarmy.nic.in/" },
  { title: "Gujarat Civil Judge", why: "Lagbhag 237 post ka short notice aa chuka, form ki date baaki", url: "https://gujarathighcourt.nic.in/currentopenings" },
  { title: "Chhattisgarh Civil Judge", why: "30 post ka short notice aa chuka, form ki date baaki", url: "https://psc.cg.gov.in/" },
  { title: "MP Civil Judge", why: "Notification ka intezaar", url: "https://mphc.gov.in/" },
  { title: "Rajasthan Civil Judge (RJS)", why: "Notification ka intezaar", url: "https://hcraj.nic.in/" },
  { title: "Delhi Judicial Service", why: "Notification ka intezaar", url: "https://delhihighcourt.nic.in/" },
  { title: "IBPS SO Law Officer", why: "Pichhli baar form July me aaya tha", url: "https://www.ibps.in/" }
];
