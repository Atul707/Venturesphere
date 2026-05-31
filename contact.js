const faqButtons =
document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer =
        button.nextElementSibling;

        if(answer.style.display === "block"){

            answer.style.display = "none";

        }

        else{

            answer.style.display = "block";

        }

    });

});

const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit", e => {

    e.preventDefault();

    document.getElementById(
        "contactModal"
    ).style.display = "flex";

    contactForm.reset();

});

function closeContactModal(){

    document.getElementById(
        "contactModal"
    ).style.display = "none";

}