/* =======================
   CURSOR ELEMENTS
======================= */
const glassCursor = document.getElementById("cursor");
const redCursor = document.getElementById("redCursor");

/* =======================
   SECTIONS
======================= */
const heroSection = document.querySelector("section"); // first hero section
const season5Section = document.getElementById("season5");
const charactersSection = document.getElementById("characters");

const seasonSection = document.getElementById("season5"); const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { seasonSection.classList.add("season-active"); } }); }, { threshold: 0.4 }); observer.observe(seasonSection);

/* =======================
   MONSTER IMAGE
======================= */
const monster = document.getElementById("monster");

/* =======================
   GLOBAL MOUSE MOVE
======================= */
document.addEventListener("mousemove", (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // Move both cursors
    glassCursor.style.left = x + "px";
    glassCursor.style.top = y + "px";

    redCursor.style.left = x + "px";
    redCursor.style.top = y + "px";

    // Monster reveal ONLY in hero section
    if (heroSection.classList.contains("hero-active")) {
        monster.style.setProperty("--x", x + "px");
        monster.style.setProperty("--y", y + "px");
        monster.style.setProperty("--r", "4vw");
    } else {
        monster.style.setProperty("--r", "0vw");
    }
});

/* =======================
   HERO SECTION OBSERVER
   (GLASS CURSOR ONLY)
======================= */
const heroObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                heroSection.classList.add("hero-active");

                glassCursor.style.opacity = "1";
                redCursor.classList.remove("red-active");
            } else {
                heroSection.classList.remove("hero-active");
            }
        });
    },
    { threshold: 0.5 }
);

heroObserver.observe(heroSection);

/* =======================
   RED CURSOR SECTIONS
======================= */
const redCursorObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                redCursor.classList.add("red-active");
                glassCursor.style.opacity = "0";
            }
        });
    },
    { threshold: 0.4 }
);

redCursorObserver.observe(season5Section);
redCursorObserver.observe(charactersSection);

/* =======================
   CHARACTER DATA
======================= */
const characters = {
    eleven: {
        name: "ELEVEN",
        img: "./images/eleven.webp",
        desc:
            "A powerful girl with psychokinetic abilities who plays a crucial role in stopping the Upside Down."
    },

    mike: {
        name: "MIKE WHEELER",
        img: "./images/mike.jpg",
        desc:
            "The heart of the group, driven by loyalty, leadership, and courage in the face of danger."
    },

    dustin: {
        name: "DUSTIN HENDERSON",
        img: "./images/dustin.webp",
        desc:
            "The comic genius of the group whose intelligence and humor save them more than once."
    },

    lucas: {
        name: "LUCAS SINCLAIR",
        img: "./images/lucaz.webp",
        desc:
            "A brave and practical fighter who never backs down when his friends are in danger."
    },

    max: {
        name: "MAX MAYFIELD",
        img: "./images/max.avif",
        desc:
            "A fearless and independent skater who becomes a vital part of the group and survives Vecna’s curse."
    },

    hopper: {
        name: "JIM HOPPER",
        img: "./images/hop.avif",
        desc:
            "The tough but caring police chief who will do anything to protect Hawkins and Eleven."
    },

    joyce: {
        name: "JOYCE BYERS",
        img: "./images/joyce.jpeg",
        desc:
            "A determined mother whose courage and instincts repeatedly save her family and the world."
    },

    holly: {
        name: "HOLLY WHEELER",
        img: "./images/holly2.webp",
        desc:
            "The youngest Wheeler, quietly witnessing the strange events unfolding around Hawkins."
    },

    vecna: {
        name: "VECNA",
        img: "./images/vecna....jpg",
        desc:
            "The dark ruler of the Upside Down, manipulating fear and trauma to destroy Hawkins."
    }
};


/* =======================
   CHARACTER REVEAL LOGIC
======================= */
const charImage = document.getElementById("charImage");
const charName = document.getElementById("charName");
const charDesc = document.getElementById("charDesc");
const charText = document.querySelector(".char-text");

document.querySelectorAll(".char-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const key = btn.dataset.char;
        const char = characters[key];

        charImage.classList.remove("active");
        charText.classList.remove("active");

        setTimeout(() => {
            charImage.src = char.img;
            charName.textContent = char.name;
            charDesc.textContent = char.desc;

            charImage.classList.add("active");
            charText.classList.add("active");
        }, 300);
    });
});

// Initial character reveal
setTimeout(() => {
    charImage.classList.add("active");
    charText.classList.add("active");
}, 400);


