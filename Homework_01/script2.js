// Upload all to Github and make a repo.


// Task 1 – Change Image on Button Click (setAttribute)
// Create:
// - One image
// - One button
// When the button is clicked:
// - Change the image source to another image using setAttribute()
function changeImage() {
    let img = document.getElementById("Sun");
    img.setAttribute("src", "./images/Moon.jpg");
};

// Task 2 – Get Image Source
// Create:
// - One image
// - One button
// When button is clicked:
// - Get the src attribute of the image
// - Show it in the console
function getSource() {
    let img = document.getElementById("Galaxy");
    let src = img.getAttribute("src");
    console.log("Psalm 8:3-4", src);
};

// Task 3 – Change Image on Click
// Create:
// - One image
// - One button
// When button is clicked:
// - Change the image src to a different image using setAttribute
const image = document.getElementById("fullMoon");
const imageSrc1 = "images/Moon.jpg";
const imageSrc2 = "images/half-moon.jpg";

image.addEventListener('click', function () {
    if (image.src.includes(imageSrc1)) {
        image.src = imageSrc2;
    } else {
        image.src = imageSrc1;
    }
});

// Task 4 – Get Input Value on Button Click
// Create:
// - One input field
// - One button
// When button is clicked:
// - Get the value from the input
// - Print it in console
let form = document.getElementById("myForm");
form.addEventListener("submit", function (event) {
    event.preventDefault(); // stops page when refreshed. //
    let name = document.getElementById("username").value;
    console.log("Form Submitted by: ", name);
});

// Task 5 – Set Placeholder Text
// Create:
// - One input field
// - One button
// When button is clicked:
// - Change the input’s placeholder attribute to
// - "Enter your full name"


// Task 6 – Toggle Disabled Attribute
// Create:
// - One input field
// - One button
// When button is clicked:
// - If input is disabled → enable it
// - If enabled → disable it
// - (Use getAttribute + setAttribute)
const inputField = document.getElementById('myInput');
const toggleButton = document.getElementById('toggleButton');

toggleButton.addEventListener('click', () => {
    const isDisabled = inputField.getAttribute('disabled');

    if (isDisabled !== null) {
        inputField.removeAttribute('disabled');
    } else {
        inputField.setAttribute('disabled', 'disabled');
    }
});
