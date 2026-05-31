const filterButtons =
document.querySelectorAll(".filter-btn");

const portfolioCards =
document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active-filter")
        );

        button.classList.add("active-filter");

        const filter =
            button.getAttribute("data-filter");

        portfolioCards.forEach(card => {

            const category =
                card.getAttribute("data-category");

            if(
                filter === "all" ||
                category === filter
            ){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});