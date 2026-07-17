// ======================================
// LOADER
// ======================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 3000);

});

// ======================================
// MUSIC
// ======================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {

        music.play();
        musicBtn.innerHTML = "🔊";
        isPlaying = true;

    } else {

        music.pause();
        musicBtn.innerHTML = "🎵";
        isPlaying = false;

    }

});

// ======================================
// AUTO SLIDER
// ======================================

const slides = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

function showSlide(index) {

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

function nextSlide() {

    current++;

    if (current >= slides.length) {

        current = 0;

    }

    showSlide(current);

}

function prevSlide() {

    current--;

    if (current < 0) {

        current = slides.length - 1;

    }

    showSlide(current);

}

if (nextBtn) {

    nextBtn.addEventListener("click", nextSlide);

}

if (prevBtn) {

    prevBtn.addEventListener("click", prevSlide);

}

setInterval(nextSlide, 4000);

// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ======================================
// SCROLL REVEAL
// ======================================

const revealElements = document.querySelectorAll(

".timeline-card,.gallery-card,.quote-card,.open-card,.reason-card,.letter-box,.wish-container,.apology-box"

);

function reveal(){

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < trigger){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();
// ======================================
// FLOATING HEARTS GENERATOR
// ======================================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = ["❤️","💕","💖","💗","💘"][Math.floor(Math.random()*5)];

    heart.className = "floating-heart";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (20 + Math.random()*25) + "px";

    heart.style.animationDuration = (4 + Math.random()*5) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,700);

// ======================================
// MOUSE GLOW EFFECT
// ======================================

const glow = document.createElement("div");

glow.className = "cursor-glow";

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});

// ======================================
// OPEN WHEN CARDS
// ======================================

const openCards=document.querySelectorAll(".open-card");

const messages=[

"😊 I'm so happy that you're smiling. Keep shining, beautiful ❤️",

"😢 If you're sad, remember you'll never face anything alone. ❤️",

"🥺 If you miss me, just remember every memory we've shared.",

"🎂 Happy Birthday to the most wonderful person in my life ❤️",

"🌸 No matter what day it is, you'll always have a special place in my heart.",

"🌙 Sleep peacefully... tomorrow will bring more beautiful memories."

];

openCards.forEach((card,index)=>{

card.addEventListener("click",()=>{

alert(messages[index]);

});

});

// ======================================
// FINAL SURPRISE BUTTON
// ======================================

const surpriseBtn=document.getElementById("surpriseBtn");

if(surpriseBtn){

surpriseBtn.addEventListener("click",()=>{

startConfetti();

startFireworks();

alert("❤️ Happy Birthday Ridhima ❤️\n\nI hope this little surprise made you smile.\n\n— Avshesh");

});

}

// ======================================
// SIMPLE CONFETTI
// ======================================

function startConfetti(){

for(let i=0;i<120;i++){

const conf=document.createElement("div");

conf.className="confetti";

conf.style.left=Math.random()*100+"vw";

conf.style.animationDelay=(Math.random()*2)+"s";

conf.style.background=

["#ff2d75","#ff8dbb","#ffd6ea","#ffffff","#ffc107"]

[Math.floor(Math.random()*5)];

document.body.appendChild(conf);

setTimeout(()=>{

conf.remove();

},6000);

}

}

// ======================================
// ROSE PETALS
// ======================================

function createPetal(){

const petal=document.createElement("div");

petal.innerHTML="🌸";

petal.className="petal";

petal.style.left=Math.random()*100+"vw";

petal.style.fontSize=(20+Math.random()*15)+"px";

petal.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

}

setInterval(createPetal,1500);

// ======================================
// TEXT FADE EFFECT
// ======================================

const headings=document.querySelectorAll("h1,h2,h3");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

headings.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".8s";

observer.observe(item);

});
// ======================================
// FIREWORKS CANVAS
// ======================================

const canvas = document.getElementById("fireworks");
const ctx = canvas ? canvas.getContext("2d") : null;

if (canvas && ctx) {

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    let particles = [];

    class Particle {

        constructor(x, y, color) {

            this.x = x;
            this.y = y;

            this.radius = Math.random() * 3 + 2;

            this.color = color;

            this.speedX = (Math.random() - 0.5) * 8;
            this.speedY = (Math.random() - 0.5) * 8;

            this.life = 100;
        }

        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            this.speedY += 0.05;

            this.life--;
        }

        draw() {

            ctx.beginPath();

            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

            ctx.fillStyle = this.color;

            ctx.fill();

        }

    }

    function explode(x, y) {

        const colors = [
            "#ff2d75",
            "#ff5da2",
            "#ffffff",
            "#ffd6ea",
            "#ffc107"
        ];

        for (let i = 0; i < 80; i++) {

            particles.push(

                new Particle(

                    x,
                    y,

                    colors[Math.floor(Math.random() * colors.length)]

                )

            );

        }

    }

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {

            particle.update();

            particle.draw();

            if (particle.life <= 0) {

                particles.splice(index, 1);

            }

        });

        requestAnimationFrame(animateFireworks);

    }

    animateFireworks();

    function startFireworks() {

        let count = 0;

        const interval = setInterval(() => {

            explode(

                Math.random() * canvas.width,

                Math.random() * canvas.height / 2

            );

            count++;

            if (count > 12) {

                clearInterval(interval);

            }

        }, 400);

    }

    window.startFireworks = startFireworks;

}

// ======================================
// GALLERY LIGHTBOX
// ======================================

const galleryImages = document.querySelectorAll(".gallery-card img");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.92)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "999999";

        const image = document.createElement("img");

        image.src = img.src;

        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "20px";

        overlay.appendChild(image);

        overlay.onclick = () => overlay.remove();

        document.body.appendChild(overlay);

    });

});

// ======================================
// HEART BURST
// ======================================

function heartBurst() {

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "burst-heart";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";

        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 3000);

    }

}

// ======================================
// SURPRISE BUTTON EXTRA
// ======================================

if (surpriseBtn) {

    surpriseBtn.addEventListener("click", () => {

        heartBurst();

    });

}

// ======================================
// TYPING EFFECT
// ======================================

const heroTitle = document.querySelector(".hero-content h1");

if (heroTitle) {

    const originalText = heroTitle.textContent;

    heroTitle.textContent = "";

    let i = 0;

    function typeText() {

        if (i < originalText.length) {

            heroTitle.textContent += originalText.charAt(i);

            i++;

            setTimeout(typeText, 90);

        }

    }

    setTimeout(typeText, 3300);

}
// ======================================
// TWINKLING STARS
// ======================================

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * window.innerHeight + "px";

    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 5000);

}

setInterval(createStar, 400);

// ======================================
// CURSOR TRAIL
// ======================================

window.addEventListener("mousemove", (e) => {

    const trail = document.createElement("div");

    trail.className = "cursor-trail";

    trail.style.left = e.clientX + "px";
    trail.style.top = e.clientY + "px";

    document.body.appendChild(trail);

    setTimeout(() => {

        trail.remove();

    }, 800);

});

// ======================================
// NAVBAR ACTIVE LINK
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        if (scrollY >= top) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});

// ======================================
// SCROLL PROGRESS BAR
// ======================================

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressHeight =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width = progressHeight + "%";

});

// ======================================
// MUSIC VOLUME FADE
// ======================================

if (music) {

    music.volume = 0.3;

    function fadeIn() {

        let volume = 0;

        music.volume = volume;

        const interval = setInterval(() => {

            volume += 0.05;

            if (volume >= 0.3) {

                volume = 0.3;

                clearInterval(interval);

            }

            music.volume = volume;

        }, 150);

    }

    musicBtn.addEventListener("click", () => {

        if (isPlaying) {

            fadeIn();

        }

    });

}

// ======================================
// SCROLL TO TOP BUTTON
// ======================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.opacity = "1";
        topBtn.style.pointerEvents = "auto";

    } else {

        topBtn.style.opacity = "0";
        topBtn.style.pointerEvents = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ======================================
// RANDOM LOVE QUOTES
// ======================================

const quotes = [

    "You are my favorite hello and my hardest goodbye ❤️",

    "Every heartbeat reminds me of you ❤️",

    "You're the best chapter of my life 📖",

    "Forever isn't enough with you 💖",

    "My happiest place is wherever you are 🌸"

];

setInterval(() => {

    const quoteCards = document.querySelectorAll(".quote-card h2");

    if (quoteCards.length > 0) {

        const random = Math.floor(Math.random() * quotes.length);

        quoteCards[0].textContent = quotes[random];

    }

}, 6000);

// ======================================
// PARALLAX HERO
// ======================================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.style.backgroundPositionY = window.scrollY * 0.4 + "px";

    }

});
// ======================================
// GRAND FINALE
// ======================================

function grandFinale() {

    heartRain();

    if (typeof startFireworks === "function") {
        startFireworks();
    }

    startConfetti();

}

setTimeout(grandFinale, 500);

// ======================================
// HEART RAIN
// ======================================

function heartRain() {

    for (let i = 0; i < 120; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "heart-rain";

        heart.style.left = Math.random() * window.innerWidth + "px";

        heart.style.fontSize = (15 + Math.random() * 25) + "px";

        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 9000);

    }

}

// ======================================
// IMAGE FADE EFFECT
// ======================================

const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "scale(1)";

        }

    });

}, {

    threshold: .2

});

images.forEach(img => {

    img.style.opacity = "0";

    img.style.transform = "scale(.92)";

    img.style.transition = ".8s";

    imageObserver.observe(img);

});

// ======================================
// BUTTON RIPPLE EFFECT
// ======================================

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

    btn.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left = (e.clientX - rect.left) + "px";

        ripple.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// ======================================
// RANDOM BACKGROUND GLOW
// ======================================

setInterval(() => {

    document.body.style.background =
        `radial-gradient(circle at ${Math.random()*100}% ${Math.random()*100}%,
        rgba(255,45,117,.12),
        #09060d 45%)`;

}, 8000);

// ======================================
// BIRTHDAY MESSAGE
// ======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        console.log("❤️ Happy Birthday Ridhima ❤️");

        console.log("Made with love by Avshesh.");

    }, 3500);

});

// ======================================
// PERFORMANCE
// ======================================

window.addEventListener("resize", () => {

    if (canvas && ctx) {

        canvas.width = window.innerWidth;

        canvas.height = window.innerHeight;

    }

});

// ======================================
// END
// ======================================

console.log("❤️ Birthday Website Loaded Successfully ❤️");