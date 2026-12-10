import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

document.getElementById("register-button").onclick = async function () {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const result = await createUserWithEmailAndPassword(auth, email, password);

        await setDoc(doc(db, "users", result.user.uid), {
            name: name,
            email: email,
            password: password
        });

        document.getElementById("message").innerText = "Bruker registrert!";
        alert("Bruker registrert!");
    } catch (error) {
        document.getElementById("message").innerText = "Feil ved registrering av bruker." + error.code;
        alert("Feil ved registrering av bruker.");
    }
}