const hero = document.querySelector(".hero");

const images = [
  "images/hero.jpg",
  "images/windows11.jpg",
  "images/window11a.jpg",
  "images/surface.jpg",
];

let currentImage = 0;

// Set initial hero image
function setHeroImage(index) {

  hero.style.backgroundImage = `
    linear-gradient(
        90deg,
        rgba(255, 255, 255, 0.65),
        rgba(255, 255, 255, 0.10)
    ),
    url("${images[index]}")
  `;
}

// Change Hero Background
function changeHeroImage() {

  currentImage = (currentImage + 1) % images.length;

  setHeroImage(currentImage);
}

// Load first image immediately
if (hero) {
  
  setHeroImage(currentImage);

  // Change image every 4 seconds
  setInterval(changeHeroImage, 4000);
}

