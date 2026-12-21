console.log("JavaScript start ho gai hai!");
// alert("Hello JS");

const platform = "Netflix Clone";
let selectedLang = "English";
console.log("platform:", platform, "| Language:", selectedLang);

const showName = "Stranger Things";
let releaseYear = 2016;
let rating = 8.7;
let isTrending = true;
let isExpired = false;
let upcomingSeason;
let selectedMovie = null;

console.log("Show:", showName, "| Type:", typeof showName);
console.log("Year:", releaseYear, "| Type:", typeof releaseYear);
console.log("Trending:", isTrending, "| Type:", typeof isTrending);
console.log("upcoming:", upcomingSeason, "| Type:", typeof upcomingSeason);
console.log("selected:", selectedMovie, "| Type:", typeof selectedMovie);

// 1. Comparison Operators
const subscriptionPrice = 1200;
const userBudget = 1500;

console.log("Budget enough hai?", userBudget >= subscriptionPrice);
console.log("Exact equal?", userBudget === subscriptionPrice);

// 2. if / else Conditions
if (userBudget >= subscriptionPrice) {
  console.log("Plan activate ho sakta hai!");
} else {
  console.log("Budget kam hai, plan activate nahi ho sakta.");
}

// 3. Logical Operators
const hasAccount = true;
const isEmailVerified = false;

if (hasAccount && isEmailVerified) {
  console.log("Direct watch krne ki access mil gayi.");
} else if (hasAccount || isEmailVerified) {
  console.log("Account hai, bas verification ya check baki hai.");
} else {
  console.log("Pehle sign up karein.");
}

// 4. Loops
for (let i = 1; i <= 5; i++) {
  console.log("Episode number:", i);
}

// 5. Functions
function checkEpisode(epNumber) {
  console.log("Now playing Episode:", epNumber);
}

checkEpisode(1);
checkEpisode(4);

// 6. Arrays
const trendingShows = ["Stranger Things", "Money Heist", "Wednesday", "Dark"];

console.log("Pehla show:", trendingShows[0]);
console.log("Total shows:", trendingShows.length);

for (let i = 0; i < trendingShows.length; i++) {
  console.log("Show #" + (i + 1) + ":", trendingShows[i]);
}

// 7. DOM Selection
const mainHeading = document.querySelector("h1");
console.log("Heading element:", mainHeading);

// 8. Email Get Started Events
const getStartedBtns = document.querySelectorAll(".btn-get-started");
const emailInputs = document.querySelectorAll('input[type="email"]');
let verifiedSignupEmail = "";

getStartedBtns.forEach(function (btn, idx) {
  const inputBox = emailInputs[idx] || emailInputs[0];
  if (!btn || !inputBox) return;

  btn.addEventListener("click", function (event) {
    event.preventDefault();
    const userEmail = inputBox.value.trim();

    if (userEmail === "") {
      showStatusMessage("Please enter your Email", true, inputBox);
    } else if (!userEmail.includes("@") || !userEmail.includes(".")) {
      showStatusMessage("Please enter a valid email address", true, inputBox);
    } else {
      verifiedSignupEmail = userEmail;
      showStatusMessage("Welcome to our website, " + userEmail + "!", false, inputBox);
      openPasswordStep(userEmail);
    }
  });
});

function showStatusMessage(message, isError, targetInput) {
  const hostInput = targetInput || document.querySelector('input[type="email"]');
  if (!hostInput || !hostInput.parentElement) return;

  let msgBox = hostInput.parentElement.querySelector(".email-status-msg");
  if (!msgBox) {
    msgBox = document.createElement("p");
    msgBox.className = "email-status-msg";
    msgBox.style.marginTop = "10px";
    msgBox.style.fontWeight = "bold";
    msgBox.style.backgroundColor = "rgba(0, 0, 0, 0.75)";
    msgBox.style.padding = "8px 14px";
    msgBox.style.borderRadius = "6px";
    msgBox.style.display = "inline-block";
    hostInput.parentElement.appendChild(msgBox);
  }

  msgBox.textContent = message;
  msgBox.style.color = isError ? "#ff4d4d" : "#4ade80";
  msgBox.style.display = "inline-block";

  clearTimeout(msgBox.hideTimer);
  msgBox.hideTimer = setTimeout(function () {
    msgBox.textContent = "";
    msgBox.style.display = "none";
  }, 3000);
}

// 9. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
  const answer = item.querySelector(".faq-answer");
  const plusIcon = item.querySelector(".faq-plus");

  item.addEventListener("click", function () {
    if (answer) {
      const isHidden = answer.style.display === "none" || answer.style.display === "";
      answer.style.display = isHidden ? "block" : "none";

      if (plusIcon) {
        plusIcon.textContent = isHidden ? "x" : "+";
      }
    }
  });
});

// 10. Movie Modal (YouTube iframe embed URLs)
const moviesData = [
  {
    title: "Jo Bachay Hain Sang Samait Lo",
    desc: "A gripping drama following interconnected lives and secrets.",
    tags: ["2026", "13+", "series", "drama", "romance"],
    // Apna asli "Jo Bachay Hain Sang Samait Lo" embed link yahan lagayein
    trailerUrl: "https://www.youtube.com/embed/VIDEO_ID_JO_BACHAY"
  },
  {
    title: "Wednesday",
    desc: "Wednesday Addams navigates mystery and supernatural events at Nevermore Academy.",
    tags: ["2026", "13+", "series", "mystery", "fantasy"],
    trailerUrl: "https://www.youtube.com/embed/Di310WS8zLk"
  },
  {
    title: "Stranger Things",
    desc: "A group of kids uncovers supernatural mysteries in their small town.",
    tags: ["2026", "13+", "series", "sci-fi", "horror"],
    trailerUrl: "https://www.youtube.com/embed/b9EkMc79ZSU"
  },
  {
    title: "Mousetrap",
    desc: "A tense thriller where danger closes in when you least expect it.",
    tags: ["2026", "13+", "movie", "thriller", "mystery"],
    trailerUrl: "https://www.youtube.com/embed/IN5TD4VRcSM"
  },
  {
    title: "Money Heist",
    desc: "A criminal mastermind leads a bold heist with a team coded by city names.",
    tags: ["2026", "13+", "series", "action", "crime"],
    trailerUrl: "https://www.youtube.com/embed/_InqQJRqGW4"
  },
  {
    title: "All of Us Are Dead",
    desc: "Students fight to survive when a zombie outbreak traps a high school.",
    tags: ["2026", "13+", "series", "horror", "action"],
    // Apna asli "All of Us Are Dead" embed link yahan lagayein
    trailerUrl: "https://www.youtube.com/embed/VIDEO_ID_ALL_OF_US_ARE_DEAD"
  }
];

const trendingCards = document.querySelectorAll(".trending-card");
const movieModal = document.getElementById("movieModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTags = document.getElementById("modalTags");
const playTrailerBtn = document.getElementById("playTrailerBtn");
const modalGetStartedBtn = document.getElementById("modalGetStartedBtn");
const modalVideoFrame = document.getElementById("modal-video");

let currentTrailerURL = "";

function toEmbedUrl(url) {
  if (!url) return "";
  if (url.includes("/embed/")) return url.split("?")[0];
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return "https://www.youtube.com/embed/" + watchMatch[1];
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return "https://www.youtube.com/embed/" + shortMatch[1];
  return url;
}

function loadTrailerInModal(autoplay = true) {
  if (!modalVideoFrame || !currentTrailerURL) return;
  const params = autoplay ? "autoplay=1&mute=1&rel=0" : "rel=0";
  modalVideoFrame.src = `${currentTrailerURL}?${params}`;
  modalVideoFrame.style.display = "block";
}

function stopModalTrailer() {
  if (modalVideoFrame) {
    modalVideoFrame.src = "";
  }
}

function closeMovieModal() {
  stopModalTrailer();
  if (movieModal) {
    movieModal.style.display = "none";
  }
}

trendingCards.forEach(function (card, index) {
  if (!card || typeof card.addEventListener !== "function") return;

  card.addEventListener("click", function () {
    const selectedMovie = moviesData[index] || moviesData[0];
    if (modalTitle) modalTitle.textContent = selectedMovie.title;
    if (modalDesc) modalDesc.textContent = selectedMovie.desc;

    if (modalTags) {
      modalTags.innerHTML = "";
      const tagsList = Array.isArray(selectedMovie.tags) ? selectedMovie.tags : [];
      tagsList.forEach(function (tagText) {
        const tagEl = document.createElement("span");
        tagEl.className = "modal-tag";
        tagEl.textContent = String(tagText).toLowerCase();
        modalTags.appendChild(tagEl);
      });
    }

    currentTrailerURL = toEmbedUrl(selectedMovie.trailerUrl);
    loadTrailerInModal(true);

    if (movieModal) {
      movieModal.style.display = "flex";
    }
  });
});

// Trailer button hata diya gaya hai; sirf modalGetStartedBtn rahega
if (playTrailerBtn) {
  playTrailerBtn.style.display = "none";
  playTrailerBtn.remove();
}

if (modalGetStartedBtn) {
  modalGetStartedBtn.style.display = "inline-block";
  modalGetStartedBtn.addEventListener("click", function () {
    closeMovieModal();
    const emailInputBox = document.querySelector('input[type="email"]');
    if (emailInputBox) {
      emailInputBox.scrollIntoView({ behavior: "smooth", block: "center" });
      emailInputBox.focus();
    }
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeMovieModal);
}

if (movieModal) {
  movieModal.addEventListener("click", function (event) {
    if (event.target === movieModal) {
      closeMovieModal();
    }
  });
}

// 11. Create Account Step
function openPasswordStep(email) {
  const emailForm = document.querySelector(".email-form");
  const box = document.getElementById("createAccountBox");
  const emailText = document.getElementById("verifiedEmailText");
  if (!box || !emailText) return;

  if (emailForm) {
    emailForm.style.display = "none";
    emailForm.parentNode.insertBefore(box, emailForm.nextSibling);
  }

  emailText.textContent = "Email verification: " + email;
  box.style.display = "block";
}

const createAccountBtn = document.getElementById("createAccountBtn");
if (createAccountBtn) {
  createAccountBtn.addEventListener("click", function () {
    const passInput = document.getElementById("signupPassword");
    const statusMsg = document.getElementById("accountStatusMsg");
    const password = passInput ? passInput.value.trim() : "";

    if (!verifiedSignupEmail) {
      if (statusMsg) {
        statusMsg.style.color = "#ff6b6b";
        statusMsg.textContent = "Please enter your email first.";
      }
      return;
    }

    if (password.length < 6) {
      if (statusMsg) {
        statusMsg.style.color = "#ff6b6b";
        statusMsg.textContent = "Password must be at least 6 characters.";
      }
      return;
    }

    const users = JSON.parse(localStorage.getItem("netflixUsers") || "[]");
    const existingIdx = users.findIndex((u) => u.email === verifiedSignupEmail);
    if (existingIdx >= 0) {
      users[existingIdx].password = password;
    } else {
      users.push({ email: verifiedSignupEmail, password: password });
    }
    localStorage.setItem("netflixUsers", JSON.stringify(users));

    if (statusMsg) {
      statusMsg.style.color = "#4ade80";
      statusMsg.textContent = "Account created! You can now Sign In.";
    }
  });
}

// 12. Sticky Get Started Button
const stickyBtn = document.getElementById("stickyGetStarted");
if (stickyBtn) {
  stickyBtn.addEventListener("click", () => {
    const emailInput = document.querySelector(".email-form input[type='email'], .email-form input");
    if (emailInput) {
      emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
      emailInput.focus();
    }
  });
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("stickyGetStarted");
  if (!btn) return;
  btn.style.display = window.scrollY > 400 ? "block" : "none";
});

// 13. Sign In Popup
const signInModal = document.getElementById("signInModal");
const closeSignIn = document.getElementById("closeSignIn");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");

document.querySelectorAll("button, a").forEach((el) => {
  if (el.textContent.trim() === "Sign In" && el.id !== "loginSubmitBtn") {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      if (signInModal) signInModal.style.display = "flex";
    });
  }
});

if (closeSignIn && signInModal) {
  closeSignIn.addEventListener("click", () => {
    signInModal.style.display = "none";
  });
}

if (signInModal) {
  signInModal.addEventListener("click", (event) => {
    if (event.target === signInModal) {
      signInModal.style.display = "none";
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMovieModal();
    if (signInModal) signInModal.style.display = "none";
  }
});

if (loginSubmitBtn) {
  loginSubmitBtn.addEventListener("click", () => {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginStatusMsg");
    const users = JSON.parse(localStorage.getItem("netflixUsers") || "[]");

    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      msg.style.color = "#46d369";
      msg.textContent = "Welcome back, " + email + "!";
    } else {
      msg.style.color = "#ff6b6b";
      msg.textContent = "Wrong email or password.";
    }
  });
}

// 14. Language Sync (English / Urdu only + extra tags cleanup)
const allLangSelects = document.querySelectorAll("select");
let isSyncingLang = false;

allLangSelects.forEach((sel) => {
  // Sirf English aur Urdu options rakhein, baqi extra language tags hata dein
  Array.from(sel.options).forEach((opt) => {
    const label = (opt.value + " " + opt.textContent).toLowerCase();
    const isEn = label.includes("en") || label.includes("english");
    const isUr = label.includes("ur") || label.includes("urdu");
    if (!isEn && !isUr) {
      opt.remove();
    }
  });

  sel.addEventListener("change", () => {
    if (isSyncingLang) return;
    isSyncingLang = true;

    const val =
      sel.value.toLowerCase().includes("ur") ||
      (sel.selectedOptions[0] && sel.selectedOptions[0].textContent.toLowerCase().includes("urdu"))
        ? "ur"
        : "en";

    allLangSelects.forEach((other) => {
      if (other === sel) return;
      for (const opt of other.options) {
        const text = opt.textContent.toLowerCase();
        const match =
          opt.value.toLowerCase().includes(val) ||
          text.includes(val === "ur" ? "urdu" : "english");
        if (match) {
          other.value = opt.value;
          break;
        }
      }
    });

    const isUrdu = val === "ur";
    const heroH1 = document.querySelector("h1");
    const countryEl = document.querySelector(".nf-country");
    const captchaEl = document.querySelector(".nf-captcha");
    const stickyEl = document.getElementById("stickyGetStarted");

    if (heroH1) {
      heroH1.textContent = isUrdu
        ? "لامحدود فلمیں، ٹی وی شوز اور بہت کچھ"
        : "Unlimited movies, TV shows and more";
    }
    if (countryEl) countryEl.textContent = isUrdu ? "نیٹ فلکس پاکستان" : "Netflix Pakistan";
    if (captchaEl) {
      captchaEl.textContent = isUrdu
        ? "یہ صفحہ Google reCAPTCHA کے ذریعے محفوظ ہے تاکہ یقینی بنایا جا سکے کہ آپ روبوٹ نہیں ہیں۔"
        : "This page is protected by Google reCAPTCHA to ensure you're not a bot.";
    }
    if (stickyEl) stickyEl.textContent = isUrdu ? "شروع کریں" : "Get Started";

    isSyncingLang = false;
  });
});

// Footer ke aakhir mein kisi extra language/sub-tag ko hide/remove karein
document.querySelectorAll("footer .lang-badge, footer .extra-lang-tag, .subtitle-lang-tag").forEach((el) => {
  el.remove();
});
