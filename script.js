
/* ==========================================
   MAYA'S CINEMATIC BIRTHDAY EXPERIENCE
   Created with love by Fortune
========================================== */

"use strict";


/* ==========================================
   01. WEBSITE CONFIGURATION
========================================== */

const CONFIG = {

    imageFolder: "images",
    musicFolder: "birthdaysong",
    flowerFolder: "flowers",

    slideDuration: 4000,
    transitionDuration: 1200,

    maximumImages: 500,
    maximumSongs: 100,
    maximumFlowers: 9,

    musicVolume: 0.7,

    heartInterval: 850,
    roseInterval: 1100,
    particleInterval: 400,
    fireworkInterval: 4500

};


/* ==========================================
   02. CONNECT HTML ELEMENTS
========================================== */

const photoOne =
    document.getElementById("photo-one");

const photoTwo =
    document.getElementById("photo-two");

const music =
    document.getElementById("backgroundMusic");

const previousPhotoButton =
    document.getElementById("previousPhoto");

const nextPhotoButton =
    document.getElementById("nextPhoto");

const previousSongButton =
    document.getElementById("previousSong");

const nextSongButton =
    document.getElementById("nextSong");

const playPauseButton =
    document.getElementById("playPause");

const photoCounter =
    document.getElementById("photo-counter");

const heartsContainer =
    document.getElementById("floating-hearts");

const rosesContainer =
    document.getElementById("falling-roses");

const particlesContainer =
    document.getElementById("glowing-particles");

const fireworksCanvas =
    document.getElementById("fireworks");

const openLetterButton =
    document.getElementById("openLetter");

const closeLetterButton =
    document.getElementById("closeLetter");

const loveLetter =
    document.getElementById("love-letter");

const finaleButton =
    document.getElementById("birthdayFinale");

const ctx = fireworksCanvas
    ? fireworksCanvas.getContext("2d")
    : null;


/* ==========================================
   03. WEBSITE VARIABLES
========================================== */

let images = [];
let songs = [];
let flowers = [];

let currentImage = 0;
let currentSong = 0;

let activePhoto = photoOne;
let inactivePhoto = photoTwo;

let slideshowTimer = null;

let transitioning = false;
let letterIsOpen = false;

let fireworkParticles = [];

let fireworkAnimation = null;

let finaleActive = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   04. RANDOM NUMBER GENERATOR
========================================== */

function random(min, max) {

    return min + Math.random() * (max - min);

}


/* ==========================================
   05. CHECK IMAGE AVAILABILITY
========================================== */

function imageExists(path) {

    return new Promise((resolve) => {

        const image = new Image();

        image.onload = () => resolve(true);

        image.onerror = () => resolve(false);

        image.src = path;

    });

}


/* ==========================================
   06. CHECK MUSIC AVAILABILITY
========================================== */

async function songExists(path) {

    try {

        const response = await fetch(path, {
            method: "HEAD"
        });

        const contentType =
            response.headers.get("content-type") || "";

        return response.ok &&
            !contentType.includes("text/html");

    } catch (error) {

        return false;

    }

}


/* ==========================================
   07. LOAD MAYA'S PHOTOGRAPHS
========================================== */

async function loadImages() {

    images = [];

    for (
        let i = 1;
        i <= CONFIG.maximumImages;
        i++
    ) {

        const path =
            `${CONFIG.imageFolder}/maya (${i}).jpg`;

        const exists = await imageExists(path);

        if (!exists) {
            break;
        }

        images.push(path);

    }

    if (images.length > 0) {

        photoOne.src = images[0];

        photoOne.classList.add("active");

        photoTwo.classList.remove("active");

        currentImage = 0;

        activePhoto = photoOne;

        inactivePhoto = photoTwo;

        updatePhotoCounter();

    } else {

        if (photoCounter) {
            photoCounter.textContent = "0 / 0";
        }

        console.warn("No photographs found.");

    }

}


/* ==========================================
   08. PHOTO COUNTER
========================================== */

function updatePhotoCounter() {

    if (!photoCounter) return;

    if (images.length === 0) {

        photoCounter.textContent = "0 / 0";

        return;

    }

    photoCounter.textContent =
        `${currentImage + 1} / ${images.length}`;

}


/* ==========================================
   09. CINEMATIC PHOTOGRAPH TRANSITIONS
========================================== */

async function showPhoto(index) {

    if (
        images.length < 2 ||
        transitioning ||
        letterIsOpen
    ) {
        return;
    }

    const nextIndex =
        (index + images.length) % images.length;

    if (nextIndex === currentImage) {
        return;
    }

    transitioning = true;

    inactivePhoto.src = images[nextIndex];

    inactivePhoto.alt = "Maya";

    try {

        await inactivePhoto.decode();

    } catch (error) {

        transitioning = false;

        console.error("Photo could not load.");

        return;

    }

    inactivePhoto.classList.add("active");

    activePhoto.classList.remove("active");

    const previousLayer = activePhoto;

    activePhoto = inactivePhoto;

    inactivePhoto = previousLayer;

    currentImage = nextIndex;

    updatePhotoCounter();

    setTimeout(() => {

        transitioning = false;

    }, CONFIG.transitionDuration);

}


/* ==========================================
   10. AUTOMATIC SLIDESHOW
========================================== */

function stopSlideshow() {

    if (slideshowTimer !== null) {

        clearInterval(slideshowTimer);

        slideshowTimer = null;

    }

}


function startSlideshow() {

    stopSlideshow();

    if (
        images.length < 2 ||
        letterIsOpen
    ) {
        return;
    }

    slideshowTimer = setInterval(() => {

        showPhoto(currentImage + 1);

    }, CONFIG.slideDuration);

}


/* ==========================================
   11. MANUAL PHOTOGRAPH CONTROLS
========================================== */

if (nextPhotoButton) {

    nextPhotoButton.addEventListener("click", () => {

        showPhoto(currentImage + 1);

        startSlideshow();

    });

}


if (previousPhotoButton) {

    previousPhotoButton.addEventListener("click", () => {

        showPhoto(currentImage - 1);

        startSlideshow();

    });

}


/* ==========================================
   12. LOAD ROMANTIC SONGS
========================================== */

async function loadSongs() {

    songs = [];

    for (
        let i = 1;
        i <= CONFIG.maximumSongs;
        i++
    ) {

        const path =
            `${CONFIG.musicFolder}/birthday (${i}).mp3`;

        const exists = await songExists(path);

        if (!exists) {
            break;
        }

        songs.push(path);

    }

    if (songs.length > 0) {

        currentSong = 0;

        music.src = songs[0];

        music.volume = CONFIG.musicVolume;

    } else {

        console.warn("No birthday songs found.");

    }

}


/* ==========================================
   13. PLAY ROMANTIC MUSIC
========================================== */

async function playSong(index) {

    if (songs.length === 0) {
        return;
    }

    currentSong =
        (index + songs.length) % songs.length;

    music.src = songs[currentSong];

    music.volume = CONFIG.musicVolume;

    try {

        await music.play();

    } catch (error) {

        console.warn(
            "Press the play button to start the music."
        );

    }

}


/* ==========================================
   14. AUTOMATIC NEXT SONG
========================================== */

music.addEventListener("ended", () => {

    playSong(currentSong + 1);

});


/* ==========================================
   15. PLAY AND PAUSE
========================================== */

if (playPauseButton) {

    playPauseButton.addEventListener("click", async () => {

        if (songs.length === 0) {
            return;
        }

        if (music.paused) {

            try {

                await music.play();

            } catch (error) {

                console.error(
                    "Unable to play audio:",
                    error
                );

            }

        } else {

            music.pause();

        }

    });

}


/* ==========================================
   16. MUSIC NAVIGATION
========================================== */

if (nextSongButton) {

    nextSongButton.addEventListener("click", () => {

        playSong(currentSong + 1);

    });

}


if (previousSongButton) {

    previousSongButton.addEventListener("click", () => {

        playSong(currentSong - 1);

    });

}


music.addEventListener("play", () => {

    if (playPauseButton) {

        playPauseButton.textContent = "❚❚";

        playPauseButton.setAttribute(
            "aria-label",
            "Pause music"
        );

    }

});


music.addEventListener("pause", () => {

    if (playPauseButton) {

        playPauseButton.textContent = "▶";

        playPauseButton.setAttribute(
            "aria-label",
            "Play music"
        );

    }

});


/* ==========================================
   17. FLOATING ROMANTIC HEARTS
========================================== */

function createHeart() {

    if (
        !heartsContainer ||
        reducedMotion ||
        document.hidden
    ) {
        return;
    }

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const heartSymbols = [
        "♥",
        "♡",
        "❤️",
        "💕",
        "💗"
    ];

    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() * heartSymbols.length
            )
        ];

    heart.style.left = random(0, 100) + "%";

    heart.style.fontSize = random(14, 36) + "px";

    heart.style.opacity = random(0.4, 0.9);

    heart.setAttribute("aria-hidden", "true");

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8500);

}


/* ==========================================
   18. LOAD ROMANTIC ROSES
========================================== */

async function loadFlowers() {

    flowers = [];

    for (
        let i = 1;
        i <= CONFIG.maximumFlowers;
        i++
    ) {

        const path =
            `${CONFIG.flowerFolder}/redrose (${i}).png`;

        const exists = await imageExists(path);

        if (exists) {

            flowers.push(path);

        }

    }

}


/* ==========================================
   19. FALLING ROSE ANIMATION
========================================== */

function createRose() {

    if (
        flowers.length === 0 ||
        !rosesContainer ||
        reducedMotion ||
        document.hidden
    ) {
        return;
    }

    const rose = document.createElement("img");

    rose.className = "falling-rose";

    const randomIndex =
        Math.floor(Math.random() * flowers.length);

    rose.src = flowers[randomIndex];

    rose.alt = "";

    rose.style.left = random(0, 100) + "%";

    rose.style.width = random(20, 50) + "px";

    rosesContainer.appendChild(rose);

    setTimeout(() => {

        rose.remove();

    }, 9500);

}


/* ==========================================
   20. GOLDEN GLOWING PARTICLES
========================================== */

function createGlowParticle() {

    if (
        !particlesContainer ||
        reducedMotion ||
        document.hidden
    ) {
        return;
    }

    const particle = document.createElement("span");

    particle.className = "glow-particle";

    particle.style.left = random(0, 100) + "%";

    particle.style.top = random(0, 100) + "%";

    const size = random(2, 7);

    particle.style.width = size + "px";

    particle.style.height = size + "px";

    particlesContainer.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 6500);

}


/* ==========================================
   21. FIREWORKS CANVAS
========================================== */

function resizeFireworks() {

    if (!fireworksCanvas) {
        return;
    }

    fireworksCanvas.width = window.innerWidth;

    fireworksCanvas.height = window.innerHeight;

}


window.addEventListener(
    "resize",
    resizeFireworks
);

resizeFireworks();


/* ==========================================
   22. CREATE FIREWORKS
========================================== */

function createFirework() {

    if (
        reducedMotion ||
        !ctx ||
        document.hidden
    ) {
        return;
    }

    const x = window.innerWidth * random(0.15, 0.85);

    const y = window.innerHeight * random(0.1, 0.4);

    const colors = [
        "#ff6b9d",
        "#ffb6d1",
        "#f4cf91",
        "#ffffff",
        "#ff406e"
    ];

    const color =
        colors[
            Math.floor(Math.random() * colors.length)
        ];

    for (let i = 0; i < 65; i++) {

        const angle =
            (Math.PI * 2 * i) / 65;

        const speed = random(1.5, 4.5);

        fireworkParticles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 1,

            size: random(1.5, 3.5),

            color: color

        });

    }

    if (fireworkAnimation === null) {

        animateFireworks();

    }

}


/* ==========================================
   23. ANIMATE FIREWORKS
========================================== */

function animateFireworks() {

    if (!ctx || !fireworksCanvas) {
        return;
    }

    ctx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

    fireworkParticles.forEach((particle) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.vx *= 0.99;

        particle.life -= 0.012;

        ctx.globalAlpha =
            Math.max(0, particle.life);

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    fireworkParticles =
        fireworkParticles.filter(
            (particle) => particle.life > 0
        );

    ctx.globalAlpha = 1;

    if (fireworkParticles.length > 0) {

        fireworkAnimation =
            requestAnimationFrame(animateFireworks);

    } else {

        fireworkAnimation = null;

    }

}


/* ==========================================
   24. OPEN THE POETIC LOVE LETTER
========================================== */

function openLoveLetter() {

    if (!loveLetter) {
        return;
    }

    letterIsOpen = true;

    stopSlideshow();

    loveLetter.hidden = false;

    loveLetter.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow = "hidden";

    if (closeLetterButton) {

        closeLetterButton.focus();

    }

}


/* ==========================================
   25. CLOSE THE LOVE LETTER
========================================== */

function closeLoveLetter() {

    if (!loveLetter) {
        return;
    }

    letterIsOpen = false;

    loveLetter.hidden = true;

    loveLetter.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

    startSlideshow();

    if (openLetterButton) {

        openLetterButton.focus();

    }

}


/* ==========================================
   26. CONNECT LOVE LETTER BUTTONS
========================================== */

if (openLetterButton) {

    openLetterButton.addEventListener(
        "click",
        openLoveLetter
    );

}


if (closeLetterButton) {

    closeLetterButton.addEventListener(
        "click",
        closeLoveLetter
    );

}


if (loveLetter) {

    loveLetter.addEventListener("click", (event) => {

        if (event.target === loveLetter) {

            closeLoveLetter();

        }

    });

}


/* ==========================================
   27. KEYBOARD NAVIGATION
========================================== */

document.addEventListener("keydown", (event) => {

    if (letterIsOpen) {

        if (event.key === "Escape") {

            closeLoveLetter();

        }

        return;

    }

    if (event.key === "ArrowRight") {

        showPhoto(currentImage + 1);

        startSlideshow();

    }

    if (event.key === "ArrowLeft") {

        showPhoto(currentImage - 1);

        startSlideshow();

    }

});


/* ==========================================
   28. GRAND BIRTHDAY FINALE
========================================== */

function birthdayFinale() {

    if (finaleActive) {
        return;
    }

    finaleActive = true;

    createFirework();

    if (!reducedMotion) {

        for (let i = 1; i <= 8; i++) {

            setTimeout(() => {

                createFirework();

                createRose();

                createHeart();

                createGlowParticle();

            }, i * 450);

        }

    }

    setTimeout(() => {

        finaleActive = false;

    }, 6000);

}


if (finaleButton) {

    finaleButton.addEventListener(
        "click",
        birthdayFinale
    );

}


/* ==========================================
   29. START ROMANTIC ATMOSPHERE
========================================== */

function startRomanticEffects() {

    if (reducedMotion) {
        return;
    }

    setInterval(
        createHeart,
        CONFIG.heartInterval
    );

    setInterval(
        createRose,
        CONFIG.roseInterval
    );

    setInterval(
        createGlowParticle,
        CONFIG.particleInterval
    );

    setInterval(
        createFirework,
        CONFIG.fireworkInterval
    );

}


/* ==========================================
   30. INITIALIZE THE EXPERIENCE
========================================== */

async function initializeWebsite() {

    console.log(
        "Starting Maya's birthday experience."
    );

    await loadImages();

    startSlideshow();

    startRomanticEffects();

    await loadFlowers();

    await loadSongs();

    console.log("Photos loaded:", images.length);

    console.log("Songs loaded:", songs.length);

    console.log("Roses loaded:", flowers.length);

    console.log("Birthday website ready.");

}


/* ==========================================
   31. START THE WEBSITE
========================================== */

initializeWebsite();



/* =====================================
   MAYA'S INTERACTIVE BIRTHDAY CAKE
===================================== */

(function () {

    "use strict";

    const openButton =
        document.getElementById("mayaCakeOpen");

    const closeButton =
        document.getElementById("mayaCakeClose");

    const replayButton =
        document.getElementById("mayaCakeReplay");

    const experience =
        document.getElementById("mayaCakeExperience");

    const message =
        document.getElementById("mayaCakeMessage");

    const candles =
        document.querySelectorAll(".maya-candle");

    if (!openButton || !experience) {
        return;
    }

    let extinguished = 0;


    /* =====================================
       01. OPEN THE BIRTHDAY EXPERIENCE
    ===================================== */

    openButton.addEventListener("click", function () {

        experience.hidden = false;

        openButton.hidden = true;

        closeButton.focus();

    });


    /* =====================================
       02. CLOSE THE EXPERIENCE
    ===================================== */

    closeButton.addEventListener("click", function () {

        experience.hidden = true;

        openButton.hidden = false;

        openButton.focus();

    });


    /* =====================================
       03. BLOW OUT EACH CANDLE
    ===================================== */

    candles.forEach(function (candle) {

        candle.addEventListener("click", function () {

            if (
                candle.classList.contains(
                    "maya-extinguished"
                )
            ) {
                return;
            }

            candle.classList.add(
                "maya-extinguished"
            );

            extinguished++;

            candle.disabled = true;

            const remaining =
                candles.length - extinguished;

            if (remaining > 0) {

                message.textContent =
                    remaining +
                    " candles remaining. Keep going, Maya!";

            } else {

                celebrateMaya();

            }

        });

    });


    /* =====================================
       04. GRAND BIRTHDAY CELEBRATION
    ===================================== */

    function celebrateMaya() {

        message.textContent =
            "Your wish has been made. Happy Birthday, Maya! ♥";

        replayButton.hidden = false;

        createMayaConfetti();

        if (typeof createFirework === "function") {

            for (let i = 0; i < 6; i++) {

                setTimeout(function () {

                    createFirework();

                }, i * 350);

            }

        }

    }


    /* =====================================
       05. GOLDEN CELEBRATION PARTICLES
    ===================================== */

    function createMayaConfetti() {

        const symbols = [
            "♥",
            "✦",
            "🌹",
            "✨",
            "🎉"
        ];

        for (let i = 0; i < 65; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "maya-celebration-spark";

            particle.textContent =
                symbols[
                    Math.floor(
                        Math.random() * symbols.length
                    )
                ];

            particle.style.left =
                Math.random() * 100 + "vw";

            particle.style.top = "-30px";

            particle.style.color =
                "#ffd58a";

            particle.style.animationDelay =
                Math.random() * 1.5 + "s";

            document.body.appendChild(particle);

            setTimeout(function () {

                particle.remove();

            }, 5000);

        }

    }


    /* =====================================
       06. RESET AND REPLAY
    ===================================== */

    replayButton.addEventListener("click", function () {

        extinguished = 0;

        candles.forEach(function (candle) {

            candle.classList.remove(
                "maya-extinguished"
            );

            candle.disabled = false;

        });

        message.textContent =
            "Tap each candle to blow it out.";

        replayButton.hidden = true;

    });


    /* =====================================
       07. ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            !experience.hidden
        ) {

            closeButton.click();

        }

    });

})();






/* =====================================
   MAYA'S INTERACTIVE HEART OF GOLD
===================================== */

(function () {

    "use strict";

    const heart =
        document.getElementById(
            "mayaGoldenHeart"
        );

    const effects =
        document.getElementById(
            "mayaHeartEffects"
        );

    const message =
        document.getElementById(
            "mayaHeartMessage"
        );

    if (!heart || !effects || !message) {
        return;
    }

    const messages = [

        "For You, Maya",

        "You are my golden treasure.",

        "My heart celebrates you.",

        "A thousand roses for you.",

        "You are my beautiful universe.",

        "Happy Birthday, My Queen.",

        "Yours, Fortune. ♥"

    ];

    let messageIndex = 0;


    /* =====================================
       HEART INTERACTION
    ===================================== */

    heart.addEventListener("click", function () {

        const position =
            heart.getBoundingClientRect();

        const x =
            position.left +
            position.width / 2;

        const y =
            position.top +
            position.height / 2;

        createHeartBurst(x, y);

        changeHeartMessage();

    });


    /* =====================================
       MAGICAL PARTICLE BURST
    ===================================== */

    function createHeartBurst(x, y) {

        const symbols = [

            "♥",
            "🌹",
            "✨",
            "💖",
            "✦",
            "💛"

        ];

        for (let i = 0; i < 35; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "maya-heart-particle";

            particle.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];

            const angle =
                Math.random() *
                Math.PI * 2;

            const distance =
                80 + Math.random() * 220;

            const moveX =
                Math.cos(angle) * distance;

            const moveY =
                Math.sin(angle) * distance;

            particle.style.left = x + "px";

            particle.style.top = y + "px";

            particle.style.setProperty(
                "--heart-x",
                moveX + "px"
            );

            particle.style.setProperty(
                "--heart-y",
                moveY + "px"
            );

            particle.style.fontSize =
                15 + Math.random() * 22 + "px";

            effects.appendChild(particle);

            setTimeout(function () {

                particle.remove();

            }, 2600);

        }

    }


    /* =====================================
       ROMANTIC MESSAGE
    ===================================== */

    function changeHeartMessage() {

        messageIndex++;

        if (messageIndex >= messages.length) {

            messageIndex = 0;

        }

        message.textContent =
            messages[messageIndex];

    }

})();











/* =====================================
   MAYA'S ENCHANTED BUTTERFLY BURST
===================================== */

(function () {

    "use strict";

    const button =
        document.getElementById("mayaButterfly");

    const effects =
        document.getElementById("mayaButterflyEffects");

    if (!button || !effects) {
        return;
    }

    let lastBurst = 0;

    button.addEventListener("click", function () {

        const now = Date.now();

        if (now - lastBurst < 700) {
            return;
        }

        lastBurst = now;

        const position = button.getBoundingClientRect();

        const x = position.left + position.width / 2;
        const y = position.top + position.height / 2;

        createButterflyBurst(x, y);

    });

    function createButterflyBurst(x, y) {

        const symbols = [
            "🦋",
            "🦋",
            "🦋",
            "✨",
            "🌸",
            "🌟",
            "💫",
            "🌹"
        ];

        // Expanding magical ring

        const ring = document.createElement("span");

        ring.className = "mayaButterflyRing";

        ring.style.left = x + "px";
        ring.style.top = y + "px";

        effects.appendChild(ring);

        setTimeout(function () {
            ring.remove();
        }, 1600);


        // Flying butterflies and stardust

        for (let i = 0; i < 45; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "mayaFlyingButterfly";

            particle.textContent =
                symbols[
                    Math.floor(
                        Math.random() * symbols.length
                    )
                ];

            const angle =
                Math.random() * Math.PI * 2;

            const distance =
                100 + Math.random() * 350;

            const moveX =
                Math.cos(angle) * distance;

            const moveY =
                Math.sin(angle) * distance - 80;

            particle.style.left = x + "px";
            particle.style.top = y + "px";

            particle.style.fontSize =
                16 + Math.random() * 25 + "px";

            particle.style.setProperty(
                "--fly-x",
                moveX + "px"
            );

            particle.style.setProperty(
                "--fly-y",
                moveY + "px"
            );

            effects.appendChild(particle);

            setTimeout(function () {
                particle.remove();
            }, 3100);

        }

    }

})();