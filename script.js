console.log("JavaScript start ho gai hai!");
// alert("Hello JS");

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
const useEmailVerified = false;

if (hasAccount && useEmailVerified) {
  console.log("Direct watch krne ki access mil gayi.");
} else if (hasAccount || useEmailVerified) {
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
    tags: ["2026", "13+", "Series", "Drama", "Romance"],
    trailerUrl: "https://www.youtube.com/embed/PASTE_JO_BACHAY_ID"
  },
  {
    title: "Wednesday",
    desc: "Wednesday Addams navigates mystery and supernatural events at Nevermore Academy.",
    tags: ["2026", "13+", "Series", "Mystery", "Fantasy"],
    trailerUrl: "https://www.youtube.com/embed/Di310WS8zLk"
  },
  {
    title: "Stranger Things",
    desc: "A group of kids uncovers supernatural mysteries in their small town.",
    tags: ["2026", "13+", "Series", "Sci-Fi", "Horror"],
    trailerUrl: "https://www.youtube.com/embed/b9EkMc79ZSU"
  },
  {
    title: "Mousetrap",
    desc: "A tense thriller where danger closes in when you least expect it.",
    tags: ["2026", "13+", "Movie", "Thriller", "Mystery"],
    trailerUrl: "https://www.youtube.com/embed/PASTE_MOUSETRAP_ID"
  },
  {
    title: "Money Heist",
    desc: "A criminal mastermind leads a bold heist with a team coded by city names.",
    tags: ["2026", "13+", "Series", "Action", "Crime"],
    trailerUrl: "https://www.youtube.com/embed/_InqQJRqGW4"
  },
  {
    title: "All of Us Are Dead",
    desc: "Students fight to survive when a zombie outbreak traps a high school.",
    tags: ["2026", "13+", "Series", "Horror", "Action"],
    trailerUrl: "https://www.youtube.com/embed/IN5TD4VRcSM"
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
        tagEl.textContent = tagText;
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

if (playTrailerBtn) {
  playTrailerBtn.style.display = "inline-block";
  playTrailerBtn.addEventListener("click", function () {
    loadTrailerInModal(true);
  });
}

if (modalGetStartedBtn) {
  modalGetStartedBtn.addEventListener("click", function () {
    stopModalTrailer();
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
    stopModalTrailer();
    if (movieModal) movieModal.style.display = "none";
  });
}

if (movieModal) {
  movieModal.addEventListener("click", function (event) {
    if (event.target === movieModal) {
      stopModalTrailer();
      movieModal.style.display = "none";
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
