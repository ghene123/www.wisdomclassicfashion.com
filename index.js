const portfolioImages = {
    all: [
        "assets/crop-5.png",
        "assets/crop-5.png",
        "assets/crop-5.png",
        "assets/crop-5.png",
        "assets/crop-5.png",
        "assets/crop-5.png"
    ],
    men: [
        "assets/crop-6.png",
        "assets/crop-6.png",
        "assets/crop-6.png",
        "assets/crop-6.png",
        "assets/crop-6.png",
        "assets/crop-6.png"
    ],
    women: [
        "assets/crop-7.png",
        "assets/crop-7.png",
        "assets/crop-7.png",
        "assets/crop-7.png",
        "assets/crop-7.png",
        "assets/crop-7.png"
    ],
    traditional: [
        "assets/crop-8.png",
        "assets/crop-8.png",
        "assets/crop-8.png",
        "assets/crop-8.png",
        "assets/crop-8.png",
        "assets/crop-8.png"
    ],
    shirts: [
        "assets/crop-9.png",
        "assets/crop-9.png",
        "assets/crop-9.png",
        "assets/crop-9.png",
        "assets/crop-9.png",
        "assets/crop-9.png"
    ]
};
function filterPortfolio(category, button) {
    // Remove the yellow background from every button
    document.querySelectorAll(".four-btn .all").forEach(btn => {
        btn.classList.remove("active");
    });

    // Make the clicked button yellow
    button.classList.add("active");

    // Get the pictures for that category
    const images = portfolioImages[category];

    // Get the gallery
    const gallery = document.getElementById("imagesText");
    
    // Clear the old pictures
    gallery.innerHTML = "";
    
    // Add the new pictures
    images.forEach(image => {
        const img = document.createElement("img");
        img.src = image;
        img.alt = "Tailoring design";
        gallery.appendChild(img);
    });
}
// Show All when the page first loads
filterPortfolio(
    "all",
    document.querySelector(".four-btn .all.active")
);



