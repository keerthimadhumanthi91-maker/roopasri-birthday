
let currentPage = 1;

function unlock() {
    const code = document.getElementById("secretCode").value;

    if (code === "0812") {
        const song = document.getElementById("birthdaySong");

        song.volume = 0.6;

        song.play().catch(() => {
            console.log("Song playback was blocked by the browser.");
        });

        nextPage(2);
    } else {
        document.getElementById("error").innerText =
            "Oops! Wrong code. Try again! 💜";
    }
}

function nextPage(pageNumber) {
    document.getElementById("page" + currentPage)
        .classList.remove("active");

    currentPage = pageNumber;

    document.getElementById("page" + currentPage)
        .classList.add("active");

    window.scrollTo(0, 0);
}

let poppedCount = 0;

function popBalloon(balloon) {
    if (balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");
    poppedCount++;

    if (poppedCount === 3) {
        document.getElementById("finalSurprise").style.display = "block";
        createConfetti();
    }
}

function createConfetti() {
    const emojis = ["🎉", "💜", "💖", "✨", "🌸", "🎊"];

    for (let i = 0; i < 50; i++) {
        const item = document.createElement("span");

        item.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = "25px";
        item.style.pointerEvents = "none";
        item.style.zIndex = "1000";

        document.body.appendChild(item);

        const duration = 3000 + Math.random() * 3000;

        item.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            {
                transform: `translateY(110vh) rotate(500deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => item.remove(), duration);
    }
}

