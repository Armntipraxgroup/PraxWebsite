
// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    EmailAuthProvider,
    reauthenticateWithCredential,
    updatePassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    getDocs,
    updateDoc,
    arrayUnion,
    collection,
    runTransaction,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    ref,
    listAll,
    getBytes,
    getMetadata,
    getStorage,
    uploadBytes,
    getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyBnJFqgjwh1xWBOgDC1K7gNWqj1r_Owju0",
    authDomain: "save-a76e9.firebaseapp.com",
    projectId: "save-a76e9",
    storageBucket: "save-a76e9.firebasestorage.app",
    messagingSenderId: "519860252189",
    appId: "1:519860252189:web:62ddfd2c3caad1afb460f4",
    measurementId: "G-10DKR3Y58Y"
};


// Initialize Firebase FIRST
const app = initializeApp(firebaseConfig);

// Initialize Firebase services AFTER app
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);




async function applyLogos() {
    try {
        const docRef = doc(db, "Prax", "Logos"); // Ensure db and transferredInfo are initialized
        const docSnap = await getDoc(docRef);
    
        if (docSnap.exists()) {
          const documentData = docSnap.data();
          return documentData; // Return the document data
        } else {
          console.error("No such document!");
          return null;
        }
    } catch (error) {
        console.error("Error fetching document:", error);
        return null;
    }
}
applyLogos().then((data) => {  
      console.log(data)

        function renderLogo(containerId, imageSrc = "prax-logo.png") {
            const container = document.getElementById(containerId);

            if (!container) {
                console.warn(`Element with id="${containerId}" was not found.`);
                return;
            }

            const img = document.createElement("img");
            img.src = imageSrc;
            img.alt = "PRAX.";
            img.className = "prax-logo";

            container.replaceChildren(img);
        }
        renderLogo("BrandMark", data.Sites.Full);
        renderLogo("B_logo", data.Sites.FullLight);
    
});
    
























// =====================================
// SAVE PRAX GROUP LEAD
// =====================================

async function SavePraxLead(event) {

    event.preventDefault();

    const Form = document.getElementById("PraxContactForm");
    const SubmitButton = Form.querySelector('[type="submit"]');
    const Message = document.getElementById("PraxFormMessage");

    if (!Form.checkValidity()) {
        Form.reportValidity();
        return;
    }

    try {

        SubmitButton.disabled = true;
        SubmitButton.innerHTML = "Enviando solicitud...";
        Message.textContent = "";

        // =====================================
        // GET FORM DATA
        // =====================================

        const LeadData = {

            Nombre: document.getElementById("nombre").value.trim(),
            Telefono: document.getElementById("telefono").value.trim(),
            Correo: document.getElementById("correo").value.trim(),
            Servicio: document.getElementById("servicio").value,
            Mensaje: document.getElementById("mensaje").value.trim(),

            Status: "new",
            Source: "Prax Group Website",

            CreatedAt: serverTimestamp(),
            UpdatedAt: serverTimestamp()

        };

        // =====================================
        // GENERATE UNIQUE LEAD ID
        // =====================================

        const LeadRef = doc(collection(db, "PraxGroup_Leads"));

        const LeadId = LeadRef.id;

        // =====================================
        // DEBUG
        // =====================================

        console.log("Firebase Project:", db.app.options.projectId);
        console.log("Firestore Document Path:", LeadRef.path);
        console.log("Generated Lead ID:", LeadId);

        // =====================================
        // SAVE TO FIRESTORE
        // =====================================

        await setDoc(LeadRef, {
            LeadId: LeadId,
            ...LeadData
        });

        // =====================================
        // SUCCESS
        // =====================================

        console.log("Prax Lead saved successfully:", LeadId);

        Message.textContent =
            "¡Solicitud enviada correctamente! Nos pondremos en contacto contigo.";

        Message.style.color = "green";

        Form.reset();

        return LeadId;

    } catch (error) {

        console.error("Error saving Prax lead:", error);

        Message.textContent =
            "No pudimos enviar tu solicitud. Intenta nuevamente.";

        Message.style.color = "red";

    } finally {

        SubmitButton.disabled = false;

        SubmitButton.innerHTML = `
            Solicitar cotización
            <i class="fa-solid fa-arrow-right"></i>
        `;

    }

}


// =====================================
// FORM EVENT
// =====================================

const PraxContactForm = document.getElementById("PraxContactForm");

if (PraxContactForm) {
    PraxContactForm.addEventListener("submit", SavePraxLead);
}

// GENERATE UNIQUE LEAD ID

const LeadRef = doc(collection(db, "PraxGroup_Leads"));

const LeadId = LeadRef.id;

// SAVE TO FIRESTORE

await setDoc(LeadRef, {
    LeadId: LeadId,
    ...LeadData
});



console.log("Firebase Project:", db.app.options.projectId);
console.log("Firestore Document Path:", LeadRef.path);
console.log("Generated Lead ID:", LeadId);

