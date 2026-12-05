import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    formStatus.textContent = "Sending message...";

    try {
        await addDoc(collection(db, "portfolio_messages"), {
            name: name,
            email: email,
            message: message,
            createdAt: serverTimestamp()
        });

        formStatus.textContent = "Your message has been sent successfully!";

        contactForm.reset();

    } catch (error) {
        console.error("Firebase error:", error);

        formStatus.textContent = "Failed to send message. Please try again.";
    }
});