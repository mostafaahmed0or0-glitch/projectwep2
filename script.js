
window.onload = function () {
    document.body.style.opacity = "1";
};
function downloadCV() {
    window.open("cv.pdf");
};
let img = document.querySelector("#home img");
img.onmouseover = function () {
    img.style.transform = "scale(1.1)";
};
img.onmouseout = function () {
    img.style.transform = "scale(1)";
};
let links = document.querySelectorAll("nav a");
for (let i = 0; i < links.length; i++) {
    links[i].onclick = function () {
        
        for (let j = 0; j < links.length; j++) {
            links[j].classList.remove("active");
        }
        this.classList.add("active");
    };
}