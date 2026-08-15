// ===============================
// CHANGE THESE SETTINGS
// ===============================

const CORRECT_PASSCODE = "0530"; // Change this to your 4-digit password

// ===============================
// PAGE / SCREEN LOGIC
// ===============================

const screens = document.querySelectorAll(".screen");
const passcodeDisplay = document.querySelectorAll("#passcode span");

let entered = "";

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ===============================
// PASSWORD KEYPAD
// ===============================

document.querySelectorAll(".keypad button").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.key;

    // Ignore * and # for this simple 4-digit password
    if (!/[0-9]/.test(key)) return;

    if (entered.length < 4) {
      entered += key;
      updatePasscode();
    }
  });
});

function updatePasscode() {
  passcodeDisplay.forEach((box, index) => {
    box.textContent = index < entered.length ? "•" : "*";
  });
}

document.getElementById("unlockBtn").addEventListener("click", () => {
  if (entered === CORRECT_PASSCODE) {
    showScreen("questionScreen");
    entered = "";
    updatePasscode();
  } else {
    showScreen("wrongScreen");
    entered = "";
    updatePasscode();
  }
});

// ===============================
// FUN "NO" BUTTON
// ===============================

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const maxX = Math.min(window.innerWidth - 130, 350);
  const maxY = Math.min(window.innerHeight - 100, 500);

  const x = Math.random() * Math.max(maxX, 100) - 50;
  const y = Math.random() * Math.max(maxY, 150) - 75;

  noBtn.style.position = "fixed";
  noBtn.style.left = `${Math.max(10, x)}px`;
  noBtn.style.top = `${Math.max(10, y)}px`;
  noBtn.style.zIndex = "20";
}

// ===============================
// HEART CONFETTI
// ===============================

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = ["♥", "💗", "💕", "💖", "🌸"][Math.floor(Math.random() * 5)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 18 + Math.random() * 25 + "px";
  heart.style.animationDuration = 2.5 + Math.random() * 2 + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

function celebrate() {
  for (let i = 0; i < 45; i++) {
    setTimeout(createHeart, i * 60);
  }

  setTimeout(() => {
    alert("Yay! 💗 Happy Rakshabandan! 💕");
  }, 700);
}

// Start with empty passcode
updatePasscode();
