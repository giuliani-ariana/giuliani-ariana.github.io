// ===============================================================
//    CODE ATTRIBUTION
// ===============================================================

  // Submit button adapted from Jhey Tompkins
  // Project Name: CyberPopover 2025
  // Author: Jhey Tompkins
  // Source: https://codepen.io/jh3y/pen/yyNWGNG
  // Date Retrieved: August 3, 2026 


// Importing the external library
import { Pane } from "https://esm.sh/tweakpane@4.0.4";

// Creating the config (allows users to change the theme of the page, colors
// of the button, and whether or not audio is played)
const config = {
  accent: "#00FFFF",
  shadow: "#00FFFF",
  muted: false,
  theme: "dark"
};

// Creating the control panel, I've disabled this as I do not want a control pannel.
// const ctrl = new Pane({
//   title: "config",
//   expanded: true
// });

// Importing audio
const audio = {
  slide: new Audio(
    "https://cdn.freesound.org/previews/367/367997_6512973-lq.mp3" 
  ), 
  accept: new Audio(
    "https://cdn.freesound.org/previews/220/220166_4100837-lq.mp3"
  ), 
  reject: new Audio(
    "https://cdn.freesound.org/previews/657/657950_6142149-lq.mp3"
  ) 
};

// Update function (applies the users config settings by updating the audio mute status,
// page theme, and CSS variables for colors)
// const update = () => {
//   audio.slide.muted = audio.accept.muted = audio.reject.muted = config.muted;
//   document.documentElement.dataset.theme = config.theme;
//   document.documentElement.style.setProperty("--accent", config.accent);
//   document.documentElement.style.setProperty("--shadow", config.shadow);
// }; 

// Sync function (runs whenever a config setting changes and updates the webpage)
// const sync = (event) => {
//   if (
//     !document.startViewTransition ||
//     event.target.controller.view.labelElement.innerText !== "theme"
//   )
//     return update();
//   document.startViewTransition(() => update());
// };

// Interactive config controls using Tweakpane interface (external library)
// ctrl.addBinding(config, "accent");
// ctrl.addBinding(config, "shadow");
// ctrl.addBinding(config, "muted");
// ctrl.addBinding(config, "theme", {
//   label: "theme",
//   options: {
//     system: "system",
//     light: "light",
//     dark: "dark"
//   }
// });

// Runs sync() function
// ctrl.on("change", sync);
// update();

// Uses a CSS selector to select matching HTML elements on the webpage
const popover = document.querySelector("[popover]");
const actions = document.querySelector(".modal__actions");
const modalGlitch = document.querySelector(".modal__glitch");

// Contact form submission
const form = document.querySelector("#contact-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      popover.showPopover();
      form.reset();
    } else {
      alert("Your message could not be sent. Please try again. If this continues, please email me at graphic.design.form.7@gmail.com.");
    }

  } catch (error) {
    alert("Something went wrong. Please try again. If this continues, please email me at graphic.design.form.7@gmail.com.");
  }
});

// Removed this section, as this makes it so you can use keyboard key presses to traverse the button, which I do not want

// const handleKeyPress = ({ key }) => {
//   if (key === "Escape") {
//     popover.dataset.action = "Cancel";
//   } else if (key === "Enter" && !actions.matches(":focus-within")) {
//     popover.dataset.action = "Return";
//     popover.hidePopover();
//   }
// };

// Creates glitch variables
let glitched;
let glitchClock;

// Glitch timeout and animation
const kickOff = () => {
  glitchClock = setTimeout(
    () => {
      modalGlitch.style.setProperty("animation-name", "glitch");
      requestAnimationFrame(async () => {
        await Promise.allSettled(
          modalGlitch.getAnimations().map((a) => a.finished)
        );
        glitched = true;
        modalGlitch.style.removeProperty("animation-name");
        kickOff();
      });
    },
    !glitched ? 1_500 : Math.random() * 10_000 + 2_000
  );
};

// Popover events with event listener
popover.addEventListener("toggle", async (event) => {
  if (event.newState === "open") {
    setTimeout(() => {
      audio.slide.currentTime = 0;
      audio.slide.play();
    }, 200);
    // window.addEventListener("keydown", handleKeyPress);
    kickOff();
  } else {
    if (glitchClock !== undefined) clearTimeout(glitchClock);
    if (!config.muted) {
      audio[
        popover.dataset.action === "Return" ? "accept" : "reject"
      ].currentTime = 0;
      audio[popover.dataset.action === "Return" ? "accept" : "reject"].play();
    }
    glitched = false;
    await Promise.allSettled(popover.getAnimations().map((a) => a.finished));
    // window.removeEventListener("keydown", handleKeyPress);
    delete popover.dataset.action;
  }
});

// Button click event listener
actions.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    popover.dataset.action = event.target.dataset.action;
  }
});

console.log(jQuery);