// 🌐 Multi-language translations
const translations = {
en: {
welcome: "Welcome Farmers!",
intro: "Here you can find all government schemes in one place.",
schemesTitle: "Government Schemes",
registerTitle: "Farmer Registration",
nameLabel: "Name:",
phoneLabel: "Phone Number:",
stateLabel: "Select State:",
submitBtn: "Register",
latestSchemesTitle: "Latest Government Schemes"
},
hi: {
welcome: "कि कि सानों का स्वागत है!",
intro: "यहाँ आप सभी सरकारी योजनाएँ एक ही स्थान पर देख सकते हैं।",
schemesTitle: "सरकारी योजनाएँ",
registerTitle: "कि कि सान पंजीकरण",
nameLabel: "नाम:",
phoneLabel: "फ़ ोन नंबर:",
stateLabel: "राज्य चुनें:",
submitBtn: "पंजीकरण करें",
latestSchemesTitle: "नवीनतम सरकारी योजनाएँ"
},
mr: {
welcome: "शेतकऱ्यांचे स्वागत आहे!",
intro: "येथे तुम्ही सर्व र्व सरकारी योजना एका ठि ठि काणी पाहू शकता.",
schemesTitle: "शासकीय योजना",
registerTitle: "शेतकरी नोंदणी",
nameLabel: "नाव:",
phoneLabel: "फोन नंबर:",
stateLabel: "राज्य नि नि वडा:",
submitBtn: "नोंदणी करा",
latestSchemesTitle: "नवीनतम शासकीय योजना"
}
};
// 🌐 Change language
document.getElementById("languageSwitcher").addEventListener("change", function () {
const lang = this.value;
for (const key in translations[lang]) {
const el = document.getElementById(key);
if (el) el.innerText = translations[lang][key];
}
});
// 📜 Example 10 schemes (scrolling list)
const schemes = [
"Pradhan Mantri Kisan Samman Nidhi",
"Soil Health Card Scheme",
"Pradhan Mantri Fasal Bima Yojana",
"PM-KUSUM Yojana",
"National Mission on Horticulture",
"Micro Irrigation Fund",
"Organic Farming Promotion",
"Rural Storage Scheme",
"Farm Mechanization Subsidy",
"eNAM - National Agriculture Market"
];
document.getElementById("latestSchemes").innerHTML = schemes.join("<br>");
// 📄 Switch pages
function showPage(page) {
document.getElementById("homePage").style.display = "none";
document.getElementById("schemesPage").style.display = "none";
document.getElementById("registerPage").style.display = "none";
document.getElementById(page + "Page").style.display = "block";
}
// 📝 Firebase Setup (add your config here)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// TODO: replace with your Firebase project config
const firebaseConfig = {
apiKey: "YOUR_API_KEY",
authDomain: "YOUR_PROJECT.firebaseapp.com",
projectId: "YOUR_PROJECT_ID",
storageBucket: "YOUR_PROJECT.appspot.com",
messagingSenderId: "YOUR_SENDER_ID",
appId: "YOUR_APP_ID"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);