
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const submitBtn = document.getElementById("submitBtn");

const scriptURL = "https://script.google.com/macros/s/AKfycby01BzILeALfZz5I3IfYkruGPA-eBzjRaFADiG-U0qZuoQTEaOiKDypM9sfOTspZwAN3A/exec";

let isSubmitting = false;

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    // Prevent multiple submissions
    if (isSubmitting) {
        return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting... Please wait";

    const studentData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        course: document.getElementById("course").value,
        semester: document.getElementById("semester").value
    };

    try {
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(studentData)
        });

        // Hide form and show success message
        form.style.display = "none";
        successMessage.style.display = "block";

    } catch (error) {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Register Now";

        alert("Something went wrong. Please try again.");
        console.error(error);
    }
});
