// NAYI REEL JODNI HO: cover ko img folder me daalo, phir neeche ek line copy karke badal do.
// type: "BNS", "Cases", "Basics" ya "Career"
const REELS = [
  { title: "Kesavananda Bharati case", type: "Cases", img: "kesavananda.webp", id: "DhfNkb9S9bV" },
  { title: "India ki first mahila Chief Justice?", type: "Cases", img: "mahila-cji.webp", id: "DhcuQwoNtF_" },
  { title: "Chori, extortion, loot, dacoity", type: "BNS", img: "chori-loot.webp", id: "DhJ_nwQg8tm" },
  { title: "5 faisle yaad rakho", type: "Cases", img: "5-faisle.webp", id: "DhpIg7utTs6" },
  { title: "LLB ke baad 8 sarkari naukri", type: "Career", img: "llb-ke-baad.webp", id: "DhnOPxbN1ap" },
  { title: "Maneka Gandhi case", type: "Cases", img: "maneka-gandhi.webp", id: "DhknhtzAld9" },
  { title: "Actus reus aur mens rea", type: "Basics", img: "actus-reus.webp", id: "DhfVNf9t7_T" },
  { title: "Tort vs crime", type: "Basics", img: "torts-crime.webp", id: "DhcAPovg9EW" },
  { title: "Assault: chappal lagi nahi, phir bhi?", type: "BNS", img: "assault.webp", id: "DhZoCN7tXJc" },
  { title: "Kidnapping vs abduction", type: "BNS", img: "kidnapping.webp", id: "DhZXaWgtHbw" },
  { title: "1 chitthi = Supreme Court case?", type: "Basics", img: "chitthi-pil.webp", id: "DhXU-6Ytt2a" },
  { title: "Trespass kya hota hai?", type: "BNS", img: "trespass.webp", id: "DhW_mthyKHp" }
];

const LAWS = [
  { name: "Chori", sec: "303", color: "#1f6fd0", what: "Bina marzi ke, beimaani se kisi ka saamaan le jaana.", key: "Na darr, na zor. Bas chupke se.", saza: "3 saal tak jail, ya fine, ya dono. Dobara pakde gaye toh 1 se 5 saal.", reel: "DhJ_nwQg8tm" },
  { name: "Extortion", sec: "308", color: "#6a2fb0", what: "Darr dikhakar saamaan ya paisa nikalwana.", key: "Saamne wala khud deta hai, par darr ke maare.", saza: "7 saal tak jail, ya fine, ya dono. Jaan ki dhamki ho toh zyada.", reel: "DhJ_nwQg8tm" },
  { name: "Loot", sec: "309", color: "#cf1f35", what: "Chori ya extortion, jisme turant maar-peet ya uska darr ho.", key: "Khatra abhi aur yahin hota hai.", saza: "10 saal tak jail aur fine. Raat me highway par ho toh 14 saal tak.", reel: "DhJ_nwQg8tm" },
  { name: "Dacoity", sec: "310", color: "#c85a10", what: "Wahi loot, jab 5 ya usse zyada log milkar karein.", key: "Ginti yaad rakho: 5.", saza: "Umrqaid, ya 10 saal tak jail, aur fine.", reel: "DhJ_nwQg8tm" },
  { name: "Assault", sec: "130", color: "#1a37a0", what: "Aisa ishaara ya taiyaari, jisse saamne wale ko lage ki abhi maar padegi.", key: "Chhua tak nahi, phir bhi assault.", saza: "3 mahine tak jail, ya Rs 1,000 tak fine, ya dono (Section 131).", reel: "DhZoCN7tXJc" },
  { name: "Kidnapping", sec: "137", color: "#0f7a55", what: "18 se chhote bachche ko guardian ki marzi ke bina le jaana, ya kisi ko bina marzi India se bahar le jaana.", key: "Bachche ki haan nahi chalti, guardian ki chalti hai.", saza: "7 saal tak jail aur fine.", reel: "DhZXaWgtHbw" },
  { name: "Abduction", sec: "138", color: "#b8297c", what: "Zabardasti ya dhokhe se kisi ko ek jagah se le jaana. Umar koi bhi ho.", key: "Yahan umar nahi, zor ya dhokha dekha jaata hai.", saza: "Akele iski alag saza nahi. Saza maqsad se tay hoti hai, jaise phirauti ya hatya.", reel: "DhZXaWgtHbw" }
];

const QUIZ = [
  { q: "Bheed wali bus me kisi ne chupke se aapka phone nikal liya.", o: ["Chori", "Loot", "Extortion"], a: 0, why: "Na darr dikhaya, na zor lagaya. Ye chori hai, BNS 303." },
  { q: "\"Paise de, warna photo viral kar dunga.\" Aapne darr ke paise de diye.", o: ["Chori", "Extortion", "Dacoity"], a: 1, why: "Darr dikhakar paisa nikalwaya. Ye extortion hai, BNS 308." },
  { q: "Padosan ne maarne ke liye chappal uthayi. Aap dar gaye, par chappal lagi nahi.", o: ["Koi jurm nahi", "Assault", "Trespass"], a: 1, why: "Maar padne ka darr paida karna hi assault hai, BNS 130." },
  { q: "6 logon ne milkar chaaku dikhaya aur dukaan loot li.", o: ["Loot", "Chori", "Dacoity"], a: 2, why: "5 ya usse zyada log hon toh loot dacoity ban jaati hai, BNS 310." },
  { q: "Mandir ke bahar galti se kisi aur ki same dikhne wali sandal pehen li.", o: ["Chori", "Chori nahi", "Loot"], a: 1, why: "Beimaani ka iraada nahi tha. Mens rea nahi, toh chori nahi." }
];
