/* ==========================================
   MAYA'S CINEMATIC BIRTHDAY EXPERIENCE
   Romantic Interactive Engine
========================================== */

"use strict";


/* ==========================================
   01. WEBSITE CONFIGURATION
========================================== */

const CONFIG = {

    imageFolder: "images",

    musicFolder: "birthdaysong",

    slideDuration: 4000,

    transitionDuration: 1200,

    maximumImages: 500,

    maximumSongs: 100,

    musicVolume: 0.7,

    particleInterval: 650,

    petalInterval: 450,

    fireworkInterval: 4000

};


/* ==========================================
   02. HTML ELEMENTS
========================================== */

const welcome =
    document.getElementById("welcome");

const birthdayPage =
    document.getElementById("birthdayPage");

const startButton =
    document.getElementById("startButton");

const slideshow =
    document.getElementById("slideshow");

const photoCounter =
    document.getElementById("photoCounter");

const progressBar =
    document.getElementById("progressBar");

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

const songName =
    document.getElementById("songName");

const particles =
    document.getElementById("particles");

const sparkles =
    document.getElementById("sparkles");

const rosePetals =
    document.getElementById("rose-petals");

const loveLetter =
    document.getElementById("loveLetter");

const letterButton =
    document.getElementById("letterButton");

const closeLetter =
    document.getElementById("closeLetter");

const fullscreenButton =
    document.getElementById("fullscreenButton");


/* ==========================================
   03. GLOBAL VARIABLES
========================================== */

let photos = [];

let songs = [];

let currentPhoto = 0;

let currentSong = 0;

let slideshowTimer = null;

let particleTimer = null;

let petalTimer = null;

let fireworkTimer = null;

let sparkleTimer = null;

let experienceStarted = false;

let letterIsOpen = false;


/* ==========================================
   04. CHECK WHETHER AN IMAGE EXISTS
========================================== */

function checkImage(path) {

    return new Promise(resolve => {

        const image = new Image();

        image.onload = () => {

            resolve(true);

        };

        image.onerror = () => {

            resolve(false);

        };

        image.src = path;

    });

}


/* ==========================================
   05. AUTOMATIC PHOTOGRAPH DISCOVERY

   Expected filenames:

   images/maya (1).jpg
   images/maya (2).jpg
   images/maya (3).jpg
========================================== */

async function loadPhotos() {

    photos = [];

    for (
        let i = 1;
        i <= CONFIG.maximumImages;
        i++
    ) {

        const path =
            `${CONFIG.imageFolder}/maya (${i}).jpg`;

        const exists = await checkImage(path);

        if (!exists) {

            break;

        }

        photos.push(path);

    }

    createSlides();

}


/* ==========================================
   06. CREATE CINEMATIC SLIDES
========================================== */

function createSlides() {

    slideshow.innerHTML = "";

    photos.forEach((path, index) => {

        const image =
            document.createElement("img");

        image.src = path;

        image.alt =
            `Beautiful memory of Maya ${index + 1}`;

        image.className = "slide";

        image.draggable = false;

        if (index === 0) {

            image.classList.add("active");

        }

        slideshow.appendChild(image);

    });

    updatePhotoCounter();

}


/* ==========================================
   07. CINEMATIC PHOTO NAVIGATION
========================================== */

function showPhoto(index) {

    if (photos.length === 0) {

        return;

    }

    const slides =
        slideshow.querySelectorAll(".slide");

    const oldPhoto = currentPhoto;

    currentPhoto =
        (index + photos.length) % photos.length;

    if (oldPhoto === currentPhoto) {

        return;

    }

    slides.forEach(slide => {

        slide.classList.remove("active");

        slide.classList.remove("previous");

    });

    slides[oldPhoto].classList.add("previous");

    slides[currentPhoto].classList.add("active");

    updatePhotoCounter();

    resetProgressBar();

}


/* ==========================================
   08. UPDATE PHOTO COUNTER
========================================== */

function updatePhotoCounter() {

    if (photos.length === 0) {

        photoCounter.textContent = "0 / 0";

        return;

    }

    photoCounter.textContent =
        `${currentPhoto + 1} / ${photos.length}`;

}


/* ==========================================
   09. NEXT PHOTOGRAPH
========================================== */

function nextPhoto() {

    showPhoto(currentPhoto + 1);

}


/* ==========================================
   10. PREVIOUS PHOTOGRAPH
========================================== */

function previousPhoto() {

    showPhoto(currentPhoto - 1);

}


/* ==========================================
   11. AUTOMATIC SLIDESHOW
========================================== */

function startSlideshow() {

    clearInterval(slideshowTimer);

    if (photos.length <= 1) {

        return;

    }

    resetProgressBar();

    slideshowTimer = setInterval(() => {

        if (!letterIsOpen) {

            nextPhoto();

        }

    }, CONFIG.slideDuration);

}


function stopSlideshow() {

    clearInterval(slideshowTimer);

}


/* ==========================================
   12. SLIDESHOW PROGRESS BAR
========================================== */

function resetProgressBar() {

    progressBar.style.transition = "none";

    progressBar.style.width = "0%";

    void progressBar.offsetWidth;

    progressBar.style.transition =
        `width ${CONFIG.slideDuration}ms linear`;

    progressBar.style.width = "100%";

}


/* ==========================================
   13. MANUAL PHOTO BUTTONS
========================================== */

document.getElementById("nextPhoto")
    .addEventListener("click", () => {

        nextPhoto();

        startSlideshow();

    });


document.getElementById("previousPhoto")
    .addEventListener("click", () => {

        previousPhoto();

        startSlideshow();

    });


/* ==========================================
   14. AUTOMATIC MUSIC DISCOVERY

   Expected filenames:

   birthdaysong/birthday (1).mp3
   birthdaysong/birthday (2).mp3
   birthdaysong/birthday (3).mp3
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

        try {

            const response = await fetch(path, {

                method: "HEAD"

            });

            if (!response.ok) {

                break;

            }

            songs.push(path);

        } catch (error) {

            console.error(
                "Music loading error:",
                error
            );

            break;

        }

    }

    if (songs.length > 0) {

        songName.textContent = "Love Song 1";

    } else {

        songName.textContent = "No songs found";

    }

}


/* ==========================================
   15. PLAY ROMANTIC MUSIC
========================================== */

function playSong(index) {

    if (songs.length === 0) {

        songName.textContent = "No songs found";

        return;

    }

    currentSong =
        (index + songs.length) % songs.length;

    music.src = songs[currentSong];

    music.volume = CONFIG.musicVolume;

    songName.textContent =
        `Love Song ${currentSong + 1}`;

    music.play()

        .then(() => {

            musicButton.textContent = "⏸";

        })

        .catch(error => {

            musicButton.textContent = "▶";

            console.error(
                "Music playback error:",
                error
            );

        });

}


/* ==========================================
   16. PLAY AND PAUSE BUTTON
========================================== */

musicButton.addEventListener("click", () => {

    if (songs.length === 0) {

        return;

    }

    if (music.paused) {

        if (!music.getAttribute("src")) {

            playSong(currentSong);

        } else {

            music.play()

                .then(() => {

                    musicButton.textContent = "⏸";

                })

                .catch(error => {

                    console.error(error);

                });

        }

    } else {

        music.pause();

        musicButton.textContent = "▶";

    }

});


/* ==========================================
   17. NEXT SONG
========================================== */

document.getElementById("nextSong")
    .addEventListener("click", () => {

        playSong(currentSong + 1);

    });


/* ==========================================
   18. PREVIOUS SONG
========================================== */

document.getElementById("previousSong")
    .addEventListener("click", () => {

        playSong(currentSong - 1);

    });


/* ==========================================
   19. CONTINUOUS MUSIC PLAYBACK
========================================== */

music.addEventListener("ended", () => {

    playSong(currentSong + 1);

});


music.addEventListener("play", () => {

    musicButton.textContent = "⏸";

});


music.addEventListener("pause", () => {

    musicButton.textContent = "▶";

});


/* ==========================================
   20. FLOATING ROMANTIC HEARTS
========================================== */

const romanticSymbols = [

    "❤️",

    "💕",

    "💗",

    "🌹",

    "💖",

    "✨"

];


function createParticle() {

    const particle =
        document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        romanticSymbols[
            Math.floor(
                Math.random() * romanticSymbols.length
            )
        ];

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.fontSize =
        18 + Math.random() * 25 + "px";

    const duration =
        6 + Math.random() * 5;

    particle.style.animationDuration =
        duration + "s";

    particles.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, duration * 1000);

}





/* ==========================================
   21. FALLING ROSE PETALS
========================================== */





/* ==========================================
   REALISTIC ROSE ANIMATION
========================================== */

function createRosePetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    const randomNumber =
        Math.floor(Math.random() * 9) + 1;

    const imagePath =
        `flowers/redrose (${randomNumber}).png`;

    petal.style.backgroundImage =
        `url("${imagePath}")`;

    petal.style.left =
        Math.random() * 100 + "%";

    const size = 35 + Math.random() * 55;

    petal.style.width = size + "px";

    petal.style.height = size + "px";

    const duration = 7 + Math.random() * 7;

    petal.style.animationDuration =
        duration + "s";

    rosePetals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}




/* ==========================================
   22. GOLDEN SPARKLING LIGHTS
========================================== */

function createSparkle() {

    const sparkle =
        document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.left =
        Math.random() * 100 + "%";

    sparkle.style.top =
        Math.random() * 100 + "%";

    sparkle.style.animationDelay =
        Math.random() * 2 + "s";

    sparkles.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 5000);

}


/* ==========================================
   23. FIREWORKS ENGINE
========================================== */

const canvas =
    document.getElementById("fireworks");

const ctx =
    canvas.getContext("2d");

let sparks = [];

let fireworksRunning = false;

let animationFrameId = null;


/* ==========================================
   24. RESIZE FIREWORKS CANVAS
========================================== */

function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}


window.addEventListener("resize", resizeCanvas);

resizeCanvas();


/* ==========================================
   25. FIREWORKS COLOURS
========================================== */

const fireworkColours = [

    "#ff1744",

    "#ff4081",

    "#ff80ab",

    "#ffd700",

    "#fff0c2",

    "#ffffff",

    "#e91e63",

    "#ffab91"

];


/* ==========================================
   26. LAUNCH FIREWORK
========================================== */

function launchFirework() {

    const x =
        canvas.width * (0.15 + Math.random() * 0.7);

    const y =
        canvas.height * (0.1 + Math.random() * 0.35);

    const colour =
        fireworkColours[
            Math.floor(
                Math.random() * fireworkColours.length
            )
        ];

    const totalSparks = 90;

    for (let i = 0; i < totalSparks; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            1.5 + Math.random() * 5;

        sparks.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 1,

            size: 1.5 + Math.random() * 2.5,

            colour: colour,

            gravity: 0.035

        });

    }

}


/* ==========================================
   27. ANIMATE FIREWORKS
========================================== */

function animateFireworks() {

    if (!fireworksRunning) {

        return;

    }

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    sparks.forEach(spark => {

        spark.x += spark.vx;

        spark.y += spark.vy;

        spark.vy += spark.gravity;

        spark.vx *= 0.99;

        spark.vy *= 0.99;

        spark.life -= 0.012;

        ctx.globalAlpha =
            Math.max(0, spark.life);

        ctx.fillStyle = spark.colour;

        ctx.shadowBlur = 12;

        ctx.shadowColor = spark.colour;

        ctx.beginPath();

        ctx.arc(

            spark.x,

            spark.y,

            spark.size,

            0,

            Math.PI * 2

        );

        ctx.fill();

    });

    ctx.globalAlpha = 1;

    ctx.shadowBlur = 0;

    sparks = sparks.filter(spark => {

        return spark.life > 0;

    });

    animationFrameId =
        requestAnimationFrame(animateFireworks);

}


/* ==========================================
   28. START ROMANTIC EFFECTS
========================================== */

function startRomanticEffects() {

    fireworksRunning = true;

    createParticle();

    createRosePetal();

    createSparkle();

    launchFirework();

    animateFireworks();

    particleTimer = setInterval(

        createParticle,

        CONFIG.particleInterval

    );

    petalTimer = setInterval(

        createRosePetal,

        CONFIG.petalInterval

    );

    sparkleTimer = setInterval(

        createSparkle,

        300

    );

    fireworkTimer = setInterval(() => {

        launchFirework();

        setTimeout(() => {

            if (experienceStarted) {

                launchFirework();

            }

        }, 500);

    }, CONFIG.fireworkInterval);

}


/* ==========================================
   29. OPEN ROMANTIC LETTER
========================================== */

function openLoveLetter() {

    letterIsOpen = true;

    loveLetter.classList.remove("hidden");

    stopSlideshow();

    progressBar.style.transition = "none";

    closeLetter.focus();

}


/* ==========================================
   30. CLOSE ROMANTIC LETTER
========================================== */

function closeLoveLetter() {

    letterIsOpen = false;

    loveLetter.classList.add("hidden");

    startSlideshow();

    letterButton.focus();

}


letterButton.addEventListener(

    "click",

    openLoveLetter

);


closeLetter.addEventListener(

    "click",

    closeLoveLetter

);


/* ==========================================
   31. CLOSE LETTER BY CLICKING OUTSIDE
========================================== */

loveLetter.addEventListener("click", event => {

    if (event.target === loveLetter) {

        closeLoveLetter();

    }

});


/* ==========================================
   32. KEYBOARD CONTROLS
========================================== */

document.addEventListener("keydown", event => {

    if (!experienceStarted) {

        return;

    }

    if (event.key === "Escape" && letterIsOpen) {

        closeLoveLetter();

        return;

    }

    if (letterIsOpen) {

        return;

    }

    if (event.key === "ArrowRight") {

        nextPhoto();

        startSlideshow();

    }

    if (event.key === "ArrowLeft") {

        previousPhoto();

        startSlideshow();

    }

});


/* ==========================================
   33. FULLSCREEN MODE
========================================== */

fullscreenButton.addEventListener(

    "click",

    async () => {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement
                    .requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.error(
                "Fullscreen unavailable:",
                error
            );

        }

    }

);


/* ==========================================
   34. MOBILE TOUCHSCREEN SWIPING
========================================== */

let touchStartX = 0;

let touchEndX = 0;


birthdayPage.addEventListener(

    "touchstart",

    event => {

        touchStartX =
            event.changedTouches[0].screenX;

    },

    { passive: true }

);


birthdayPage.addEventListener(

    "touchend",

    event => {

        if (letterIsOpen) {

            return;

        }

        touchEndX =
            event.changedTouches[0].screenX;

        const difference =
            touchStartX - touchEndX;

        if (difference > 60) {

            nextPhoto();

            startSlideshow();

        }

        if (difference < -60) {

            previousPhoto();

            startSlideshow();

        }

    },

    { passive: true }

);


/* ==========================================
   35. OPEN THE BIRTHDAY SURPRISE
========================================== */

startButton.addEventListener(

    "click",

    () => {

        if (experienceStarted) {

            return;

        }

        experienceStarted = true;

        welcome.classList.add("hidden");

        birthdayPage.classList.remove("hidden");

        if (songs.length > 0) {

            playSong(0);

        }

        startSlideshow();

        startRomanticEffects();

        setTimeout(() => {

            launchFirework();

        }, 700);

        setTimeout(() => {

            launchFirework();

        }, 1400);

    }

);


/* ==========================================
   36. INITIALISE THE WEBSITE
========================================== */

async function initializeWebsite() {

    startButton.disabled = true;

    startButton.textContent =
        "Preparing Your Surprise...";

    await loadPhotos();

    await loadSongs();

    startButton.disabled = false;

    startButton.textContent =
        "❤️ Open Your Surprise";

    console.log(
        "Photographs loaded:",
        photos.length
    );

    console.log(
        "Songs loaded:",
        songs.length
    );

}


/* ==========================================
   37. START THE PROGRAM
========================================== */

initializeWebsite();