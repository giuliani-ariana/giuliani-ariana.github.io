
/*================================================================
    TYPING ANIMATION
================================================================*/

// If the user has set their motion preferences to reduced, it will make the const reducedMotion = true.
// Otherwise, it will be false.
const reducedMotion = (window.matchMedia("(prefers-reduced-motion: reduce)").matches)

// If the user does not prefer reduced motion, trigger the animation.
if (reducedMotion == false) {

    // Type the first name.
    const firstName = new Typed("#first-name", {
        startDelay: 100,
        strings: ["ariana"],
        typeSpeed: 100,
        showCursor: true,

        // Once the first name is finished, trigger the function that types the last name.
        onComplete: function() {

            // Delete the cursor from the first name. Since it is two seperate words, the cursor will continue flashing
            // behind the first name endlessly, this removes it. The new typed.js instance below will create a new one.
            document.querySelector(".typed-cursor").style.display = "none";

            const lastName = new Typed("#last-name", {
                startDelay: 100,
                strings: ["giuliani"],
                typeSpeed: 100,
                showCursor: true,
            });

            // Creates a new CSS class for the second typing cursor used (the one used for last name),
            // so it can have a different color.
            document.querySelectorAll(".typed-cursor")[1].classList.add("last-name-cursor");

        }

    });

}