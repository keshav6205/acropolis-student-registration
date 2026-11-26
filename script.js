const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const submitBtn = document.getElementById("submitBtn");

const scriptURL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

let isSubmitting = false;

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (isSubmitting) return;

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting... Please wait";

    const fields = form.querySelectorAll("input, select");

    const studentData = {
        name: fields[0].value,
        email: fields[1].value,
        phone: fields[2].value,
        course: fields[3].value,
        semester: fields[4].value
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

        form.reset();
submitBtn.disabled = false;
submitBtn.textContent = "Register Now";

successMessage.style.display = "block";

    } catch (error) {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Register Now";

        alert("Submission failed. Please try again.");
        console.error(error);
    }
});