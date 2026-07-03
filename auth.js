/* =========================
   FocusOS AI Pro - Firebase Auth
   ========================= */

import { auth } from "./firebase.js";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

/* =========================
   SIGN UP FUNCTION
   ========================= */
function signup() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please fill all fields");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            alert("Account Created Successfully 🚀");

            window.location.href = "../pages/dashboard.html";

        })
        .catch((error) => {

            alert(error.message);

        });

}

/* =========================
   LOGIN FUNCTION
   ========================= */
function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please fill all fields");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            alert("Login Successful ✅");

            window.location.href = "../pages/dashboard.html";

        })
        .catch((error) => {

            alert(error.message);

        });

}

/* =========================
   LOGOUT FUNCTION
   ========================= */
function logout() {

    signOut(auth).then(() => {

        alert("Logged out successfully");

        window.location.href = "../index.html";

    }).catch((error) => {

        alert(error.message);

    });

}