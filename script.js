// ==========================================
// LOADER
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 3000);

});

// ==========================================
// SMOOTH SCROLL
// ==========================================

const startBtn = document.getElementById("startBtn");

if (startBtn) {

    startBtn.addEventListener("click", () => {

        document.getElementById("story").scrollIntoView({

            behavior: "smooth"

        });

    });

}

// ==========================================
// MUSIC
// ==========================================

const music = document.getElementById("bgMusic");

let isPlaying = false;

document.body.addEventListener("click", () => {

    if (!isPlaying && music) {

        music.play();

        music.volume = 0.35;

        isPlaying = true;

    }

}, { once: true });

// ==========================================
// TYPING EFFECT
// ==========================================

const heroTitle = document.querySelector(".hero-content h1");

if (heroTitle) {

    const originalText = heroTitle.textContent;

    heroTitle.textContent = "";

    let index = 0;

    function typeWriter() {

        if (index < originalText.length) {

            heroTitle.textContent += originalText.charAt(index);

            index++;

            setTimeout(typeWriter, 120);

        }

    }

    setTimeout(typeWriter, 3300);

}

// ==========================================
// FADE UP ANIMATION
// ==========================================

const fadeElements = document.querySelectorAll(

    ".timeline-card,.memory-card,.gallery-img,.letter-box,.birthday-card,.apology-box"

);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

fadeElements.forEach(element => {

    element.classList.add("fade-up");

    observer.observe(element);

});

// ==========================================
// NAVBAR BACKGROUND
// ==========================================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 100) {

        nav.style.background = "rgba(0,0,0,.65)";

        nav.style.backdropFilter = "blur(20px)";

    } else {

        nav.style.background = "rgba(255,255,255,.05)";

    }

});

// ==========================================
// PARALLAX HERO
// ==========================================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.style.backgroundPositionY =
            window.scrollY * 0.35 + "px";

    }

});
// ==========================================
// LOVE COUNTER
// ==========================================

// 👇 Yahan apni relationship ya first meeting ki date daal dena
const loveDate = new Date("2023-06-09T00:00:00");

function updateLoveCounter() {

    const now = new Date();

    const diff = now - loveDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateLoveCounter();

setInterval(updateLoveCounter,1000);

// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

}

setInterval(createHeart,700);

// ==========================================
// ROSE PETALS
// ==========================================

function createPetal(){

    const petal=document.createElement("div");

    petal.innerHTML="🌸";

    petal.className="floating-heart";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=(18+Math.random()*20)+"px";

    petal.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },10000);

}

setInterval(createPetal,1800);

// ==========================================
// RANDOM SPARKLES
// ==========================================

function sparkle(){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*window.innerWidth+"px";

    star.style.top=Math.random()*window.innerHeight+"px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },3000);

}

setInterval(sparkle,500);

// ==========================================
// HERO BUTTON EFFECT
// ==========================================

if(startBtn){

startBtn.addEventListener("mouseenter",()=>{

startBtn.style.transform="scale(1.08)";

});

startBtn.addEventListener("mouseleave",()=>{

startBtn.style.transform="scale(1)";

});

}

// ==========================================
// SURPRISE BUTTON GLOW
// ==========================================

const surpriseBtn=document.getElementById("surpriseBtn");

if(surpriseBtn){

setInterval(()=>{

surpriseBtn.animate([

{

boxShadow:"0 0 10px #ff2d75"

},

{

boxShadow:"0 0 45px #ff2d75"

},

{

boxShadow:"0 0 10px #ff2d75"

}

],{

duration:1500

});

},1700);

}

// ==========================================
// RANDOM LOVE QUOTES
// ==========================================

const quotes=[

"You are my favorite person ❤️",

"Every moment with you is beautiful 🌸",

"You complete my world 💖",

"Forever isn't enough with you ❤️",

"You are my happy place ✨"

];

let quoteIndex=0;

setInterval(()=>{

const heroText=document.querySelector(".hero-content p");

if(heroText){

heroText.textContent=quotes[quoteIndex];

quoteIndex++;

if(quoteIndex>=quotes.length){

quoteIndex=0;

}

}

},6000);
// ==========================================
// FIREWORKS ENGINE
// ==========================================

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

            this.speedX = (Math.random() - 0.5) * 10;
            this.speedY = (Math.random() - 0.5) * 10;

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
            "#ff77af",
            "#ffffff",
            "#ffd6ea",
            "#ffc107"

        ];

        for (let i = 0; i < 90; i++) {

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

        let total = 0;

        const interval = setInterval(() => {

            explode(

                Math.random() * canvas.width,

                Math.random() * canvas.height * 0.5

            );

            total++;

            if (total >= 15) {

                clearInterval(interval);

            }

        }, 350);

    }

    window.startFireworks = startFireworks;

}

// ==========================================
// GALLERY LIGHTBOX
// ==========================================

const galleryImages = document.querySelectorAll(".gallery-img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = "0";
        overlay.style.top = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.95)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "999999";

        const img = document.createElement("img");

        img.src = image.src;

        img.style.maxWidth = "90%";
        img.style.maxHeight = "90%";
        img.style.borderRadius = "20px";
        img.style.boxShadow = "0 0 50px rgba(255,45,117,.5)";

        overlay.appendChild(img);

        overlay.onclick = () => {

            overlay.remove();

        };

        document.body.appendChild(overlay);

    });

});

// ==========================================
// HEART BURST
// ==========================================

function heartBurst() {

    for (let i = 0; i < 60; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "burst-heart";

        heart.style.left = Math.random() * window.innerWidth + "px";

        heart.style.top = Math.random() * window.innerHeight + "px";

        heart.style.fontSize = (18 + Math.random() * 25) + "px";

        heart.style.animationDuration = (2 + Math.random() * 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 3000);

    }

}

// ==========================================
// CONFETTI
// ==========================================

function startConfetti() {

    for (let i = 0; i < 180; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.background = `hsl(${Math.random()*360},100%,70%)`;

        confetti.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 6000);

    }

}

// ==========================================
// SURPRISE BUTTON
// ==========================================

if (surpriseBtn) {

    surpriseBtn.addEventListener("click", () => {

        heartBurst();

        startConfetti();

        if (typeof startFireworks === "function") {

            startFireworks();

        }

        setTimeout(() => {

            alert(
`🎂 Happy Birthday Ridhima ❤️

May your smile always stay the same.

Forever Yours,
Avshesh ❤️`
            );

        }, 2500);

    });

}
// ==========================================
// TWINKLING STARS
// ==========================================

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * window.innerHeight + "px";

    star.style.animationDuration =
        (2 + Math.random() * 3) + "s";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 5000);

}

setInterval(createStar, 400);

// ==========================================
// CURSOR GLOW
// ==========================================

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

// ==========================================
// SCROLL PROGRESS BAR
// ==========================================

const progressBar = document.createElement("div");

progressBar.id = "progressBar";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML = "⬆";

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

// ==========================================
// ACTIVE NAVBAR LINK
// ==========================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        if (window.scrollY >= top) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================================
// RANDOM BACKGROUND GLOW
// ==========================================

setInterval(() => {

    document.body.style.background =

`radial-gradient(circle at ${
Math.random()*100
}% ${
Math.random()*100
}%,

rgba(255,45,117,.15),

#08060d 45%)`;

}, 9000);

// ==========================================
// HERO PARALLAX
// ==========================================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if(hero){

        hero.style.transform =
        `translateY(${window.scrollY*0.15}px)`;

    }

});

// ==========================================
// RANDOM LOVE QUOTES
// ==========================================

const loveQuotes=[

"Every heartbeat reminds me of you ❤️",

"My favorite place is beside you ❤️",

"You are my biggest blessing 🌸",

"I'll always choose you 💖",

"You make my world beautiful ✨"

];

setInterval(()=>{

const p=document.querySelector(".hero-content p");

if(p){

p.textContent=

loveQuotes[

Math.floor(Math.random()*loveQuotes.length)

];

}

},8000);

// ==========================================
// PAGE TITLE EFFECT
// ==========================================

const titles=[

"❤️ Happy Birthday Ridhima",

"💖 Forever Yours",

"🌸 Our Beautiful Story",

"🎂 Birthday Surprise"

];

let titleIndex=0;

setInterval(()=>{

document.title=titles[titleIndex];

titleIndex++;

if(titleIndex>=titles.length){

titleIndex=0;

}

},2500);
// ==========================================
// GIFT BOX FINAL SURPRISE
// ==========================================

function finalSurprise() {

    if (typeof startFireworks === "function") {

        startFireworks();

    }

    startConfetti();

    heartRain();

    createRoseShower();

}

// ==========================================
// HEART RAIN
// ==========================================

function heartRain() {

    for (let i = 0; i < 150; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.className = "heart-rain";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 9000);

    }

}

// ==========================================
// ROSE SHOWER
// ==========================================

function createRoseShower() {

    for (let i = 0; i < 120; i++) {

        const rose = document.createElement("div");

        rose.innerHTML = "🌹";

        rose.className = "heart-rain";

        rose.style.left = Math.random() * 100 + "vw";

        rose.style.fontSize =
            (18 + Math.random() * 15) + "px";

        rose.style.animationDuration =
            (5 + Math.random() * 4) + "s";

        document.body.appendChild(rose);

        setTimeout(() => {

            rose.remove();

        }, 9000);

    }

}

// ==========================================
// IMAGE FADE
// ==========================================

const images = document.querySelectorAll("img");

const imgObserver = new IntersectionObserver((entries) => {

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

    imgObserver.observe(img);

});

// ==========================================
// RIPPLE EFFECT
// ==========================================

document.querySelectorAll("button").forEach(btn => {

    btn.addEventListener("click", function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        const rect=this.getBoundingClientRect();

        ripple.style.left=
        (e.clientX-rect.left)+"px";

        ripple.style.top=
        (e.clientY-rect.top)+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

// ==========================================
// FINAL BUTTON
// ==========================================

if(surpriseBtn){

surpriseBtn.addEventListener("click",()=>{

finalSurprise();

setTimeout(()=>{

const finalCard=document.createElement("div");

finalCard.style.position="fixed";
finalCard.style.inset="0";
finalCard.style.background="rgba(0,0,0,.95)";
finalCard.style.display="flex";
finalCard.style.flexDirection="column";
finalCard.style.justifyContent="center";
finalCard.style.alignItems="center";
finalCard.style.zIndex="999999";
finalCard.style.textAlign="center";
finalCard.style.padding="30px";

finalCard.innerHTML=`

<h1 style="
font-family:Great Vibes;
font-size:80px;
color:#ff77af;
margin-bottom:20px;
">
Happy Birthday ❤️
</h1>

<h2 style="
font-size:45px;
margin-bottom:25px;
">
Ridhima
</h2>

<p style="
max-width:750px;
font-size:22px;
line-height:2;
color:white;
">

No matter what happens...

You'll always have
a special place
in my heart.

Thank you for every smile.

Thank you for every memory.

Happy Birthday ❤️

</p>

<h2 style="
margin-top:50px;
font-family:Great Vibes;
font-size:55px;
color:#ffbdd9;
">

Forever Yours,

</h2>

<h1 style="
font-family:Great Vibes;
font-size:70px;
color:#ff5da2;
">

Avshesh ❤️

</h1>

`;

document.body.appendChild(finalCard);

},2500);

});

}

// ==========================================
// PERFORMANCE
// ==========================================

window.addEventListener("resize",()=>{

if(canvas){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

});

// ==========================================
// WEBSITE READY
// ==========================================

console.clear();

console.log("%c❤️ Website Loaded Successfully ❤️",
"font-size:22px;color:#ff2d75;font-weight:bold");

console.log("%cMade with ❤️ by Avshesh",
"font-size:18px;color:#ffffff");