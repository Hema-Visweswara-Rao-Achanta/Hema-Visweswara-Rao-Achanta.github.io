
document.addEventListener("DOMContentLoaded", () => {

    // FOOTER YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // CUSTOM INTERACTIVE CURSOR

const customCursor = document.querySelector(".custom-cursor");

if (
    customCursor &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let cursorX = mouseX;
    let cursorY = mouseY;

    document.addEventListener("mousemove", event => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        customCursor.style.opacity = "1";
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.18;
        cursorY += (mouseY - cursorY) * 0.18;

        customCursor.style.left = `${cursorX}px`;
        customCursor.style.top = `${cursorY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button, .focus-card, .project-card").forEach(item => {
        item.addEventListener("mouseenter", () => {
            customCursor.classList.add("hovering");
        });

        item.addEventListener("mouseleave", () => {
            customCursor.classList.remove("hovering");
        });
    });

    document.addEventListener("mouseleave", () => {
        customCursor.style.opacity = "0";
    });

    document.addEventListener("mouseenter", () => {
        customCursor.style.opacity = "1";
    });
}


    // GSAP ANIMATIONS
    const loader = document.querySelector(".page-loader");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function hideLoader() {
        if (loader) {
            loader.style.display = "none";
        }
    }

    // Fallback if GSAP CDN is unavailable
    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        hideLoader();

        document.querySelectorAll(".reveal").forEach(element => {
            element.style.opacity = "1";
            element.style.transform = "none";
        });

        document.querySelectorAll(
            ".hero-top, .hero-heading, .hero-bottom"
        ).forEach(element => {
            element.style.opacity = "1";
        });

        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion) {
        hideLoader();

        gsap.set(
            ".reveal, .hero-top, .hero-heading, .hero-bottom",
            {
                opacity: 1,
                y: 0
            }
        );

        return;
    }

    document.documentElement.classList.add("js-ready");

    // LOADER INTRO
    const introTimeline = gsap.timeline({
        onComplete: () => {
            if (loader) {
                gsap.to(loader, {
                    opacity: 0,
                    duration: 0.65,
                    ease: "power2.inOut",
                    onComplete: hideLoader
                });
            }
        }
    });

    introTimeline
        .to(".loader-line span", {
            scaleX: 1,
            duration: 0.8,
            ease: "power2.inOut"
        })
        .to(".loader-name", {
            y: -10,
            opacity: 0.7,
            duration: 0.25
        });


    // HERO ENTRANCE
    introTimeline
        .to(".hero-top", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.1")
        .to(".hero-heading", {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.45")
        .to(".hero-bottom", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.45");


    // SCROLL REVEAL ANIMATIONS
    gsap.utils.toArray(".reveal").forEach(element => {

        gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",

            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true
            }
        });

    });


    // FOCUS CARD STAGGER
    gsap.utils.toArray(".focus-grid").forEach(grid => {

        const cards = grid.querySelectorAll(".focus-card");

        gsap.fromTo(
            cards,
            {
                opacity: 0,
                y: 45
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.13,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: grid,
                    start: "top 82%",
                    once: true
                }
            }
        );

    });


    // PROJECT CARD ENTRANCE
    gsap.utils.toArray(".project-grid").forEach(grid => {

        gsap.fromTo(
            grid.querySelectorAll(".project-card"),
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.85,
                stagger: 0.2,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: grid,
                    start: "top 85%",
                    once: true
                }
            }
        );

    });


    // PORTRAIT PARALLAX
    const storyImage = document.querySelector(".story-image");

    if (storyImage) {

        gsap.to(storyImage, {
            yPercent: -7,
            ease: "none",

            scrollTrigger: {
                trigger: ".story-image-wrap",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

    }


    // EXPERIENCE TIMELINE REVEAL
    gsap.utils.toArray(".experience-item").forEach(item => {

        gsap.fromTo(
            item,
            {
                opacity: 0,
                x: -35
            },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: item,
                    start: "top 87%",
                    once: true
                }
            }
        );

    });


    // CONTACT HEADING
    gsap.fromTo(
        ".contact-heading",
        {
            opacity: 0,
            y: 55
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",

            scrollTrigger: {
                trigger: ".contact-heading",
                start: "top 85%",
                once: true
            }
        }
    );


    // NAVIGATION SCROLL STATE
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 70) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }, { passive: true });


    // REFRESH SCROLL TRIGGERS AFTER IMAGES LOAD
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});
