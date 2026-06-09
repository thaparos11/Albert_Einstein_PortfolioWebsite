
const menuButton = document.querySelector(".menu");
const menuList = document.querySelector("#Menus");

menuButton.addEventListener("click", function () {
    menuList.classList.toggle("show");
});