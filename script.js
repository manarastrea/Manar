// ---------- SCROLL REVEAL ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});



// ---------- UNLOCK CHALLENGE ----------

// The real keyword, in plain text, right here in the code.
const SECRET_KEYWORD = "DEFENDER";

// We turn it into Base64 automatically using btoa() —
// a built-in browser function that encodes text to Base64.
// This means you only ever have to edit SECRET_KEYWORD above,
// the encoded puzzle text updates itself.
const encodedMessage = btoa(SECRET_KEYWORD);

// Grab the HTML elements we need to control, by their id.
const encodedMsgEl = document.getElementById("encoded-msg");
const unlockInput = document.getElementById("unlock-input");
const unlockBtn = document.getElementById("unlock-btn");
const feedbackEl = document.getElementById("unlock-feedback");
const lockedContent = document.getElementById("locked-content");

// Display the encoded puzzle text on page load.
encodedMsgEl.textContent = encodedMessage;

// If they already solved it before (saved in this browser), unlock immediately.
if (localStorage.getItem("unlocked") === "true") {
  lockedContent.classList.remove("hidden");
  feedbackEl.textContent = "Already unlocked ✓";
  feedbackEl.className = "unlock-feedback success";
}

// This function runs every time the button is clicked.
function checkUnlock() {
  const guess = unlockInput.value.trim().toUpperCase();

  if (guess === SECRET_KEYWORD) {
    lockedContent.classList.remove("hidden");
    feedbackEl.textContent = "Access granted ✓";
    feedbackEl.className = "unlock-feedback success";
    localStorage.setItem("unlocked", "true"); // remembers for next visit
  } else {
    feedbackEl.textContent = "Access denied — incorrect keyword.";
    feedbackEl.className = "unlock-feedback error";
  }
}

// Run checkUnlock() when the button is clicked...
unlockBtn.addEventListener("click", checkUnlock);

// ...or when Enter is pressed while typing in the input.
unlockInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkUnlock();
  }
});

