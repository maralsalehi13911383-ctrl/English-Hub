
const pageInfo = {
  dashboard: {
    title: "Dashboard",
    description: "Your English learning journey starts here.",
    icon: "⌂"
  },
  speaking: {
    title: "Speaking",
    description: "Practice English conversations and improve your fluency.",
    icon: "◉"
  },
  grammar: {
    title: "Grammar",
    description: "Learn English grammar step by step.",
    icon: "▤"
  },
  vocabulary: {
    title: "Vocabulary",
    description: "Discover new words and build your vocabulary.",
    icon: "✧"
  },
  reading: {
    title: "Reading",
    description: "Improve your reading and comprehension skills.",
    icon: "▥"
  },
  listening: {
    title: "Listening",
    description: "Train your ears with English listening exercises.",
    icon: "♫"
  },
  writing: {
    title: "Writing",
    description: "Practice writing and improve your English texts.",
    icon: "✎"
  },
  tests: {
    title: "Tests & Exams",
    description: "Check your knowledge with English tests.",
    icon: "▣"
  },
  progress: {
    title: "My Progress",
    description: "Track your learning journey and achievements.",
    icon: "◷"
  },
  profile: {
    title: "My Profile",
    description: "Manage your personal learning space.",
    icon: "◎"
  },
  placement: {
    title: "Placement Test",
    description: "Discover your current English level from A1 to C2.",
    icon: "✦"
  }
};

const heading = document.getElementById("page-heading");
const section = document.getElementById("current-section");
const welcome = document.querySelector(".welcome-section");
const stats = document.querySelector(".stats-grid");
const content = document.querySelector(".content-grid");

// Save the original dashboard before changing its content.
const dashboardContent = content.innerHTML;

function openPage(pageName) {
  const page = pageInfo[pageName];

  if (!page) return;

  heading.textContent = page.title;
  section.textContent = page.title.toUpperCase();

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  if (pageName === "dashboard") {
    content.innerHTML = dashboardContent;
    welcome.style.display = "";
    stats.style.display = "";
    content.style.display = "";
    return;
  }

  welcome.style.display = "none";
  stats.style.display = "none";
  content.style.display = "";

  content.innerHTML = `
    <div class="main-panel">
      <div class="section-heading">
        <div>
          <span class="eyebrow">ENGLISH HUB / LEARNING</span>
          <h2>${page.icon} ${page.title}</h2>
        </div>
      </div>

      <div class="placement-card">
        <h3>${page.title}</h3>
        <p>${page.description}</p>
        <p style="margin-top:15px">
          This learning section is being prepared.
          More lessons and activities will be added here.
        </p>
      </div>
    </div>
  `;
}

// Handle menu clicks.
document.querySelector(".navigation").addEventListener("click", event => {
  const link = event.target.closest("[data-page]");

  if (!link) return;

  event.preventDefault();
  openPage(link.dataset.page);
});

// Handle learning cards and placement test.
// Event delegation keeps these buttons working after dashboard restoration.
content.addEventListener("click", event => {
  const button = event.target.closest("[data-open]");

  if (!button) return;

  openPage(button.dataset.open);
});

console.log("English Hub is ready!");
