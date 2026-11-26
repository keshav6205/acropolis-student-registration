const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

const scriptURL = "https://script.google.com/macros/s/AKfycby01BzILeALfZz5I3IfYkruGPA-eBzjRaFADiG-U0qZuoQTEaOiKDypM9sfOTspZwAN3A/exec";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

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

        form.style.display = "none";
        successMessage.style.display = "block";

    } catch (error) {
        alert("Something went wrong. Please try again.");
        console.error(error);
    }
});