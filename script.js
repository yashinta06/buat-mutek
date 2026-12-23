
const bgMusic = document.getElementById("bgMusic");

let typingTimer = null;
let typingStarted = false;

const birthdayMessage =
    "Hai Mutek! Selamat ulang tahun ya cantikku, semoga panjang umur, sehat selalu, dan juga dilancarkan rezeki nya karirnya dan segala urusannya. Tonton ini sampe habis ya cintah. So, enjoy your little surprise! 💗";


// OPEN SURPRISE
function openSurprise() {
    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    // Musik langsung dimainkan
    bgMusic.volume = 0.5;

    bgMusic.play().catch(error => {
        console.log("Musik menunggu interaksi pengguna:", error);
    });

    createConfetti();

    setTimeout(() => {
        document.getElementById("opening").classList.add("hidden");
        document.getElementById("birthdayPage").classList.remove("hidden");

        createHearts();
        startTyping();
    }, 1000);
}


// TYPEWRITER
function startTyping() {
    if (typingStarted) return;

    typingStarted = true;

    const element = document.getElementById("typingText");
    let index = 0;

    element.textContent = "";

    typingTimer = setInterval(() => {
        element.textContent += birthdayMessage.charAt(index);
        index++;

        if (index >= birthdayMessage.length) {
            clearInterval(typingTimer);
        }
    }, 45);
}


// LETTER
function showLetter() {
    document.getElementById("letterOverlay").classList.remove("hidden");
    createHearts();
}

function closeLetter() {
    document.getElementById("letterOverlay").classList.add("hidden");
}


// GALLERY
function showMemories() {
    document.getElementById("birthdayPage").classList.add("hidden");
    document.getElementById("memoriesPage").classList.remove("hidden");

    document.getElementById("letterOverlay").classList.add("hidden");

    createConfetti();
    createHearts();
}


// FINAL
function showFinal() {
    document.getElementById("memoriesPage").classList.add("hidden");
    document.getElementById("finalPage").classList.remove("hidden");

    createConfetti();
    createHearts();
}


// FLOATING HEARTS
function createHearts() {
    const container = document.getElementById("hearts");
    const symbols = ["💗", "💕", "♡", "🎀", "🌸"];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (5 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 11000);
    }
}


// CONFETTI
function createConfetti() {
    const container = document.getElementById("confetti-container");
    const colors = ["🎀", "💗", "🌸", "✨", "💕", "🎉"];

    for (let i = 0; i < 55; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti";
        piece.textContent =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.left = Math.random() * 100 + "%";
        piece.style.fontSize = (12 + Math.random() * 18) + "px";
        piece.style.animationDuration = (3 + Math.random() * 3) + "s";
        piece.style.animationDelay = Math.random() * 1.5 + "s";

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 7000);
    }
}


// REPLAY
function replay() {
    clearInterval(typingTimer);

    typingStarted = false;

    document.querySelectorAll("main section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById("opening").classList.remove("hidden");

    document.getElementById("letterOverlay").classList.add("hidden");

    document.getElementById("envelope").classList.remove("open");

    document.getElementById("typingText").textContent = "";

    document.getElementById("confetti-container").innerHTML = "";
    document.getElementById("hearts").innerHTML = "";

    bgMusic.pause();
    bgMusic.currentTime = 0;

   
}


// HEARTS AUTOMATIC
setInterval(createHearts, 5000);



/* ==============================
   BLOW THE CANDLE
============================== */

let candleBlown = false;

function blowCandles() {
    if (candleBlown) return;

    candleBlown = true;

    const flame = document.getElementById("flame");
    const title = document.getElementById("candleTitle");
    const button = document.getElementById("blowButton");

    // Api lilin padam
    flame.classList.add("out");

    // Ubah ucapan
    title.textContent = "YAY! Make your wishes come true! 💗";

    button.textContent = "Wish sent! ✨";
    button.disabled = true;
    button.style.opacity = "0.7";

    // Confetti meriah
    createConfetti();

    // Hati ikut bermunculan
    createHearts();

    // Tambahkan ucapan
    setTimeout(() => {
        alert("Happy Birthday, Mutek! 🎂💗 Semoga semua harapan baikmu terwujud!");
    }, 500);
}


/* ==============================
   PHOTO SLIDESHOW
============================== */

let currentSlide = 0;

function displaySlide(index) {
    const slides = document.querySelectorAll(".memory-slide");
    const dots = document.querySelectorAll(".dot");
    const counter = document.getElementById("slideCounter");

    if (slides.length === 0) return;

    // Mengulang dari awal atau akhir
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

    counter.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0");
}


// Tombol next dan previous
function changeSlide(direction) {
    displaySlide(currentSlide + direction);
}


// Pilih slide berdasarkan titik
function goToSlide(index) {
    displaySlide(index);
}


// Pastikan slide pertama tampil
displaySlide(0);

candleBlown = false;

document.getElementById("flame").classList.remove("out");

document.getElementById("candleTitle").textContent =
    "Make a wish, Mutek! ✨";

const blowButton = document.getElementById("blowButton");
blowButton.disabled = false;
blowButton.style.opacity = "1";
blowButton.textContent = "🌬️ Tiup Lilinnya!";

currentSlide = 0;
displaySlide(0);