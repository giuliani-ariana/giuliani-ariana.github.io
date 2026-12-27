
/*================================================================
    FADE-IN SCROLL ANIMATION
================================================================*/

// Creates a function for scroll animations called ObserveElements().
function ObserveElements() {

    // Creates an interaction observer that detects when something is visible on the screen and saves it to 'entries'.
    const observer = new IntersectionObserver(function(entries) {

        // Loops through each observed element.
        entries.forEach(function(entry) {

            // Checks whether the entry is in the visible area of the screen.
            if (entry.isIntersecting) {

                // Uses jQuery to add the class 'visible', triggering the CSS animation.
                $(entry.target).addClass("visible");

                // Stops observing the entry it was observing, so the animation only plays once.
                observer.unobserve(entry.target);
            }
        });
    }, {

        // Visibility threshold, this animation will trigger when 20% of the element is visible.
        threshold: 0.2
    });

    // Uses jQuery to find every element with the fade-animation class and loops through them.
    $(".fade-animation").each(function() {

        // Tells the observer to watch the current element.
        observer.observe(this);
    });
}

// When the document is ready loading, run the function ObserveElements().
$(document).ready(function() {
    ObserveElements();
});