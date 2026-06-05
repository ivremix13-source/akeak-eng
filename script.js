/* ====================================
   ALKAIK ENGINEERING COMPANY
   PREMIUM JAVASCRIPT 2026
==================================== */

/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* =========================
   CLOSE MENU AFTER CLICK
========================= */

document.querySelectorAll(".nav-item").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* =========================
   SCROLL TO TOP BUTTON
========================= */

const scrollTopBtn =
document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollTopBtn.style.display = "flex";

    }else{

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* =========================
   SCROLL PROGRESS BAR
========================= */

const progressBar =
document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    let scrollTop =
    document.documentElement.scrollTop;

    let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    let progress =
    (scrollTop / scrollHeight) * 100;

    progressBar.style.width =
    progress + "%";

});

/* =========================
   ACTIVE NAV LINKS
========================= */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){

            link.classList.add("active");

        }

    });

});
/* ====================================
   REVEAL ANIMATION
==================================== */

const revealElements =
document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

window.addEventListener(
    "load",
    revealOnScroll
);

/* ====================================
   COUNTER ANIMATION
==================================== */

const counters =
document.querySelectorAll(".counter");

let counterStarted = false;

function startCounters(){

    if(counterStarted) return;

    const statsSection =
    document.getElementById("stats");

    if(!statsSection) return;

    const sectionTop =
    statsSection.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight - 100){

        counterStarted = true;

        counters.forEach(counter => {

            const target =
            parseInt(
            counter.getAttribute("data-target")
            );

            let current = 0;

            const speed =
            target / 120;

            const updateCounter = () => {

                current += speed;

                if(current < target){

                    counter.innerText =
                    Math.floor(current);

                    requestAnimationFrame(
                    updateCounter
                    );

                }else{

                    counter.innerText =
                    target + "+";

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener(
    "scroll",
    startCounters
);

window.addEventListener(
    "load",
    startCounters
);

/* ====================================
   HERO FADE EFFECT
==================================== */

const heroContent =
document.querySelector(".hero-content");

window.addEventListener("scroll", () => {

    const value =
    window.scrollY;

    if(heroContent){

        heroContent.style.opacity =
        1 - value / 700;

        heroContent.style.transform =
        `translateY(${value * 0.25}px)`;

    }

});

/* ====================================
   SERVICE CARDS HOVER EFFECT
==================================== */

const serviceCards =
document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        card.style.setProperty(
        "--x",
        x + "px"
        );

        card.style.setProperty(
        "--y",
        y + "px"
        );

    });

});

/* ====================================
   TEAM CARDS ANIMATION
==================================== */

const teamCards =
document.querySelectorAll(".team-card");

teamCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-15px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0) scale(1)";

    });

});

/* ====================================
   PORTFOLIO IMAGE EFFECT
==================================== */

const portfolioCards =
document.querySelectorAll(".portfolio-card");

portfolioCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
        "0 25px 50px rgba(0,0,0,.45)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow =
        "none";

    });

});
/* ====================================
   PAGE LOADER EFFECT
==================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* ====================================
   HERO TITLE ANIMATION
==================================== */

const heroTitle =
document.querySelector(".hero-content h1");

if(heroTitle){

    heroTitle.style.opacity = "0";
    heroTitle.style.transform =
    "translateY(40px)";

    setTimeout(() => {

        heroTitle.style.transition =
        "all 1s ease";

        heroTitle.style.opacity = "1";

        heroTitle.style.transform =
        "translateY(0)";

    }, 300);

}

/* ====================================
   HERO BUTTONS ANIMATION
==================================== */

const heroButtons =
document.querySelectorAll(
".hero-buttons a"
);

heroButtons.forEach((btn,index)=>{

    btn.style.opacity = "0";
    btn.style.transform =
    "translateY(30px)";

    setTimeout(()=>{

        btn.style.transition =
        "all .8s ease";

        btn.style.opacity = "1";

        btn.style.transform =
        "translateY(0)";

    },700 + (index * 250));

});

/* ====================================
   NAVBAR SCROLL EFFECT
==================================== */

const header =
document.querySelector(".main-header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){

        header.style.background =
        "rgba(5,10,15,.95)";

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.35)";

    }else{

        header.style.background =
        "rgba(8,12,18,.75)";

        header.style.boxShadow =
        "none";

    }

});

/* ====================================
   PARALLAX EFFECT
==================================== */

window.addEventListener("scroll",()=>{

    const scrolled =
    window.pageYOffset;

    const hero =
    document.querySelector(".hero-section");

    if(hero){

        hero.style.backgroundPositionY =
        `${scrolled * 0.4}px`;

    }

});

/* ====================================
   FLOATING WHATSAPP EFFECT
==================================== */

const whatsappBtn =
document.querySelector(
".floating-whatsapp"
);

if(whatsappBtn){

    setInterval(()=>{

        whatsappBtn.style.transform =
        "scale(1.1)";

        setTimeout(()=>{

            whatsappBtn.style.transform =
            "scale(1)";

        },500);

    },4000);

}

/* ====================================
   SMOOTH SECTION ENTRANCE
==================================== */

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"active"
);

}

});

},

{
threshold:0.15
}

);

document
.querySelectorAll(
".service-card,.team-card,.stat-box,.portfolio-card,.contact-card"
)
.forEach(item=>{

observer.observe(item);

});

/* ====================================
   RANDOM GLOW EFFECT
==================================== */

function randomGlow(){

    const cards =
    document.querySelectorAll(
    ".service-card,.team-card"
    );

    if(cards.length === 0) return;

    const randomCard =
    cards[
    Math.floor(
    Math.random() *
    cards.length
    )
    ];

    randomCard.style.boxShadow =
    "0 0 35px rgba(212,175,55,.25)";

    setTimeout(()=>{

        randomCard.style.boxShadow =
        "";

    },1500);

}

setInterval(
randomGlow,
3000
);

/* ====================================
   COPYRIGHT YEAR AUTO UPDATE
==================================== */

const yearElement =
document.querySelector(
".footer-bottom p"
);

if(yearElement){

    const year =
    new Date().getFullYear();

    yearElement.innerHTML =
    `© ${year} شركة الكعيك للمقاولات الهندسية - جميع الحقوق محفوظة`;

}

/* ====================================
   PERFORMANCE OPTIMIZATION
==================================== */

let ticking = false;

window.addEventListener("scroll",()=>{

    if(!ticking){

        window.requestAnimationFrame(()=>{

            ticking = false;

        });

        ticking = true;

    }

});

/* ====================================
   CONSOLE MESSAGE
==================================== */

console.log(
"%cشركة الكعيك للمقاولات الهندسية",
"color:gold;font-size:20px;font-weight:bold;"
);

console.log(
"%cتم تطوير الموقع بنظام حديث ومتجاوب",
"color:white;font-size:14px;"
);