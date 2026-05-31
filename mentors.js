const mentorCards =
document.querySelectorAll(".mentor-card");

mentorCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
        "0 15px 35px rgba(100,255,218,0.15)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});