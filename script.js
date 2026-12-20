console.log("JavaScript start ho gai hai!");
//alert("Hello JS");

const platform = "Netflix Clone";
let selectedLang = "English";
console.log("platform:", platform, "| Language:", selectedLang);

const showName = "Stranger Things";
let releaseYear = 2016;
let rating = 8.7;
let isTrending = true;
let useExpired = false;
let upcomingSeason;
let selectedMovie = null;

console.log("Show:", showName, "| Type:", typeof showName);
console.log("Year:", releaseYear, "| Type:", typeof releaseYear);
console.log("Trending:", isTrending, "| Type:", typeof isTrending);
console.log("upcoming:", upcomingSeason, "| Type:", typeof upcomingSeason);
console.log("selected:", selectedMovie, "| Type:", typeof selectedMovie);

// 1 Comparison Operators
const subscriptionPrice = 1200;
const userBudget = 1500;

console.log("Budget enough hai?", userBudget >= subscriptionPrice);
console.log("Exact equal?", userBudget === subscriptionPrice);

// 2 if / else Conditions (Faisla lena)
if (userBudget >= subscriptionPrice) {
  console.log("Plan activate ho sakta hai!");
} else {
  console.log("Budget kam hai, plan activate nahi ho sakta.");
}

// 3 Logical Operators (&& aur || )
const hasAccount = true;
const useEmailVerified = false;

if (hasAccount && useEmailVerified) {
  console.log("Direct watch krne ki access mil gayi.");
} else if (hasAccount || useEmailVerified) {
  console.log("Account hai, bas verification ya check baki hai.");
} else {
  console.log("Pehle sign up karein.");
}

// 4 Loops (aik he kam ko baar baar chalana)
for (let i = 1; i <= 5; i++) {
  console.log("Episode number:", i);
}

// 5 Functions (aik he logic ko baar baar use krna)
function checkEpisode(epNumber) {
  console.log("Now playing Episode:", epNumber);
}

checkEpisode(1);
checkEpisode(4);

// 6 Arrays (items ki list rakhna)
const trendingShows = ["Stranger Things", "Money Heist", "Wednesday", "Dark"];

console.log("Pehla show:", trendingShows[0]);
console.log("Total shows:", trendingShows.length);

for (let i = 0; i < trendingShows.length; i++) {
  console.log("Show #" + (i + 1) + ":", trendingShows[i]);
}

// 7 DOM Selection (HTML elements ko pakarna)
const mainHeading = document.querySelector("h1");
console.log("Heading element:", mainHeading);

// 8 DOM Manipulation (Text badalna)
//if(mainHeading) {

// 9 Events (button click pr reaction)
const getStartedBtns = document.querySelectorAll(".btn-get-started");
const emailInputs = document.querySelectorAll('input[type="email"]');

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

// 10 FAQ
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

// 11. Movie Modal (YouTube Trailers)
const moviesData = [
  {
    title: "Jo Bachay Hain Sang Smait Lo",
    desc: "A gripping drama following interconnected lives and secrets.",
    tags: ["2026", "13+", "Series", "Drama", "Romance"],
    videoUrl: "https://www.youtube.com/embed/HGY8x0qy0aI?autoplay=1&rel=0"
  },
  {
    title: "Wednesday",
    desc: "Wednesday Addams navigates mystery and supernatural events at Nevermore Academy.",
    tags: ["2026", "13+", "Series", "Mystery", "Fantasy"],
    videoUrl: "https://www.youtube.com/embed/03u4xyj0TH4?autoplay=1&rel=0"
  },
  {
    title: "Stranger Things",
    desc: "A group of kids uncovers supernatural mysteries in their small town.",
    tags: ["2026", "13+", "Series", "Sci-Fi", "Horror"],
    videoUrl: "https://www.youtube.com/embed/PssKpzB0Ah0?autoplay=1&rel=0"
  },
  {
    title: "Mousetrap",
    desc: "A tense thriller where danger closes in when you least expect it.",
    tags: ["2026", "13+", "Movie", "Thriller", "Mystery"],
    videoUrl: "https://www.youtube.com/embed/MOUSTRAP_VIDEO_ID?autoplay=1&rel=0"
  },
  {
    title: "Money Heist",
    desc: "A criminal mastermind leads a bold heist with a team coded by city names.",
    tags: ["2026", "13+", "Series", "Action", "Crime"],
    videoUrl: "https://www.youtube.com/embed/_InqQJRqGW4?autoplay=1&rel=0"
  },
  {
    title: "All of Us Are Dead",
    desc: "Students fight to survive when a zombie outbreak traps a high school.",
    tags: ["2026", "13+", "Series", "Horror", "Action"],
    videoUrl: "https://www.youtube.com/embed/IN5TD4VRcSM?autoplay=1&rel=0"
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
const modalVideo = document.getElementById("modalVideo");

let currentVideoURL = "";

// Helper: YouTube iframe banane/chalane ke liye (index.html badalne ki zaroorat nahi)
function showTrailer(url) {
  if (!url) return;
  let iframe = document.getElementById("modalTrailerIframe");
  if (!iframe && modalVideo && modalVideo.parentNode) {
    modalVideo.style.display = "none";
    iframe = document.createElement("iframe");
    iframe.id = "modalTrailerIframe";
    iframe.style.width = "100%";
    iframe.style.height = "315px";
    iframe.style.border = "none";
    iframe.style.borderRadius = "8px";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    modalVideo.parentNode.insertBefore(iframe, modalVideo);
  }
  if (iframe) {
    iframe.src = url;
    iframe.style.display = "block";
  }
}

function stopTrailer() {
  const iframe = document.getElementById("modalTrailerIframe");
  if (iframe) {
    iframe.src = "";
    iframe.style.display = "none";
  }
  if (modalVideo) modalVideo.pause();
}

trendingCards.forEach(function (card, index) {
  if (!card || typeof card.addEventListener !== "function") return;

  card.addEventListener("click", function () {
    const selectedMovie = moviesData[index] || moviesData[0];
    if (modalTitle) modalTitle.textContent = selectedMovie.title;
    if (modalTags) {
      modalTags.innerHTML = "";
      const tagsList = Array.isArray(selectedMovie.tags) ? selectedMovie.tags : [];
      tagsList.forEach(function (tagText) {
        const tagEl = document.createElement("span");
        tagEl.className = "modal-tag";
        tagEl.textContent = tagText;
        modalTags.appendChild(tagEl);
      });
    }
    if (modalDesc) modalDesc.textContent = selectedMovie.desc;
    currentVideoURL = selectedMovie.videoUrl;

    showTrailer(currentVideoURL);

    if (movieModal) {
      movieModal.style.display = "flex";
    }
  });
});

if (playTrailerBtn) {
  playTrailerBtn.addEventListener("click", function () {
    showTrailer(currentVideoURL);
  });
}

if (modalGetStartedBtn) {
  modalGetStartedBtn.addEventListener("click", function () {
    stopTrailer();
    if (movieModal) movieModal.style.display = "none";
    const emailInputBox = document.querySelector('input[type="email"]');
    if (emailInputBox) {
      emailInputBox.scrollIntoView({ behavior: "smooth", block: "center" });
      emailInputBox.focus();
    }
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", function () {
    stopTrailer();
    if (movieModal) movieModal.style.display = "none";
  });
}

// 12. 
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

// 13. last btn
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
  const stickyBtn = document.getElementById("stickyGetStarted");
  if (!stickyBtn) return;

  stickyBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

// 14. language change hona
const langSelect = document.querySelector(".nf-lang");
const countryText = document.querySelector(".nf-country");
const captchaText = document.querySelector(".nf-captcha");
const stickyActionBtn = document.getElementById("stickyGetStarted");

if (langSelect) {
  langSelect.addEventListener("change", () => {
    const isUrdu = langSelect.value === "ur";

    if (countryText) {
      countryText.textContent = isUrdu ? "نیٹ فلکس پاکستان" : "Netflix Pakistan";
    }
    if (captchaText) {
      captchaText.textContent = isUrdu
        ? "یہ صفحہ Google reCAPTCHA کے ذریعے محفوظ ہے تاکہ یقینی بنایا جا سکے کہ آپ روبوٹ نہیں ہیں۔"
        : "This page is protected by Google reCAPTCHA to ensure you're not a bot.";
    }
    if (stickyActionBtn) {
      stickyActionBtn.textContent = isUrdu ? "شروع کریں" : "Get Started";
    }
  });
}

// 15. Sign In popup 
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

const allLangSelects = document.querySelectorAll("select");
let isSyncingLang = false;

allLangSelects.forEach((sel) => {
  sel.addEventListener("change", () => {
    if (isSyncingLang) return;
    isSyncingLang = true;

    const val = sel.value.toLowerCase().includes("ur") ||
      (sel.selectedOptions[0] && sel.selectedOptions[0].textContent.toLowerCase().includes("urdu"))
      ? "ur"
      : "en";

    allLangSelects.forEach((other) => {
      if (other === sel) return;
      for (const opt of other.options) {
        const text = opt.textContent.toLowerCase();
        const match = opt.value.toLowerCase().includes(val) || text.includes(val === "ur" ? "urdu" : "english");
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
      heroH1.textContent = isUrdu ? "لامحدود فلمیں، ٹی وی شوز اور بہت کچھ" : "Unlimited movies, TV shows and more";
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
