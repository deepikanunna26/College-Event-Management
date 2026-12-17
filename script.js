
function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("register")
        .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const college = document.getElementById("college").value;
        const selectedEvent = document.getElementById("event").value;

        document.getElementById("message").textContent =
            "Thank you " + name +
            "! Your form is ready for backend integration.";

        console.log({
            name,
            email,
            college,
            event: selectedEvent
        });

        this.reset();
    });
