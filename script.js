
let currentStep = 0;
let attempts = 0;

const answers = {
    movie: "Avengers: Doomsday",
    date: "",
    time: "",
    drink: "",
    snack: "",
    after: "",
    message: ""
};

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const buttonArea = document.getElementById("button-area");

const noMessages = [
    "Are you sure?",
    "Really?",
    "Think again!",
    "Last chance!"
];

// Move the No button
noBtn.addEventListener("click", () => {

    if (attempts >= noMessages.length) {
        document.getElementById("declined").hidden = false;
        buttonArea.hidden = true;
        buttonArea.style.display = "none";
        return;
    }

    noBtn.textContent = noMessages[attempts];

    noBtn.style.position = "absolute";

    const maxX = buttonArea.clientWidth - noBtn.offsetWidth;
    const maxY = buttonArea.clientHeight - noBtn.offsetHeight;

    const x = attempts % 2 === 0 ? maxX : 0;
    const y = maxY;

    noBtn.style.left = `${Math.max(0, x)}px`;
    noBtn.style.top = `${Math.max(0, y)}px`;

    attempts++;

});

// Accept invitation
yesBtn.addEventListener("click", () => {
    celebrate();
    nextStep();
});

// Navigate between questions
function nextStep() {

    document
        .getElementById(`step-${currentStep}`)
        .classList.remove("active");

    currentStep++;

    document
        .getElementById(`step-${currentStep}`)
        .classList.add("active");

    document.getElementById("progress-bar").style.width =
        `${(currentStep / 8) * 100}%`;

}

// Save each answer
function choose(key, value, button) {

    answers[key] = value;

    button.classList.add("selected");

    button.closest(".step")
        .querySelectorAll("button")
        .forEach(btn => btn.disabled = true);

    setTimeout(nextStep, 300);

}

// Generate the final summary
function finish() {

    answers.message = document.getElementById("message").value;

    const summary = document.getElementById("summary");

    const details = [
        ["🎬 Movie", answers.movie],
        ["📅 Date", answers.date],
        ["🕒 Time", answers.time],
        ["🥤 Drink", answers.drink],
        ["🍿 Snacks", answers.snack],
        ["✨ After the movie", answers.after],
        ["💌 Message", answers.message || "No message"]
    ];

    summary.replaceChildren();

    details.forEach(([label, value]) => {

        const row = document.createElement("p");
        const title = document.createElement("strong");

        title.textContent = label + ": ";

        row.append(title, document.createTextNode(value));
        summary.appendChild(row);

    });

    console.log("Date confirmed:", answers);

    nextStep();
    celebrate();

}

// Green confetti animation
function celebrate() {

    const container = document.getElementById("confetti");

    const colors = [
        "#82df65",
        "#ffffff",
        "#387d45",
        "#c0c0c0",
        "#d4ffba"
    ];

    for (let i = 0; i < 90; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.animationDuration =
            2 + Math.random() * 3 + "s";

        particle.style.animationDelay =
            Math.random() * 0.8 + "s";

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 6000);

    }

}
