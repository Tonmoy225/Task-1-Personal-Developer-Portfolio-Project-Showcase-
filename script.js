const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeIcon.textContent = theme === "light" ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  try { localStorage.setItem("tonmoy-theme", theme); } catch (_) {}
}

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("tonmoy-theme") || "dark"; } catch (_) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const projectDetails = {
  fixmate: {
    title: "Fixmate",
    description: "A practical web development project. Explore the linked client repository for the current implementation, source code and setup instructions.",
    stack: ["React", "JavaScript", "Frontend"],
    url: "https://github.com/Tonmoy225/Fixmate-client"
  },
  ecohand: {
    title: "Eco-Hand",
    description: "A full-stack project built with the Next.js App Router, Tailwind CSS, a Node.js/Express API, MongoDB Atlas, authentication and Cloudinary media storage.",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Cloudinary"],
    url: "https://github.com/Tonmoy225/Eco-hand-website"
  },
  foodash: {
    title: "Foodash",
    description: "A food-focused web project. Visit the repository to review the source code, current features and implementation details.",
    stack: ["Web Development", "JavaScript", "UI"],
    url: "https://github.com/Tonmoy225/foodash"
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalStack = document.getElementById("modalStack");
const modalLink = document.getElementById("modalLink");

document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalStack.replaceChildren(...project.stack.map(item => {
      const tag = document.createElement("span");
      tag.textContent = item;
      return tag;
    }));
    modalLink.href = project.url;
    modal.showModal();
  });
});

document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.open) modal.close();
});

document.getElementById("year").textContent = new Date().getFullYear();
