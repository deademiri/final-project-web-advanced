
// SLIDER

var images = [
    "images/skincare1.jpg",
    "images/skincare2.jpg"
];

var currentImage = 0;

var slideImage = document.getElementById("slideImage");

var nextButton = document.getElementById("nextButton");

var previousButton = document.getElementById("previousButton");


// NEXT BUTTON

if (nextButton) {

    nextButton.addEventListener("click", function() {

        currentImage++;

        if (currentImage >= images.length) {
            currentImage = 0;
        }

        slideImage.src = images[currentImage];

    });

}


// PREVIOUS BUTTON

if (previousButton) {

    previousButton.addEventListener("click", function() {

        currentImage--;

        if (currentImage < 0) {
            currentImage = images.length - 1;
        }

        slideImage.src = images[currentImage];

    });

}


// CONTACT FORM

var contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you for contacting DELLE!");

        contactForm.reset();

    });

}
