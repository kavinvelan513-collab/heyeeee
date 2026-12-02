
/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const unwrapBtn = document.getElementById("unwrapBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

const firstScreen = document.getElementById("firstScreen");
const animationScreen = document.getElementById("animationScreen");
const animationNextBtn = document.getElementById("animationNextBtn");

const interactiveScreen = document.getElementById("interactiveScreen");

const memoriesScreen = document.getElementById("memoriesScreen");
const memoriesNextBtn = document.getElementById("memoriesNextBtn");

const surpriseScreen = document.getElementById("surpriseScreen");
const blowBtn = document.getElementById("blowBtn");

const birthdayScreen = document.getElementById("birthdayScreen");
const openLetterBtn = document.getElementById("openLetterBtn");

const letterScreen = document.getElementById("letterScreen");
const closeGiftBtn = document.getElementById("closeGiftBtn");

const typingText = document.getElementById("typingText");
const typingText2 = document.getElementById("typingText2");


/* =====================================
   2. SCREEN DISPLAY HELPER
===================================== */

function showScreen(screen) {

    const screens = [
        firstScreen,
        animationScreen,
        interactiveScreen,
        memoriesScreen,
        surpriseScreen,
        birthdayScreen,
        letterScreen
    ];

    screens.forEach(function (item) {

        if (item) {
            item.classList.add("hidden");
            item.classList.remove("show");
            item.style.display = "none";
        }

    });

    if (screen) {

        screen.classList.remove("hidden");
        screen.style.display = "";

        setTimeout(function () {
            screen.classList.add("show");
        }, 50);

    }

}


/* =====================================
   3. UNWRAP → A LITTLE SURPRISE
===================================== */

unwrapBtn.addEventListener("click", function () {

    birthdayMusic.volume = 0.7;

    birthdayMusic.play().catch(function (error) {
        console.log("Music playback needs user interaction:", error);
    });

    showScreen(animationScreen);

});


/* =====================================
   4. A LITTLE SURPRISE → CUPID
===================================== */

animationNextBtn.addEventListener("click", function () {

    showScreen(interactiveScreen);

});


/* =====================================
   5. CUPID ANIMATION → MEMORIES
===================================== */

window.addEventListener("message", function (event) {

    if (event.data === "interactiveGiftNext") {

        showScreen(memoriesScreen);

    }

});


/* =====================================
   6. MEMORIES → MAKE A WISH
===================================== */

memoriesNextBtn.addEventListener("click", function () {

    showScreen(surpriseScreen);

});



/* =====================================
   7. MAKE A WISH — PREMIUM INTERACTION
===================================== */

blowBtn.addEventListener("click", function () {

    const flame = document.querySelector(".flame");

    blowBtn.innerText = "Your wish is on its way... ❤️";
    blowBtn.disabled = true;

    if (flame) {
        flame.classList.add("flame-blow");
    }

    setTimeout(function () {

        if (flame) {
            flame.style.display = "none";
        }

        createWishConfetti();

    }, 700);

    setTimeout(function () {

        showScreen(birthdayScreen);

    }, 5000);

});


/* =====================================
   8. OPEN FINAL LETTER
===================================== */

openLetterBtn.addEventListener("click", function () {

    showScreen(letterScreen);

    startTyping();

});


/* =====================================
   9. ORIGINAL LETTER MESSAGES
===================================== */

const message1 =
    "Hey unnathan ,enna pakkura intha gift ahh unakaga tha na uruvakine ,unaku intha gift pudikumnu namburen enaku terinja knowledge ahh vachu create panniruken so ethachu kora irunthuna mannichiru pahh !";

const message2 =
    "Anyway , Many more happy returns of the day. Eppovum happy ahh irukano sariyaa,etha nanachum kavala padatha unnoda lifela paka vendiyathu enno naraya iruku so ella movement um nalla enjoy pannu.unaku yarum illanu nanaikatha na unakaga eppovum irupen sariya";


/* =====================================
   10. TYPING ANIMATION
===================================== */

function typeMessage(element, message, callback) {

    let index = 0;

    element.textContent = "";
    element.classList.add("typing");

    function typeCharacter() {

        if (index < message.length) {

            element.textContent += message.charAt(index);
            index++;

            setTimeout(typeCharacter, 45);

        } else {

            element.classList.remove("typing");

            if (callback) {
                callback();
            }

        }

    }

    typeCharacter();

}

/* =====================================
   10.1 START LETTER TYPING
===================================== */

function startTyping() {

    typingText.textContent = "";
    typingText2.textContent = "";

    typingText.style.opacity = "0";
    typingText2.style.opacity = "0";

    setTimeout(function () {

        typingText.style.opacity = "1";

        typeMessage(
            typingText,
            message1,
            function () {

                setTimeout(function () {

                    typingText2.style.opacity = "1";

                    typeMessage(
                        typingText2,
                        message2
                    );

                }, 800);

            }
        );

    }, 500);

}

/* =====================================
   11. WISH CONFETTI
===================================== */

function createWishConfetti() {

    const container = document.getElementById("wishConfetti");

    container.innerHTML = "";

    const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#c77dff",
        "#ffffff"
    ];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("wish-piece");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 5 + "s";

        piece.style.width =
            (6 + Math.random() * 7) + "px";

        piece.style.height =
            (10 + Math.random() * 12) + "px";

        container.appendChild(piece);

    }

}


/* =====================================
   12. CLOSE GIFT
===================================== */

closeGiftBtn.addEventListener("click", function () {

    const letterContent = document.querySelector(".letter-content");

    letterContent.innerHTML = `
        <div class="envelope">💖</div>

        <h2>Thank You...! 💖</h2>

        <p class="letter-text">
            Hope this little surprise made your day special...
        </p>

        <p class="letter-ending">
            Keep smiling always! ✨
        </p>
    `;

    birthdayMusic.pause();

});

/* =====================================
   PHOTO SLIDESHOW
===================================== */

const photos = [
    "media/photos/photo.jpg",
    "media/photos/photo1.jpg",
    "media/photos/photo2.jpg",
    "media/photos/photo3.jpg",
    "media/photos/photo4.jpg",
    "media/photos/photo5.jpg",
    "media/photos/photo6.jpg"
];

let currentPhoto = 0;

const slideshowImage = document.getElementById("slideshowImage");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const photoCounter = document.getElementById("photoCounter");

function showPhoto(index) {

    currentPhoto = (index + photos.length) % photos.length;

    slideshowImage.style.opacity = "0";

    photoCounter.textContent =
        (currentPhoto + 1) + " / " + photos.length;

    const imagePath = photos[currentPhoto];

    slideshowImage.onload = function () {
        slideshowImage.style.opacity = "1";
    };

    slideshowImage.onerror = function () {
        console.error("Image failed to load:", imagePath);
        slideshowImage.style.opacity = "1";
    };

    slideshowImage.src = imagePath;

    if (slideshowImage.complete && slideshowImage.naturalWidth > 0) {
        slideshowImage.style.opacity = "1";
    }
}

nextPhoto.addEventListener("click", function () {
    showPhoto(currentPhoto + 1);
});

prevPhoto.addEventListener("click", function () {
    showPhoto(currentPhoto - 1);
});

showPhoto(0);

/* =====================================
   FLOATING WISH SPARKLES
===================================== */

const wishScreen = document.getElementById("surpriseScreen");

function createWishSparkles() {

    if (!wishScreen || wishScreen.dataset.sparklesCreated) return;

    wishScreen.dataset.sparklesCreated = "true";

    for (let i = 0; i < 25; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "wish-sparkle";
        sparkle.textContent = "✦";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.animationDelay = Math.random() * 5 + "s";
        sparkle.style.animationDuration = (3 + Math.random() * 4) + "s";

        wishScreen.appendChild(sparkle);
    }
}

createWishSparkles();

// VIDEO SLIDESHOW

const memoryVideo = document.getElementById("memoryVideo");
const prevVideo = document.getElementById("prevVideo");
const nextVideo = document.getElementById("nextVideo");
const videoCounter = document.getElementById("videoCounter");

const videoList = [
    "media/videos/video1.mp4?v=20261202-2",
    "media/videos/video2.mp4?v=20261202-2",
    "media/videos/video3.mp4?v=20261202-2",
    "media/videos/video4.mp4?v=20261202-2"
];

let currentVideo = 0;



function changeVideo(index) {

    currentVideo = (index + videoList.length) % videoList.length;

    memoryVideo.pause();
    memoryVideo.src = videoList[currentVideo];
    memoryVideo.load();

    videoCounter.textContent =
        `${currentVideo + 1} / ${videoList.length}`;
}



nextVideo.addEventListener("click", () => {
    changeVideo(currentVideo + 1);
});

prevVideo.addEventListener("click", () => {
    changeVideo(currentVideo - 1);
});
memoryVideo.addEventListener("waiting", () => {
    console.log("VIDEO BUFFERING");
});

memoryVideo.addEventListener("stalled", () => {
    console.log("VIDEO STALLED");
});

memoryVideo.addEventListener("error", () => {
    console.log("VIDEO ERROR:", memoryVideo.error);
});

memoryVideo.addEventListener("playing", () => {
    console.log("VIDEO PLAYING");
});

memoryVideo.addEventListener("play", () => {
    document.body.classList.add("video-playing");
});

memoryVideo.addEventListener("pause", () => {
    document.body.classList.remove("video-playing");
});

memoryVideo.addEventListener("ended", () => {
    document.body.classList.remove("video-playing");
});