// script.js
let currentIndex = 0;
const images = document.querySelectorAll(".carousel img");

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.remove("active");
    if (i === index) {
      img.classList.add("active");
    }
  });
}

function next() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}
