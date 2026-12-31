
// Gallery image data
const images = [
    {
        src: "https://picsum.photos/id/10/600/400",
        category: "nature",
        title: "Beautiful Nature"
    },
    {
        src: "https://picsum.photos/id/237/600/400",
        category: "animals",
        title: "Cute Dog"
    },
    {
        src: "https://picsum.photos/id/164/600/400",
        category: "architecture",
        title: "Modern Architecture"
    },
    {
        src: "https://picsum.photos/id/15/600/400",
        category: "nature",
        title: "Mountain View"
    },
    {
        src: "https://picsum.photos/id/219/600/400",
        category: "animals",
        title: "Wildlife"
    },
    {
        src: "https://picsum.photos/id/122/600/400",
        category: "architecture",
        title: "City Building"
    }
];

// Get gallery element
const gallery = document.getElementById("gallery");

function displayImages(category = "all") {

    gallery.innerHTML = "";

    filteredImages = category === "all"
        ? images
        : images.filter(image => image.category === category);

    filteredImages.forEach((image, index) => {

        const item = document.createElement("div");

        item.classList.add("gallery-item");

        item.innerHTML = `
            <img src="${image.src}" alt="${image.title}">
        `;

        item.addEventListener("click", () => {
            openLightbox(index);
        });

        gallery.appendChild(item);

    });

}

// Show all images initially
displayImages();


// Category filter functionality

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category
        const category = button.dataset.category;

        // Display matching images
        displayImages(category);

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

    });

});

// Lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Current image position
let currentIndex = 0;

// Open lightbox
function openLightbox(index) {

    currentIndex = index;

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";

    showImage();
}

// Display selected image
function showImage() {

    lightboxImage.src = images[currentIndex].src;

    lightboxImage.alt = images[currentIndex].title;

}

// Close lightbox
// Close lightbox
closeBtn.addEventListener("click", closeLightbox);
// Close lightbox when clicking background
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Next image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();

});

// Previous image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();

});
// Close lightbox
function closeLightbox() {

    lightbox.style.display = "none";

    document.body.style.overflow = "auto";

}
// Keyboard controls
document.addEventListener("keydown", (event) => {

    if (lightbox.style.display !== "flex") return;

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});