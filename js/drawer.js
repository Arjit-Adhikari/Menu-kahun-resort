/*======================================
    DRAWER MENU
======================================*/

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closeMenu = document.getElementById("closeMenu");

function openDrawer() {

    sidebar.classList.add("active");
    overlay.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeDrawer() {

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    document.body.style.overflow = "";

}

if (menuBtn) {

    menuBtn.addEventListener("click", openDrawer);

}

if (closeMenu) {

    closeMenu.addEventListener("click", closeDrawer);

}

if (overlay) {

    overlay.addEventListener("click", closeDrawer);

}

window.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        closeDrawer();

    }

});