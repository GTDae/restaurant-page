import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.querySelector("#content");
const buttons = document.querySelectorAll("nav button");

// Which function builds which tab. The key matches each button's data-tab.
const TABS = {
  home: loadHome,
  menu: loadMenu,
  contact: loadContact,
};

function showTab(name) {
  content.replaceChildren(); // wipe out whatever tab was showing
  TABS[name](content); // run the tab module to fill it again

  for (const button of buttons) {
    const isCurrent = button.dataset.tab === name;
    button.classList.toggle("current", isCurrent);
    // Tells screen readers which tab is showing.
    if (isCurrent) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => showTab(button.dataset.tab));
}

showTab("home");
