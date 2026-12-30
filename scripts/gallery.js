/*================================================================
    PROJECTS INFORMATION
================================================================*/

// Creating the object with the projects information.
const projects = [
    {
        id: 1,
        title: "My First Project, Long Project Title",
        category: "Game Design",
        thumbnail: "images/galleryImages/test-thumbnail-1.png",
        images: [
            "images/galleryImages/test-image-1.png",
            "images/galleryImages/test-image-2.png",
            "images/galleryImages/test-image-3.png"
        ],
        description: "A description of my project.",
        startDate: "2022-01-15",
        endDate: "2026-03-20"
    },
    {
        id: 2,
        title: "My Second Project",
        category: "User Interface",
        thumbnail: "images/galleryImages/test-thumbnail-2.png",
        images: [
            "images/galleryImages/test-image-1.png",
            "images/galleryImages/test-image-1.png",
        ],
        description: "Another project description.",
        startDate: "2025-04-01",
        endDate: "2025-05-15"
    },
    {
        id: 3,
        title: "My Third Project",
        category: "Graphic Design",
        thumbnail: "images/galleryImages/test-thumbnail-3.png",
        images: [
            "images/galleryImages/test-image-3.png"
        ],
        description: "A description of my project.",
        startDate: "2024-01-15",
        endDate: "2024-03-20"
    },
    {
        id: 4,
        title: "My Fourth Project",
        category: "Web Design",
        thumbnail: "images/galleryImages/test-thumbnail-4.png",
        images: [
            "images/galleryImages/test-image-2.png"
        ],
        description: "A description of my project.",
        startDate: "2026-01-15",
        endDate: "2026-03-20"
    },
    {
        id: 5,
        title: "My New Project",
        category: "Graphic Design",
        thumbnail: "images/galleryImages/test-thumbnail-5.png",
        images: [
            "images/galleryImages/test-image-2.png"
        ],
        description: "A description of my project.",
        startDate: "2026-01-15",
        endDate: "2026-03-20"
    }
];

/*================================================================
    DISPLAY PROJECTS
================================================================*/

// This gets the HTML element 'gallery' and stores it in the constant variable 'gallery'.
const gallery = document.getElementById("gallery");

// This function displays the projects and generates each card based on the project objects.
function DisplayProjects(projectList) {
    gallery.innerHTML = "";

    // Loop through each project.
     for (let i = 0; i < projectList.length; i++) {
        let project = projectList[i];
        let card = document.createElement("div");
        
        // Makes the project cards editable with CSS using the class 'project-card'.
        card.classList.add("project-card");

        // Adds the class fade-animation, which makes it fade in when it is on screen.
        card.classList.add("fade-animation");

        // Adds the ID from the project object to the card.
        card.dataset.id = project.id;

        // Adds information from the 'project' object to the card.
        // End date is sliced, so only the last four numbers (the year) is visible.
        card.innerHTML = `
            <div class="project-thumbnail">
                <img src="${project.thumbnail}" alt="${project.title}">
                <h3 class="project-title">${project.title}</h3>
            </div>
            <div class="project-info">
                <p class="project-category">${project.category}</p>
                <p class="project-date">${project.endDate.slice(0, 4)}</p>
            </div>
        `;

        // Adds a 'click' event listener.
        card.addEventListener("click", function() {

            // Gets the project ID that was stored earlier, converts it to a number, and stores it in 'projectID'.
            let projectId = Number(card.dataset.id);

            // Calls the 'OpenProject()' function which will show the expanded view, using the current project's ID.
            OpenProject(projectId);

        });

        // Add the new card to the gallery.
        gallery.appendChild(card);

        // Makes it so the newly created cards are observed, which is required for 'fadeAnimation' to work.
        // Otherwise, if they are not observed, the cards do not show up when filters are selected.
        ObserveElements();

    }
}

/*================================================================
    FILTER PROJECTS
================================================================*/

// This function filters the projects by category.
function FilterProjects(category) {

    // Creates a blank array for the projects matching the filters to go in.
    let filteredProjects = [];

    // If the visitor selects 'All', it will show every project.
    if (category === "All") {
        filteredProjects = projects;
    }

    // If the visitor selects a category, the projects in that category will be added
    // to the end of the 'filteredProjects' array.
    else {
        for (let i = 0; i < projects.length; i++) {
            if (projects[i].category === category) {
                filteredProjects.push(projects[i]);
            }
        }
    }

    // Display the filtered projects using the 'DisplayProjects()' function.
    DisplayProjects(filteredProjects);
}


// This part is to figure out which filter the visitor clicked on to filter projects.

// This finds all the HTML elements with the ID 'filters' and then finds all buttons within it.
const filterButtons = document.querySelectorAll("#filters button");

// Loops through every button
for (let i = 0; i < filterButtons.length; i++) {

    // For each button, see if the visitor is clicking on it.
    filterButtons[i].addEventListener("click", function() {

        // If the visitor is clicking on it, then the new temporary 
        // variable 'category' is set to the category that was clicked on.
        let category = filterButtons[i].dataset.category;

        // Remove the active class from every button, so that only one button can be selected at a time.
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }

        // Add the active class to the clicked button, this is for CSS styling purposes
        // so that a style can be applied to the actively selected button.
        filterButtons[i].classList.add("active");

        // Run the function 'FilterProjects()' with the category that was clicked on.
        FilterProjects(category);

    });
}

/*================================================================
    OPEN PROJECT
================================================================*/

// Function that will open the expanded view of a project.
function OpenProject(projectId) {

    // Declaring the existence of the variable 'selectedProject'.
    let selectedProject;

    // Loop through the projects, find the project with the correct ID.
    for (let i = 0; i < projects.length; i++) {
        if (projects[i].id === projectId) {
            selectedProject = projects[i];
            break;
        }
    }

    // Creates a variable called slides which is an empty string; this will be used later to make the image carousel.
    let slides = "";

    // For loop that repeats for each image in the image array of the selected project.
    for (let i = 0; i < selectedProject.images.length; i++) {

        // Adds to the 'slides' variable using the += operator to append.
        // Creates a div element with the class 'swiper-slide', which will tell Swiper that it is an individual carousel slide,
        // and adds the image to the div.
        slides += `
            <div class="swiper-slide">
                <img src="${selectedProject.images[i]}" alt="${selectedProject.title}">
            </div>
        `;
    }

    // Finds the HTML elements where project information will be inserted.
    const projectInfo = document.getElementById("project-info");
    const projectContent = document.getElementById("project-content");

    // Adds the category and date.
    projectInfo.innerHTML = `
        <p>${selectedProject.category}</p>
        <p class="project-date">${selectedProject.startDate.slice(0, 4)} - ${selectedProject.endDate.slice(0, 4)}</p>
    `;

    // Adds the title, description, and project images.
    // It adds the image carousel using the Swiper library, using the string declared above.
    // The carousel has previous and next buttons, and the dots on the bottom (called 'pagination').
    projectContent.innerHTML = `
        <h2>${selectedProject.title}</h2>

        <div class="swiper">
            <div class="swiper-wrapper">
                ${slides}
            </div>

            <div class="swiper-button-prev"></div>
            <div class="swiper-button-next"></div>

            <div class="swiper-pagination"></div>

        </div>
        <p>${selectedProject.description}</p>
    `;

    // Creates a new Swiper carousel for the div with the class "swiper".
    // It will loop from the last image back to the first.
    const swiper = new Swiper(".swiper", {
        loop: true,

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        a11y: {
            prevSlideMessage: "View previous project image",
            nextSlideMessage: "View next project image"
        }
    });

    // Hides the gallery, shows the expanded view.
    gallery.hidden = true;

    // For the selected element's expanded view, removes the 'hidden'attribute
    // (making it visible), hides it using 'hide' so that the animation can reveal
    // it, and fades it in.
    $("#expanded-view").removeAttr("hidden").hide().fadeIn(250);
}

/*================================================================
    CLOSE PROJECT
================================================================*/

// Function to close a project in the expanded view.
function CloseProject() {

    // Selects the HTML element with the ID 'expanded-view' using jQuery,
    // fades the element out, and calls a function after the fade out finishes.
    $("#expanded-view").fadeOut(250, function() {

        // Selects the expanded view element with 'this' and using jQuery, adds
        // the 'hidden' attribute (hides the expanded view element essentially).
        $(this).attr("hidden", true);

        // Shows the gallery.
        gallery.hidden = false;
    });
}

// Gets the location of the close project button.
const closeButton = document.getElementById("close-project");

// When the close project button is clicked, runs the 'CloseProject()' function.
closeButton.addEventListener("click", function() {
    CloseProject();
});

// In expanded view, if the user clicks outside of the card, it closes the project.
// This works because 'expanded view' actually refers to the whole expanded view area
// (the whole screen when expanded view is open), and inside of the card counts as 'project details',
// not 'expanded view', thus clicking inside the card doesn't close it.
$("#expanded-view").on("click", function(event) {

    // Checks the target of the click. If it is the expanded view area also known as the whole screen
    // other than the card (which is project details), it runs the function CloseProject() and closes
    // the card.
    if (event.target === this) {
        CloseProject();
    }
});

// Sort projects by end date, from newest to oldest. Now when they are displayed, they will be sorted by date.
// .sort() is a built in JavaScript method for arrays that sorts elements. We are sorting the 'Projects' object,
// so it will rearrange the actual 'Projects' object. The line within the function converts the date strings
// into date objects, and it subtracts two end dates of two different projects to compare them. This tells .sort()
// which should come first. Putting 'b' before 'a' makes it sorted from newest to oldest.
projects.sort(function(a, b) {
    return new Date(b.endDate) - new Date(a.endDate);
});

// Display all projects whenever the page reloads.
DisplayProjects(projects);
