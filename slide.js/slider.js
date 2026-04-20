let images = [
    "./Gemini_Generated_Image_d2fjcrd2fjcrd2fj.png",
    "./Gemini_Generated_Image_d2fjcrd2fjcrd2fj (2).png",
    "./Gemini_Generated_Image_d2fjcrd2fjcrd2fj (1).png",
    "./Gemini_Generated_Image_d2fjcrd2fjcrd2fj (3).png",
    "./Gemini_Generated_Image_d2fjcrd2fjcrd2fj (4).png",
    
];

let currentIndex = 0;
const mainImg = document.getElementById("img");

function updateDisplay() {
    mainImg.src = images[currentIndex];
}

function next() {
    currentIndex = (currentIndex + 1) % images.length;
    updateDisplay();
}

function prev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateDisplay();
}

function changeImage(index) {
    currentIndex = index;
    updateDisplay();
}