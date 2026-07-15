const PASSWORD = "dushman";

const screens = [...document.querySelectorAll(".screen")];
const progressDots = document.getElementById("progressDots");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const togglePassword = document.getElementById("togglePassword");

let currentScreenIndex = 0;
let finalSequenceStarted = false;

/* ------------------------------
   PROGRESS DOTS
------------------------------ */

function buildProgressDots() {
  progressDots.innerHTML = "";

  screens.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "progress-dot";

    if (index === currentScreenIndex) {
      dot.classList.add("active");
    }

    progressDots.appendChild(dot);
  });
}

function updateProgress() {
  [...progressDots.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === currentScreenIndex);
  });

  progressDots.style.display =
    currentScreenIndex === screens.length - 1 ? "none" : "flex";
}

/* ------------------------------
   SCREEN NAVIGATION
------------------------------ */

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(id);

  if (!nextScreen) {
    console.error(`Screen with id "${id}" was not found.`);
    return;
  }

  nextScreen.classList.add("active");
  currentScreenIndex = screens.indexOf(nextScreen);

  updateProgress();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (id === "finalScreen" && !finalSequenceStarted) {
    finalSequenceStarted = true;
    createStars();
    runFinalSequence();
  }
}

buildProgressDots();

/* ------------------------------
   PASSWORD PAGE
------------------------------ */

togglePassword.addEventListener("click", () => {
  const passwordIsHidden = passwordInput.type === "password";

  passwordInput.type = passwordIsHidden ? "text" : "password";
  togglePassword.textContent = passwordIsHidden ? "🙈" : "👁";
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim().toLowerCase();

  if (enteredPassword === PASSWORD) {
    passwordError.textContent = "";
    showScreen("introScreen");
  } else {
    passwordError.textContent = "Wrong password, chaman.";

    passwordInput.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(8px)" },
        { transform: "translateX(-5px)" },
        { transform: "translateX(5px)" },
        { transform: "translateX(0)" }
      ],
      {
        duration: 380
      }
    );
  }
});

/* ------------------------------
   NEXT BUTTONS
------------------------------ */

document.querySelectorAll(".next-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const nextScreenId = button.dataset.next;

    if (nextScreenId) {
      showScreen(nextScreenId);
    }
  });
});

/* ------------------------------
   THANK-YOU ENVELOPES
------------------------------ */

const envelopes = [...document.querySelectorAll(".envelope")];
const envelopeMessage = document.getElementById("envelopeMessage");
const envelopesNext = document.getElementById("envelopesNext");

const openedEnvelopes = new Set();

envelopes.forEach((envelope, index) => {
  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    openedEnvelopes.add(index);

    envelopeMessage.innerHTML = `
      <span class="message-pin"></span>
      <p>${envelope.dataset.message}</p>
    `;

    if (openedEnvelopes.size === envelopes.length) {
      setTimeout(() => {
        envelopesNext.classList.remove("hidden");
      }, 350);
    }
  });
});

/* ------------------------------
   HOPE PAGE
------------------------------ */

const hopeItems = [...document.querySelectorAll(".hope-item")];
const hopeMessage = document.getElementById("hopeMessage");
const hopeFinal = document.getElementById("hopeFinal");
const hopeNext = document.getElementById("hopeNext");

const revealedHopeItems = new Set();

hopeItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    if (!revealedHopeItems.has(index)) {
      revealedHopeItems.add(index);

      item.classList.add("revealed");

      const icon = item.querySelector(".hope-icon");
      const label = item.querySelector(".hope-label");

      icon.textContent = item.dataset.symbol;
      label.textContent = "done";
    }

    hopeMessage.innerHTML = `
      <p>${item.dataset.line}</p>
    `;

    if (revealedHopeItems.size === hopeItems.length) {
      setTimeout(() => {
        hopeFinal.classList.remove("hidden");
        hopeNext.classList.remove("hidden");
      }, 350);
    }
  });
});

/* ------------------------------
   SPORTS ANIMATION
------------------------------ */

const playSportsButton = document.getElementById("playSports");
const f1Car = document.getElementById("f1Car");
const football = document.getElementById("football");
const cricketBall = document.getElementById("cricketBall");
const stumps = document.getElementById("stumps");
const sportsMessage = document.getElementById("sportsMessage");
const sportsNext = document.getElementById("sportsNext");

let sportsAnimationPlayed = false;

playSportsButton.addEventListener("click", () => {
  if (sportsAnimationPlayed) {
    return;
  }

  sportsAnimationPlayed = true;

  playSportsButton.disabled = true;
  playSportsButton.textContent = "Playing...";

  f1Car.classList.add("run");

  setTimeout(() => {
    football.classList.add("kick");
  }, 650);

  setTimeout(() => {
    cricketBall.classList.add("hit");
    stumps.classList.add("fall");
  }, 1250);

  setTimeout(() => {
    playSportsButton.classList.add("hidden");
    sportsMessage.classList.remove("hidden");
    sportsNext.classList.remove("hidden");
  }, 3100);
});

/* ------------------------------
   STAR BACKGROUND
------------------------------ */

function createStars() {
  const starContainer = document.getElementById("stars");

  if (!starContainer || starContainer.children.length > 0) {
    return;
  }

  const starCount = window.innerWidth < 700 ? 70 : 130;

  for (let i = 0; i < starCount; i += 1) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2.5}s`;
    star.style.animationDuration = `${1.6 + Math.random() * 2.4}s`;

    const starSize = 1 + Math.random() * 2.2;

    star.style.width = `${starSize}px`;
    star.style.height = `${starSize}px`;

    starContainer.appendChild(star);
  }
}

/* ------------------------------
   HELPER
------------------------------ */

function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

/* ------------------------------
   FINAL GOODBYE SEQUENCE
------------------------------ */

async function runFinalSequence() {
  const lines = [...document.querySelectorAll(".final-line")];
  const phaseTwo = document.querySelector(".final-phase-two");
  const goodbye = document.querySelector(".final-goodbye");
  const signature = document.querySelector(".signature");
  const shootingStar = document.querySelector(".shooting-star");

  await wait(700);

  for (const line of lines) {
    line.classList.add("show");
    await wait(1350);
  }

  await wait(1800);

  lines.forEach((line) => {
    line.style.transition = "opacity 1.2s ease";
    line.style.opacity = "0";
  });

  await wait(1400);

  phaseTwo.classList.add("show");

  await wait(4500);

  phaseTwo.style.transition = "opacity 1.4s ease";
  phaseTwo.style.opacity = "0";

  await wait(1500);

  goodbye.classList.add("show");

  await wait(3400);

  shootingStar.classList.add("go");

  await wait(2800);

  signature.classList.add("show");
                              }
