
let currentStep = 0;
let noAttempts = 0;
let editing = false;
let declined = false;

const answers = {
    cinema: "",
    date: "",
    time: "",
    drinks: [],
    popcorn: [],
    snacks: [],
    chocolates: [],
    after: [],
    message: ""
};

const content = document.getElementById("content");
const navigation = document.getElementById("navigation");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");

const steps = [
    "invitation",
    "accepted",
    "cinema",
    "date",
    "time",
    "drinks",
    "popcorn",
    "snacks",
    "chocolates",
    "after",
    "message",
    "summary"
];

const questions = {

    drinks: {
        title: "What would you like to drink?",
        emoji: "🥤"
    },

    popcorn: {
        title: "How about some popcorn?",
        emoji: "🍿"
    },

    snacks: {
        title: "What snacks would you like?",
        emoji: "🌭"
    },

    chocolates: {
        title: "Something sweet?",
        emoji: "🍫"
    }

};

function render() {

    const step = steps[currentStep];

    content.replaceChildren();

    navigation.hidden = false;

    backBtn.hidden = false;

    nextBtn.disabled = false;

    nextBtn.textContent = editing
        ? "Save changes"
        : "Next →";

    document.getElementById("progress-bar").style.width =
        `${currentStep / (steps.length - 1) * 100}%`;

    document.getElementById("step-counter").textContent =
        `${currentStep + 1} / ${steps.length}`;

    switch (step) {

        case "invitation":
            showInvitation();
            break;

        case "accepted":
            showAccepted();
            break;

        case "cinema":
            showCinema();
            break;

        case "date":
            showChoices(
                "When are we going?",
                "📅",
                "date",
                [
                    "Sunday, December 20",
                    "Monday, December 21"
                ]
            );
            break;

        case "time":
            showChoices(
                "What time works best for you?",
                "🕒",
                "time",
                [
                    "Afternoon ☀️",
                    "Evening 🌆",
                    "Night 🌙"
                ]
            );
            break;

        case "drinks":
        case "popcorn":
        case "snacks":
        case "chocolates":

            showProducts(step);
            break;

        case "after":

            showChoices(
                "What should we do after the movie?",
                "✨",
                "after",
                [
                    "Go for dinner 🍕",
                    "Get some ice cream 🍦",
                    "Grab a coffee ☕",
                    "Go for a walk 🌙",
                    "Whatever you want 💚"
                ],
                true
            );
            break;

        case "message":
            showMessage();
            break;

        case "summary":
            showSummary();
            break;

    }
}

// Invitation


function showInvitation() {

    navigation.hidden = true;

    content.innerHTML = `
        <img
            class="poster"
            src="assets/images/doomsday.webp"
            alt="Avengers: Doomsday">

        <h1>Will you watch Avengers: Doomsday with me?</h1>

        <p class="subtitle">
            Even the end of the world
            would be better with you.
        </p>

        <div class="invitation-buttons"
             style="min-height: 200px;">

            <button id="yes-btn">Yes! 💚</button>

            <button id="no-btn">No</button>

        </div>

        <button class="decline-link" id="decline-btn">
            No, thanks. Maybe another time.
        </button>
    `;

    noAttempts = 0;

    document.getElementById("yes-btn").onclick = () => {

        celebrate();

        currentStep = 1;

        render();

    };

    const noBtn = document.getElementById("no-btn");

    const messages = [
        "Are you sure? 🥺",
        "Really sure?",
        "Are you 100% sure?",
        "But it's Avengers! 😭",
        "What about our movie date? 🍿",
        "It would be fun!",
        "In another universe, you said yes!",
        "Imagine us at the movies! 🎬",
        "The multiverse needs us!",
        "Plot twist: it's a yes! 👀",
        "We could be an amazing team!",
        "Avengers, assemble! 💚",
        "One more chance?",
        "Maybe in another timeline?",
        "Is that your final answer?"
    ];

    noBtn.onclick = () => {

        if (noAttempts >= messages.length) {

            declineInvitation();

            return;

        }

        noBtn.textContent = messages[noAttempts];

        const area = noBtn.parentElement;

        noBtn.style.position = "absolute";
        noBtn.style.maxWidth = "100%";
        noBtn.style.whiteSpace = "normal";
        noBtn.style.transition = "left 0.25s, top 0.25s";

        const maxX = Math.max(
            0,
            area.clientWidth - noBtn.offsetWidth
        );

        const maxY = Math.max(
            0,
            area.clientHeight - noBtn.offsetHeight
        );

        const minY = Math.min(70, maxY);

        const positions = [
            [maxX, maxY],
            [0, minY],
            [maxX, minY],
            [0, maxY],
            [maxX / 2, maxY],
            [maxX, (minY + maxY) / 2],
            [0, (minY + maxY) / 2]
        ];

        const [x, y] = positions[
            noAttempts % positions.length
        ];

        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;

        noAttempts++;

    };

    document.getElementById("decline-btn").onclick =
        declineInvitation;

}


function declineInvitation() {

    declined = true;

    navigation.hidden = true;

    content.innerHTML = `

        <div class="big-emoji">🥹</div>

        <h1>No worries!</h1>

        <p>
            I understand. Maybe another time.
        </p>

        <h2>Would you like to tell me why?</h2>

        <textarea
            id="decline-message"
            maxlength="2000"
            placeholder="You can be honest with me...">
        </textarea>

        <p class="subtitle">
            It's completely optional. No pressure.
        </p>

        <p class="subtitle">
            Your response will be sent to me.
        </p>

        <button id="send-decline">
            Send my answer 💌
        </button>

        <br>

        <button id="skip-decline" class="skip">
            Send without a message
        </button>

        <p id="decline-status" role="status"></p>

    `;

    document.getElementById("send-decline").onclick = () => {

        const reason = document
            .getElementById("decline-message")
            .value.trim();

        sendDecline(reason);

    };

    document.getElementById("skip-decline").onclick = () => {

        sendDecline("");

    };

}


async function sendDecline(reason) {

    const sendBtn =
        document.getElementById("send-decline");

    const skipBtn =
        document.getElementById("skip-decline");

    const status =
        document.getElementById("decline-status");

    if (sendBtn.disabled) return;

    sendBtn.disabled = true;
    skipBtn.disabled = true;

    status.textContent = "Sending your answer... 💌";

    const data = {

        _subject: "Doomsday Invitation - Declined",

        Invitation: "Declined",

        Movie: "Avengers: Doomsday",

        Response: "No",

        Reason: reason || "No reason provided"

    };

    try {

        const response = await fetch(

            "https://formspree.io/f/mrpkengb",

            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify(data)
            }

        );

        if (!response.ok) {
            throw new Error("Submission failed");
        }

        content.innerHTML = `

            <div class="big-emoji">💚</div>

            <h1>Thank you for everything!</h1>

            <p>
                Thank you for taking the time to answer.
            </p>

            <p>
                I hope we can share another
                adventure someday.
            </p>

            <img
                class="poster"
                src="assets/images/doomsday.webp"
                alt="Avengers: Doomsday">

            <p style="
                color: #8bea79;
                font-style: italic;
                font-size: 18px;
            ">
                Maybe in another timeline...
            </p>

            <p class="subtitle">
                Take care! 💚
            </p>

        `;

    } catch (error) {

        console.error(error);

        status.textContent =
            "Something went wrong. Please try again.";

        sendBtn.disabled = false;
        skipBtn.disabled = false;

    }

}


function showAccepted() {

    content.innerHTML = `
        <div class="big-emoji">💚</div>

        <h1>I knew you'd say yes!</h1>

        <p>Now, let's plan our movie date.</p>

        <p class="subtitle">
            You choose. I'll take care of the rest.
        </p>
    `;

    backBtn.hidden = true;

    nextBtn.textContent = "Let's go! →";

}

// Cinema

function showCinema() {

    content.innerHTML = `
        <div class="big-emoji">🎬</div>

        <h2>Which cinema would you prefer?</h2>

        <p class="subtitle">
            Choose our movie theater.
        </p>

        <div class="product-grid cinema-grid"
             id="items"></div>
    `;

    cinemas.forEach(cinema => {

        createProductCard(
            cinema,
            answers.cinema === cinema.name,
            () => {

                if (answers.cinema !== cinema.name) {

                    answers.cinema = cinema.name;

                    const menu = catalogs[cinema.name];

                    [
                        "drinks",
                        "popcorn",
                        "snacks",
                        "chocolates"
                    ].forEach(category => {

                        answers[category] =
                            answers[category].filter(name =>
                                menu[category].some(
                                    item => item.name === name
                                )
                            );

                    });

                }

                render();

            }
        );

    });

    nextBtn.disabled = !answers.cinema;

}

// Text choices

function showChoices(title, emoji, key, options, multiple = false) {

    content.innerHTML = `
        <div class="big-emoji">${emoji}</div>

        <h2>${title}</h2>

        <p class="subtitle">
            ${multiple
                ? "Choose as many as you like."
                : "Choose your favorite option."}
        </p>

        <div id="items" class="choice-list"></div>
    `;

    options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        const selected = multiple
            ? answers[key].includes(option)
            : answers[key] === option;

        button.classList.toggle("selected", selected);

        button.setAttribute("aria-pressed", selected);

        button.onclick = () => {

            if (multiple) {

                toggleSelection(key, option);

            } else {

                answers[key] = option;

            }

            render();

        };

        document.getElementById("items")
            .appendChild(button);

    });

    nextBtn.disabled = multiple
        ? false
        : !answers[key];

    if (multiple) addSkipButton(key);

}

// Products

function showProducts(category) {

    const question = questions[category];

    const menu = catalogs[answers.cinema];

    if (!menu) {

        currentStep = 2;

        render();

        return;

    }

    content.innerHTML = `
        <div class="big-emoji">${question.emoji}</div>

        <h2>${question.title}</h2>

        <p class="subtitle">
            Choose as many as you like.
        </p>

        <p class="subtitle">
            ${answers.cinema} · Subject to availability
        </p>

        <div id="items" class="product-grid"></div>

        <p class="selection-count">
            ${answers[category].length} selected
        </p>
    `;

    menu[category].forEach(product => {

        createProductCard(
            product,
            answers[category].includes(product.name),
            () => {

                toggleSelection(
                    category,
                    product.name
                );

                render();

            }
        );

    });

    addSkipButton(category);

}

function createProductCard(product, selected, callback) {

    const button = document.createElement("button");

    button.className = "product-card";

    button.classList.toggle("selected", selected);

    button.setAttribute("aria-pressed", selected);

    const image = document.createElement("img");

    image.src = IMAGE_PATH + product.image;

    image.alt = product.name;

    image.loading = "lazy";

    image.onerror = () => {

        image.hidden = true;

    };

    const name = document.createElement("span");

    name.textContent = product.name;

    const check = document.createElement("span");

    check.className = "check";

    check.textContent = "✓";

    button.append(image, name, check);

    button.onclick = callback;

    document.getElementById("items")
        .appendChild(button);

}

function toggleSelection(key, value) {

    const index = answers[key].indexOf(value);

    if (index >= 0) {

        answers[key].splice(index, 1);

    } else {

        answers[key].push(value);

    }

}

function addSkipButton(key) {

    const button = document.createElement("button");

    button.className = "skip";

    button.textContent = "No, thanks";

    button.onclick = () => {

        answers[key] = [];

        goNext();

    };

    content.appendChild(button);

}

// Message

function showMessage() {

    content.innerHTML = `
        <div class="big-emoji">💌</div>

        <h2>Anything else you'd like?</h2>

        <p class="subtitle">
            Leave me a little message.
        </p>

        <textarea id="message"
            placeholder="Write something..."></textarea>
    `;

    const message = document.getElementById("message");

    message.value = answers.message;

    message.oninput = () => {

        answers.message = message.value;

    };

}

// Summary

function showSummary() {

    content.innerHTML = `
        <div class="big-emoji">💚</div>

        <h1>Our Doomsday date!</h1>

        <p class="subtitle">
            Review your choices before confirming.
        </p>

        <div id="summary"></div>
    `;

    const details = [
        ["🎬 Cinema", "cinema", 2],
        ["📅 Date", "date", 3],
        ["🕒 Time", "time", 4],
        ["🥤 Drinks", "drinks", 5],
        ["🍿 Popcorn", "popcorn", 6],
        ["🌭 Snacks", "snacks", 7],
        ["🍫 Chocolates", "chocolates", 8],
        ["✨ After the movie", "after", 9],
        ["💌 Message", "message", 10]
    ];

    details.forEach(([label, key, step]) => {

        const row = document.createElement("div");

        row.className = "summary-row";

        const title = document.createElement("strong");

        title.textContent = label;

        const value = document.createElement("span");

        value.textContent = Array.isArray(answers[key])
            ? answers[key].join(", ") || "None"
            : answers[key] || "Not specified";

        const edit = document.createElement("button");

        edit.className = "edit-btn";

        edit.textContent = "Edit ✎";

        edit.onclick = () => {

            editing = true;

            currentStep = step;

            render();

        };

        row.append(title, value, edit);

        document.getElementById("summary")
            .appendChild(row);

    });

    nextBtn.textContent = "Confirm our date 💚";

}

// Navigation

function goNext() {

    if (declined) return;

    if (nextBtn.disabled) return;

    if (editing) {

        editing = false;

        currentStep = steps.length - 1;

        render();

        return;

    }

    if (currentStep === steps.length - 1) {

        finish();

        return;

    }

    currentStep++;

    render();

}

nextBtn.onclick = goNext;

backBtn.onclick = () => {

    if (editing) {

        editing = false;

        currentStep = steps.length - 1;

    } else if (currentStep > 0) {

        currentStep--;

    }

    render();

};

// Final confirmation



async function finish() {

    if (nextBtn.disabled) return;

    nextBtn.disabled = true;
    backBtn.disabled = true;

    nextBtn.textContent = "Sending... 💌";

    const data = {

        _subject: "Doomsday Invitation - Accepted 💚",

        Invitation: "Accepted",

        Movie: "Avengers: Doomsday",

        Response: "Yes",

        Cinema: answers.cinema,

        Date: answers.date,

        Time: answers.time,

        Drinks:
            answers.drinks.join(", ") || "None",

        Popcorn:
            answers.popcorn.join(", ") || "None",

        Snacks:
            answers.snacks.join(", ") || "None",

        Chocolates:
            answers.chocolates.join(", ") || "None",

        After_movie:
            answers.after.join(", ") || "None",

        Message:
            answers.message || "No message"

    };

    try {

        const response = await fetch(

            "https://formspree.io/f/mrpkengb",

            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify(data)
            }

        );

        if (!response.ok) {
            throw new Error("Submission failed");
        }

        navigation.hidden = true;

        celebrate();

        content.innerHTML = `

            <div class="big-emoji">💚</div>

            <h1>It's a Doomsday date!</h1>

            <p>
                Our mission is officially confirmed.
            </p>

            <p>
                I can't wait to watch it with you.
            </p>

            <img
                class="poster"
                src="assets/images/doomsday.webp"
                alt="Avengers: Doomsday">

            <p style="
                color: #8bea79;
                font-style: italic;
                font-size: 18px;
            ">
                Whatever it takes.
            </p>

            <p>
                See you soon! 💚
            </p>

        `;

    } catch (error) {

        console.error(error);

        nextBtn.disabled = false;
        backBtn.disabled = false;

        nextBtn.textContent = "Try again 💌";

        alert(
            "Something went wrong. Please try again."
        );

    }

}


// Celebration

function celebrate() {

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const container = document.getElementById("confetti");

    const colors = [
        "#8bea79",
        "#ffffff",
        "#3d8849",
        "#c0c0c0"
    ];

    for (let i = 0; i < 90; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 5500);

    }

}

render();
