// ===============================
// ANIMATED COUNTERS
// ===============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText =
                `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }
    };

    updateCounter();

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".industry-card, .portfolio-card, .story-card, .team-card, .glass-card, .stat, .step"
);

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ===============================
// ADD REVEAL CLASS AUTOMATICALLY
// ===============================

revealElements.forEach(item => {

    item.classList.add("reveal");

});


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background =
            "rgba(10,25,47,0.95)";

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.25)";

    }

    else{

        header.style.background =
            "rgba(10,25,47,0.85)";

        header.style.boxShadow = "none";
    }

});


// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href") ===
            `#${current}`
        ){
            link.classList.add("active");
        }

    });

});


// ===============================
// SMOOTH BUTTON ANIMATION
// ===============================

const buttons = document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform =
            "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translateY(0) scale(1)";

    });

});


// ===============================
// FLOATING EFFECT FOR HERO CARDS
// ===============================

const cards = document.querySelectorAll(".glass-card");

cards.forEach((card,index)=>{

    card.animate(
        [
            {
                transform:"translateY(0px)"
            },
            {
                transform:"translateY(-12px)"
            },
            {
                transform:"translateY(0px)"
            }
        ],
        {
            duration:3000 + index * 1000,
            iterations:Infinity
        }
    );

});


// ===============================
// PARALLAX HERO EFFECT
// ===============================

window.addEventListener("scroll", () => {

    const scrolled = window.pageYOffset;

    const hero = document.querySelector(".hero");

    if(hero){

        hero.style.transform =
            `translateY(${scrolled * 0.08}px)`;

    }

});


// ===============================
// PORTFOLIO FILTER
// FUTURE USE
// ===============================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const portfolioCards =
    document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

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


// ===============================
// LOADING ANIMATION
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1s";

        document.body.style.opacity = "1";

    }, 100);

});


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(
`
=================================
 VentureSphere Capital
 Premium VC Website
 Frontend Developed Successfully
=================================
`
);