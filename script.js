// ===============================
// PAGE NAVIGATION
// ===============================

const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".nextBtn");
const music = document.getElementById("bgMusic");

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextPage = button.dataset.next;

        pages.forEach(page => {
            page.classList.remove("active");
        });

        document
            .getElementById(nextPage)
            .classList.add("active");

        if (music.paused) {
            music.play().catch(() => {});
        }

    });

});

// ===============================
// FLOATING HEARTS
// ===============================

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (18 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 400);
// ===============================
// TYPEWRITER EFFECT
// ===============================

const typingElement = document.getElementById("typingText");

if (typingElement) {

    const originalText = typingElement.innerHTML;

    typingElement.innerHTML = "";

    let index = 0;

    function typeWriter() {

        if (index < originalText.length) {

            typingElement.innerHTML += originalText.charAt(index);

            index++;

            setTimeout(typeWriter, 25);

        }

    }

    document.querySelector('[data-next="page3"]')
        ?.addEventListener("click", () => {

            typingElement.innerHTML = "";

            index = 0;

            typeWriter();

        });

}

// ===============================
// GIFT BUTTON
// ===============================

const giftBox = document.getElementById("giftBox");
const confettiBtn = document.getElementById("confettiBtn");

if (giftBox) {

    giftBox.addEventListener("click", () => {

        giftBox.innerHTML = "💖";

        giftBox.style.transform = "scale(1.2)";

    });

}
// ===============================
// CONFETTI EFFECT
// ===============================

if (confettiBtn) {

    confettiBtn.addEventListener("click", () => {

        for (let i = 0; i < 80; i++) {

            const confetti = document.createElement("div");

            confetti.innerHTML = ["💖","💕","❤️","💗","✨"][Math.floor(Math.random() * 5)];

            confetti.style.position = "fixed";
            confetti.style.left = Math.random() * 100 + "vw";
            confetti.style.top = "-30px";
            confetti.style.fontSize = (18 + Math.random() * 18) + "px";
            confetti.style.pointerEvents = "none";
            confetti.style.transition = "transform 3s linear, opacity 3s linear";
            confetti.style.zIndex = "9999";

            document.body.appendChild(confetti);

            requestAnimationFrame(() => {
                confetti.style.transform =
                    `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`;
                confetti.style.opacity = "0";
            });

            setTimeout(() => {
                confetti.remove();
            }, 3000);

        }

        alert("❤️ Happy Girlfriend's Day ❤️");
    });

}
