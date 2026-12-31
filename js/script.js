
// ======================================
// MIDNIGHT GARDEN
// ======================================

// ELEMENTS
const enterButton = document.getElementById("enterGarden");
const welcome = document.getElementById("welcome");
const gardenScene = document.getElementById("gardenScene");

const starsContainer = document.getElementById("stars");
const firefliesContainer = document.getElementById("fireflies");
const petalsContainer = document.getElementById("petals");

const flowerField = document.getElementById("flowerField");
const flowerCounter = document.getElementById("flowerCounter");

const messageOverlay = document.getElementById("messageOverlay");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const messageFlower = document.getElementById("messageFlower");

const closeMessage = document.getElementById("closeMessage");
const nextMessage = document.getElementById("nextMessage");

const finalNote = document.getElementById("finalNote");
const finalHeart = document.getElementById("finalHeart");
const heartReveal = document.getElementById("heartReveal");
const finalLetter = document.getElementById("finalLetter");

// ======================================
// BACKGROUND MUSIC
// ======================================

const backgroundMusic = new Audio("./assets/piano.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.30;

// ======================================
// CREATE STARS
// ======================================

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starsContainer.appendChild(star);
}

// ======================================
// CREATE FIREFLIES
// ======================================

for (let i = 0; i < 15; i++) {
    const firefly = document.createElement("div");
    firefly.classList.add("firefly");
    firefly.style.left = Math.random() * 100 + "%";
    firefly.style.top = Math.random() * 100 + "%";
    firefly.style.animationDelay = Math.random() * 5 + "s";
    firefliesContainer.appendChild(firefly);
}

// ======================================
// CREATE FALLING PETALS
// ======================================

for (let i = 0; i < 30; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (6 + Math.random() * 8) + "s";
    petal.style.animationDelay = Math.random() * 10 + "s";
    petalsContainer.appendChild(petal);
}

// ======================================
// FLOWER DATA - ALL 8 FLOWERS
// ======================================

const flowers = [
    {
        name: "Rose",
        emoji: "🌹",
        title: "The way I see you",
        message: "Babe, I wish you could see yourself through my eyes, even just for a moment. Maybe then you'd understand why I find you so beautiful, not just in the way you look, but in all those little things that make you who you are."
    },
    {
        name: "Lavender",
        emoji: "🪻",
        title: "My little peace",
        message: "You know what's funny, Babe? Sometimes a simple conversation with you is enough to make an exhausting day feel lighter. I don't need anything extraordinary. Sometimes, just having you around is enough."
    },
    {
        name: "Sunflower",
        emoji: "🌻",
        title: "My favourite smile",
        message: "I hope you never run out of reasons to smile. And if a day comes when you can't find one, I hope I can be one of the little reasons that brings that smile back."
    },
    {
        name: "Cherry Blossom",
        emoji: "🌸",
        title: "Our little story",
        message: "It's funny how someone can slowly become such a lovely part of your everyday thoughts. I don't know how many beautiful chapters are waiting for us, but I'd genuinely love to experience them with you."
    },
    {
        name: "Tulip",
        emoji: "🌷",
        title: "The little things",
        message: "It's not always the big things that make me adore you. It's the little details, your expressions, the way you talk, your random moods and those moments when you don't even realise how adorable you're being."
    },
    {
        name: "Daisy",
        emoji: "🌼",
        title: "A little confession",
        message: "Alright Babe, here's a confession. Sometimes I open our conversation just to see your name, even when I don't have anything particular to say. I guess you have that effect on me."
    },
    {
        name: "Special Flower",
        emoji: "❤️",
        title: "My favourite person",
        message: "Among all the people I could have crossed paths with, I'm genuinely glad our paths crossed. I don't expect every day to be perfect. I just hope we keep choosing kindness, understanding and each other through the ordinary days too."
    },
    {
        name: "Forever",
        emoji: "💗",
        title: "If I could make one wish",
        message: "Babe, if there's one thing I'd wish for, it would be to have you beside me through all the chapters of life. Not just when everything is beautiful and easy, but through the difficult days, the unexpected turns and everything in between. I don't want a love that disappears when things get hard. I want us to keep understanding each other, growing together and choosing each other, no matter what life brings. I don't know exactly what tomorrow holds, but I sincerely hope that when I picture my future, you're still there. Not just for a moment, not just for a season, but for a lifetime. I want you to be my forever, Babe. ❤️"
    }
];

// ======================================
// DISCOVERED FLOWERS
// ======================================

const discoveredFlowers = new Set();

flowerCounter.textContent =
    `0 of ${flowers.length} flowers discovered`;

// ======================================
// CREATE FLOWERS
// ======================================

flowers.forEach((flower, index) => {
    const button = document.createElement("button");

    button.classList.add("flower-button");
    button.type = "button";

    button.setAttribute(
        "aria-label",
        "Discover the " + flower.name + " message"
    );

    button.innerHTML = `
        <span class="flower-head">
            <span class="flower-petal"></span>
            <span class="flower-petal"></span>
            <span class="flower-petal"></span>
            <span class="flower-petal"></span>
            <span class="flower-petal"></span>
            <span class="flower-center"></span>
        </span>

        <span class="flower-stem"></span>
        <span class="flower-name">${flower.name}</span>
    `;

    button.addEventListener("click", () => {
        openFlowerMessage(index, button);
    });

    flowerField.appendChild(button);
});

// ======================================
// OPEN FLOWER MESSAGE
// ======================================

function openFlowerMessage(index, button) {
    const flower = flowers[index];

    discoveredFlowers.add(index);
    button.classList.add("discovered");

    messageFlower.textContent = flower.emoji;
    messageTitle.textContent = flower.title;
    messageText.textContent = flower.message;

    flowerCounter.textContent =
        `${discoveredFlowers.size} of ${flowers.length} flowers discovered`;

    messageOverlay.hidden = false;
}

// ======================================
// CLOSE FLOWER MESSAGE
// ======================================

function closePopup() {
    messageOverlay.hidden = true;

    if (
        discoveredFlowers.size === flowers.length &&
        finalNote.hidden
    ) {
        setTimeout(() => {
            gardenScene.style.display = "none";
            finalNote.hidden = false;
        }, 500);
    }
}

closeMessage.addEventListener("click", closePopup);
nextMessage.addEventListener("click", closePopup);

messageOverlay.addEventListener("click", (event) => {
    if (event.target === messageOverlay) {
        closePopup();
    }
});

// ======================================
// ENTER THE GARDEN + START MUSIC
// ======================================

enterButton.addEventListener("click", async () => {
    welcome.style.display = "none";
    gardenScene.hidden = false;

    try {
        await backgroundMusic.play();
        console.log("Background music started.");
    } catch (error) {
        console.error("Music playback failed:", error);
    }
});

// ======================================
// FINAL HEART REVEAL
// ======================================

finalHeart.addEventListener("click", () => {
    heartReveal.style.display = "none";
    finalLetter.hidden = false;
});

// ======================================
// ESCAPE KEY CLOSES MESSAGE
// ======================================

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !messageOverlay.hidden) {
        closePopup();
    }
});

// ======================================
// DEBUG CHECK
// ======================================

console.log("Total flowers:", flowers.length);
