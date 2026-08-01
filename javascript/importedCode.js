import { Pane } from "https://esm.sh/tweakpane@4.0.4";

const config = {
  accent: "#00FFFF",
  shadow: "#00FFFF",
  muted: false,
  theme: "dark"
};

const ctrl = new Pane({
  title: "config",
  expanded: true
});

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
const update = () => {
  audio.slide.muted = audio.accept.muted = audio.reject.muted = config.muted;
  document.documentElement.dataset.theme = config.theme;
  document.documentElement.style.setProperty("--accent", config.accent);
  document.documentElement.style.setProperty("--shadow", config.shadow);
};

const sync = (event) => {
  if (
    !document.startViewTransition ||
    event.target.controller.view.labelElement.innerText !== "theme"
  )
    return update();
  document.startViewTransition(() => update());
};

ctrl.addBinding(config, "accent");
ctrl.addBinding(config, "shadow");
ctrl.addBinding(config, "muted");
ctrl.addBinding(config, "theme", {
  label: "theme",
  options: {
    system: "system",
    light: "light",
    dark: "dark"
  }
});

ctrl.on("change", sync);
update();

const popover = document.querySelector("[popover]");
const actions = document.querySelector(".modal__actions");
const modalGlitch = document.querySelector(".modal__glitch");
// Removed this section, as this makes it so you can use keyboard key presses to traverse the button, which I do not want
// const handleKeyPress = ({ key }) => {
//   if (key === "Escape") {
//     popover.dataset.action = "Cancel";
//   } else if (key === "Enter" && !actions.matches(":focus-within")) {
//     popover.dataset.action = "Return";
//     popover.hidePopover();
//   }
// };
let glitched;
let glitchClock;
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
actions.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    popover.dataset.action = event.target.dataset.action;
  }
});
