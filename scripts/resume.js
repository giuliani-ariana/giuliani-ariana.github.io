
/*================================================================
    CONNECT TO RESUME
================================================================*/

// This is the URL to the GitHub API where my resume is stored.
const resumeURL = "https://api.github.com/repos/giuliani-ariana/portfolio-resume/contents/portfolio/Resume.md";

// Saving the HTML element called "resume-content" into a variable.
const resumeContent = document.getElementById("resume-content");

// Display a loading message while retrieving the resume.
resumeContent.textContent = "Loading resume...";

/*================================================================
    LOAD RESUME
================================================================*/

// This is an asynchronous function, meaning it will send the request for what information it needs
// but won't prevent the rest of the website from loading while it waits for a response.
async function LoadResume() {

    // A 'try' statement is one that might contain an error. If something goes wrong, JavaScript
    // will go to the 'catch' statement rather than getting stuck.
    try {

        // This sends a request to the GitHub API. The 'Accept' part tells GitHub that we want the
        // response in JSON format. The 'cache' part tells the browser not to use its HTTP cache for
        // this request. If it stores in the cache, then changes I make to the resume will not go
        // through, as the website will load it as the old version.
        const response = await fetch(resumeURL, {
            headers: {"Accept": "application/vnd.github+json"},
            cache: "no-store"
        });

        // If the response was not ok (if the request was unsucessful), it will throw the
        // appropriate error with the HTTP status code (for instance, 404 means 'not found').
        if (!response.ok) {
            throw new Error("Failed to retrieve resume: " + response.status);
        }

        // Declares a new object called 'data' that stores the API response converted into JSON.
        // Using "await" tells the code to wait until this operation is finished before moving on.
        // It doesn't prevent other JavaScript on the site from running.
        const data = await response.json();

        // This checks whether or not the 'data' object contains the 'content' object (essentially
        // checking if it actually retrieved the data). If it does not, it throws an error message.
        if (!data.content) {
            throw new Error("Resume content is missing.");
        }

        // Within the 'data' object created earlier, there is a property called 'content'. That content
        // is encoded in base 64. '.replace(/\s/g, "")' removes all whitespace characters, and 'atob()'
        // decodes the Base64 string into a binary string. This string is saved to the variable 'binary'.
        const binary = atob(data.content.replace(/\s/g, ""));

        // This creates an empty array to store the character codes.
        const byteArray = [];

        // Loop through each character in the binary string.
        for (let i = 0; i < binary.length; i++) {

            // Gets the character code of the current character.
            const characterCode = binary.charCodeAt(i);

            // Adds the character code to the array.
            byteArray.push(characterCode);
        }

        // Converts the regular array into the special byte array called a 'Uint8Array'. This is a
        // special type of JavaScript array that stores only whole numbers between 0 and 255.
        const bytes = new Uint8Array(byteArray);

        // This converts the byte array 'bytes' into readable markdown text. 'new TextDecoder("utf-8")'
        // creates a decoder that decodes UTF-8 encoded data. '.decode(bytes)' turns the array 'bytes'
        // into a text string, and it gets stored in the const 'markdown'.
        const markdown = new TextDecoder("utf-8").decode(bytes);

        // Removes the PRINT ONLY section from the website version.
        // I want to have a printable resume version later with the information in the PRINT ONLY section,
        // but I don't want it displayed on my website. It does this by replacing everything between
        // '<!-- PRINT ONLY -->' and '<!-- WEBSITE AND PRINT -->' with nothing (essentially deleting it).
        const webMarkdown = markdown.replace(/<!-- PRINT ONLY -->[\s\S]*?<!-- WEBSITE AND PRINT -->/, "");

        // Using the Marked.js library, the markdown is parsed and turned into HTML, and stored in the
        // variable 'webHTML'.
        const webHTML = marked.parse(webMarkdown);

        // Using the DOMPurify library, this line sanitizes the HTML and cleans it up by removing
        // potentially unsafe code (for example, unsafe script elements or event-handler attributes).
        const safeWebHTML = DOMPurify.sanitize(webHTML);

        // Now, the code is preparing for the printable resume version.
        // Removes the marker comments from the printable version, but keeps all the content.
        const printMarkdown = markdown.replace(/<!--\s*(?:PRINT ONLY|WEBSITE AND PRINT)\s*-->/g, "");

        // Convert the print version (without the tags) into HTML.
        const printHTML = marked.parse(printMarkdown);

        // Sanitizes the print HTML.
        const safePrintHTML = DOMPurify.sanitize(printHTML);

        // Inserts the cleaned website HTML into the resume section. By using 'innerHTML' (as opposed to
        // 'textContent'), it displays the content as HTML with the proper formatting.
        resumeContent.innerHTML = safeWebHTML;

        // Sets the ARIA attribute to false, essentially telling screen readers that this section is done loading.
        resumeContent.setAttribute("aria-busy", "false");

        // This is the 'catch' block. If anything goes wrong in the 'try' block, it tells JavaScript what to do.
    } catch (error) {
        // This displays the error in the browser's console, along with the error details.
        console.error("Unable to load resume:", error);
        // If the error above is caught, then the resume section will display the text below.
        resumeContent.textContent = "Sorry, the resume couldn't be loaded. Please try again later.";
        // Sets the ARIA attribute to false, essentially telling screen readers that this section is done loading.
        resumeContent.setAttribute("aria-busy", "false");
    }
}

// This runs the function which loads the resume.
LoadResume();