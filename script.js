// =============================
// AOS ANIMATION
// =============================

AOS.init({
    duration: 1000,
    once: true
});


// =============================
// TYPING EFFECT
// =============================

const typed = new Typed(".typing", {

    strings: [

        "UI/UX Designer",
        "Front-End Developer",
        "Computer Science Student",
        "Creative Designer"

    ],

    typeSpeed: 70,

    backSpeed: 40,

    backDelay: 1500,

    loop: true

});


// =============================
// MOBILE MENU
// =============================

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// Close menu when clicking a link

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


// =============================
// SMOOTH SCROLL
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// =============================
// PROJECT THUMBNAILS
// =============================

document.querySelectorAll(".featured-project").forEach(project => {

    const mainImage = project.querySelector(".main-image");
    const thumbs = project.querySelectorAll(".thumb");

    thumbs.forEach(thumb => {

        thumb.addEventListener("click", () => {

            mainImage.src = thumb.src;

            thumbs.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

        });

    });

});

// =============================
// BACK TO TOP BUTTON
// =============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =============================
// NAVBAR BACKGROUND
// =============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(15,23,42,.92)";

        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.25)";

    }

    else {

        header.style.background = "rgba(15,23,42,.65)";

        header.style.boxShadow = "none";

    }

});

// ======================================
// ACTIVE NAVIGATION
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ======================================
// SKILL BAR ANIMATION
// ======================================

const progressBars = document.querySelectorAll(".progress-bar");

const animateSkills = () => {

    progressBars.forEach(bar => {

        const value = bar.classList.contains("html") ? "95%" :
            bar.classList.contains("css") ? "90%" :
                bar.classList.contains("js") ? "85%" :
                    bar.classList.contains("react") ? "80%" :
                        "75%";

        bar.style.width = value;

    });

};

const skillsSection = document.querySelector(".skills");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateSkills();

        }

    });

});

observer.observe(skillsSection);


// ======================================
// CONTACT FORM
// ======================================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const button = this.querySelector("button");

    button.innerHTML = "Sending...";

    setTimeout(() => {

        button.innerHTML = "Message Sent ✓";

        button.style.background = "#22c55e";

    }, 1500);

});


// ======================================
// PROJECT IMAGE HOVER EFFECT
// ======================================

const projects = document.querySelectorAll(".featured-project");

projects.forEach(project => {

    const mainImage = project.querySelector(".main-image");
    const thumbs = project.querySelectorAll(".thumb");

    thumbs.forEach(thumb => {

        thumb.addEventListener("click", () => {

            // active thumbnail
            thumbs.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

            // smooth transition
            mainImage.classList.add("fade");

            setTimeout(() => {
                mainImage.src = thumb.src;
                mainImage.classList.remove("fade");
            }, 180);

        });

    });

});


// ======================================
// TOOL CARD ANIMATION
// ======================================

const toolCards = document.querySelectorAll(".tool-card");

toolCards.forEach((card, index) => {

    card.style.animationDelay = `${index * .08}s`;

});


// ======================================
// RANDOM FLOAT EFFECT
// ======================================

const floatingCards = document.querySelectorAll(".service-card,.info-card");

floatingCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".35s";

        card.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// ======================================
// PRELOADER
// ======================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


// ======================================
// SCROLL PROGRESS BAR
// ======================================

const progressBar = document.createElement("div");

progressBar.className = "progress-scroll";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});


// ======================================
// CURSOR GLOW
// ======================================

const cursor = document.createElement("div");

cursor.classList.add("cursor-glow");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});


// ======================================
// PARALLAX BLOBS
// ======================================

const circles = document.querySelectorAll(".circle");

window.addEventListener("mousemove", (e) => {

    let x = e.clientX / window.innerWidth;

    let y = e.clientY / window.innerHeight;

    circles.forEach((circle, index) => {

        let speed = (index + 1) * 18;

        circle.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;

    });

});


// ======================================
// FADE IN ON SCROLL
// ======================================

const revealElements = document.querySelectorAll(

    ".service-card,.tool-card,.project-card,.info-card,.stat-box"

);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(70px)";

    el.style.transition = ".8s";

    revealObserver.observe(el);

});


// ======================================
// ANIMATED COUNTERS
// ======================================

const counters = document.querySelectorAll(".stat-box h2");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.innerText.replace("+", "");

        const current = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / 60);

        if (current < target) {

            const value = current + increment;

            counter.setAttribute("data-count", value);

            counter.innerText = value + "+";

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});


// ======================================
// GREETING
// ======================================

const hour = new Date().getHours();

let greeting = "Welcome";

if (hour < 12) {

    greeting = "Good Morning 👋";

}

else if (hour < 18) {

    greeting = "Good Afternoon ☀️";

}

else {

    greeting = "Good Evening 🌙";

}

console.log(greeting);


// ======================================
// PARTICLES
// ======================================

for (let i = 0; i < 18; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDelay = Math.random() * 10 + "s";

    particle.style.animationDuration =
        8 + Math.random() * 8 + "s";

    document.body.appendChild(particle);

}