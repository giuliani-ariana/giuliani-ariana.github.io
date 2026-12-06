
// Creating the object with the projects information.
const projects = [
    {
        id: 1,
        title: "My First Project",
        category: "Game Design",
        thumbnail: "galleryImages/project-1.png",
        description: "A description of my project.",
        startDate: "2026-01-15",
        endDate: "2026-03-20"
    },
    {
        id: 2,
        title: "My Second Project",
        category: "User Interface",
        thumbnail: "galleryImages/project-2.png",
        description: "Another project description.",
        startDate: "2026-04-01",
        endDate: "2026-05-15"
    }
];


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

        // Adds the ID from the project object to the card.
        card.dataset.id = project.id;

        // Adds information from the 'project' object to the card.
        card.innerHTML = `
            <img src="${project.thumbnail}" alt="${project.title}">
            <h3>${project.title}</h3>
            <p>${project.category}</p>
            <p>${project.startDate} – ${project.endDate}</p>
        `;

        // Add a 'click' event listener.
        card.addEventListener("click", function() {

            // Gets the project ID that was stored earlier, converts it to a number, and stores it in 'projectID'.
            let projectId = Number(card.dataset.id);

            // Calls the 'OpenProject()' function which will show the expanded view, using the current project's ID.
            OpenProject(projectId);
``
        });

        // Add the new card to the gallery.
        gallery.appendChild(card);

    }
}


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

        // Run the function 'FilterProjects()' with the category that was clicked on.
        FilterProjects(category);

    });
}


// Function that will open the expanded view of a project.
function OpenProject(projectId) {

    // Declaring the existance of the variable 'selectedProject'.
    let selectedProject;

    // Loop through the projects, find the project with the correct ID.
    for (let i = 0; i < projects.length; i++) {
        if (projects[i].id === projectId) {
            selectedProject = projects[i];
            break;
        }
    }

        // Finds the div called 'project-details' in the HTML and stores it in the constant value 'projectDetails'.
        const projectDetails = document.getElementById("project-details");

        // Adds the details for the selected project into the inner HTML of the div called 'project-details'.
        projectDetails.innerHTML = `
            <h2>${selectedProject.title}</h2>
            <p>${selectedProject.category}</p>
            <p>${selectedProject.startDate} - ${selectedProject.endDate}</p>
            <p>${selectedProject.description}</p>
            <img src="${selectedProject.thumbnail}" alt="${selectedProject.title}">
        `;

        // Hides the gallery, shows the 'expanded-view' div
        gallery.hidden = true;
        document.getElementById("expanded-view").hidden = false;
}

// Function to close a project in the expanded view.
function CloseProject() {

    // Hides the 'expanded-view' div, shows the gallery.
    document.getElementById("expanded-view").hidden = true;
    gallery.hidden = false;
}

// Gets the location of the close project button.
const closeButton = document.getElementById("close-project");

// When the close project button is clicked, runs the 'CloseProject()' function.
closeButton.addEventListener("click", function() {
    CloseProject();
});

// Display all projects whenever the page reloads.
DisplayProjects(projects);