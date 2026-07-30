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

// Removed the keyboard keypress to activate the button
// const submitButton = document.querySelector('[aria-label="Submit"]');
// const handleSubmit = ({ key }) => {
//   if (
//     submitButton.matches('[data-upgrading="true"]') ||
//     popover.matches(":popover-open")
//   )
//     return;
//   if (key === "u") {
//     submitButton.dataset.upgrading = true;
//     requestAnimationFrame(async () => {
//       await Promise.allSettled(
//         submitButton.getAnimations({ subtree: true }).map((a) => a.finished)
//       );
//       popover.showPopover();
//       delete submitButton.dataset.upgrading;
//     });
//   }
// };
// window.addEventListener("keydown", handleSubmit);

// PREVIOUS CODE I WROTE THEN REMOVED
  // Replaced removed section with this, which means that pressing the "Submit" button will now submit the form, 
  // and you can press the button with the mouse rather than using keyboard keys
// const submitButton = document.querySelector('[aria-label="Submit"]');
// const contactForm = document.querySelector("form");

// contactForm.addEventListener("submit", async (event) => {
  // This line prevents the email client from opening, in case I want to add more JavaScript in the future to make the email send from this form instead
  // event.preventDefault();

//   if (
//     submitButton.matches('[data-upgrading="true"]') ||
//     popover.matches(":popover-open")
//   ) {
//     return;
//   }

//   submitButton.dataset.upgrading = "true";

//   await Promise.allSettled(
//     submitButton.getAnimations({ subtree: true }).map((animation) => animation.finished)
//   );

//   popover.showPopover();

//   delete submitButton.dataset.upgrading;
// });

// REMOVE THIS IF NEW SOLUTION BELOW WORKS
// Added these two lines so the popup happens after the email is sent
// await sendEmail();
// popover.showPopover();


  // I added the below code
  // This calls the contact-form and renames it contactForm for JavaScript purposes
// const contactForm = document.getElementById("contact-form");

  // This prevents the default thing from happening when the Submit button is pressed
  // This is the first step towards making it have no seperate "Thank You" page and showing the button popup instead
// contactForm.addEventListener("submit", async (event) => {
//   event.preventDefault();

  // This part actually sends the form using fetch, and when the form is sent it makes the popup appear
//   const formData = new FormData(contactForm);

//   const response = await fetch("https://api.web3forms.com/submit", {
//     method: "POST",
//     body: formData
//   });

//   const result = await response.json();

//   if (result.success) {
//     popover.showPopover();
//     contactForm.reset();
//   } else {
//     console.error(result);
//     alert("Failed to send message.");
//   }
// });


// TEST 3

const submitButton = document.querySelector('[aria-label="Submit"]');
const contactForm = document.getElementById("contact-form");


contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (
    submitButton.matches('[data-upgrading="true"]') ||
    popover.matches(":popover-open")
  ) {
    return;
  }

  submitButton.dataset.upgrading = "true";

  await Promise.allSettled(
    submitButton.getAnimations({ subtree: true })
      .map(animation => animation.finished)
  );

  const formData = new FormData(contactForm);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  });

  const result = await response.json();

  delete submitButton.dataset.upgrading;

  if (result.success) {
    contactForm.reset();
    popover.showPopover();
  } else {
    console.error(result);
    alert("Failed to send message.");
  }
});