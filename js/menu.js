/*==================================================
    KAHUNDANDA RESORT MENU
    VERSION 2.0
    PART 1
==================================================*/

/*==================================================
    DOM
==================================================*/

const menuContainer = document.getElementById("menuContainer");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("search");
const loader = document.getElementById("loader");

/*==================================================
    CONFIG
==================================================*/

const CONFIG = {

    MENU_FILE: "public/menu.json",

    CURRENCY: "Rs.",

    SEARCH_DELAY: 250

};

/*==================================================
    APP STATE
==================================================*/

const state = {

    categories: [],

    filtered: []

};

/*==================================================
    START APP
==================================================*/

document.addEventListener("DOMContentLoaded", init);

async function init() {

    showLoader();

    try {

        await loadMenu();

        renderAll();

    }

    catch (err) {

        console.error(err);

        showError();

    }

    finally {

        hideLoader();

    }

}

/*==================================================
    LOAD MENU.JSON
==================================================*/

async function loadMenu() {

    const response = await fetch(CONFIG.MENU_FILE);

    if (!response.ok) {

        throw new Error("Unable to load menu.json");

    }

    const data = await response.json();

    state.categories = data.categories || [];

    state.filtered = [...state.categories];

}

/*==================================================
    RENDER EVERYTHING
==================================================*/

function renderAll() {

    renderMenu(state.filtered);

    renderSidebar(state.filtered);

}

/*==================================================
    RENDER MENU
==================================================*/

function renderMenu(categories) {

    menuContainer.innerHTML = "";

    if (!categories.length) {

        menuContainer.innerHTML = `

            <div class="no-result">

                <h2>No Menu Found</h2>

            </div>

        `;

        return;

    }

    categories.forEach(category => {

        const section = createCategory(category);

        menuContainer.appendChild(section);

    });

}

/*==================================================
    CREATE CATEGORY
==================================================*/

function createCategory(category) {

    const section = document.createElement("section");

    section.className = "category";

    section.id = createID(category.name);

    section.innerHTML = `

        <h2 class="category-title">

            ${category.name}

        </h2>

        <div class="food-grid"></div>

    `;

    const grid = section.querySelector(".food-grid");

    category.items.forEach(item => {

        grid.appendChild(

            createFoodCard(item)

        );

    });

    return section;

}

/*==================================================
    LOADER
==================================================*/

function showLoader() {

    if(loader){

        loader.style.display = "flex";

    }

}

function hideLoader() {

    if(loader){

        loader.style.display = "none";

    }

}

/*==================================================
    ERROR
==================================================*/

function showError(){

    menuContainer.innerHTML = `

        <div class="error-box">

            <h2>

                Unable To Load Menu

            </h2>

            <p>

                Please check menu.json

            </p>

        </div>

    `;

}
/*==================================================
    PART 2
    FOOD CARD + SIDEBAR + SMOOTH SCROLL
==================================================*/

/*==================================================
    FOOD CARD
==================================================*/

function createFoodCard(item){

    const card = document.createElement("article");

    card.className = "food-card";

    card.innerHTML = `

        <div class="food-content">

            <div class="food-top">

                <h3 class="food-name">

                    ${item.name}

                </h3>

                <span class="food-price">

                    ${CONFIG.CURRENCY} ${item.price}

                </span>

            </div>

            ${
                item.description
                ?

                `<p class="food-description">

                    ${item.description}

                </p>`

                :

                ""

            }

        </div>

    `;

    return card;

}

/*==================================================
    SIDEBAR
==================================================*/

function renderSidebar(categories){

    categoryList.innerHTML = "";

    categories.forEach(category=>{

        const li = document.createElement("li");

        li.textContent = category.name;

        li.dataset.target = createID(category.name);

        li.addEventListener("click",()=>{

            scrollToCategory(li.dataset.target);

        });

        categoryList.appendChild(li);

    });

}

/*==================================================
    SCROLL TO CATEGORY
==================================================*/

function scrollToCategory(id){

    const section = document.getElementById(id);

    if(!section) return;

    if(typeof closeDrawer === "function"){

        closeDrawer();

    }

    const headerHeight =

        document.getElementById("header")
        ?.offsetHeight || 70;

    const top =

        section.offsetTop
        - headerHeight
        - 15;

    window.scrollTo({

        top,

        behavior:"smooth"

    });

}

/*==================================================
    CATEGORY ID
==================================================*/

function createID(text){

    return text

        .toLowerCase()

        .trim()

        .replace(/&/g,"")

        .replace(/\s+/g,"-")

        .replace(/[^\w-]/g,"");

}

/*==================================================
    ACTIVE CATEGORY
==================================================*/

window.addEventListener(

    "scroll",

    highlightCategory

);

function highlightCategory(){

    const sections =

        document.querySelectorAll(".category");

    const buttons =

        categoryList.querySelectorAll("li");

    let active = "";

    sections.forEach(section=>{

        if(

            window.scrollY >=

            section.offsetTop - 130

        ){

            active = section.id;

        }

    });

    buttons.forEach(btn=>{

        btn.classList.toggle(

            "active",

            btn.dataset.target === active

        );

    });

}

/*==================================================
    HEADER EFFECT
==================================================*/

window.addEventListener("scroll",()=>{

    const header =

        document.getElementById("header");

    if(!header) return;

    if(window.scrollY > 30){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});
/*==================================================
    PART 3
    SEARCH + PERFORMANCE + UTILITIES
==================================================*/

/*==================================================
    SEARCH
==================================================*/

let searchTimeout = null;

if (searchInput) {

    searchInput.addEventListener("input", () => {

        clearTimeout(searchTimeout);

        searchTimeout = setTimeout(() => {

            performSearch(searchInput.value);

        }, CONFIG.SEARCH_DELAY);

    });

}

/*==================================================
    PERFORM SEARCH
==================================================*/

function performSearch(keyword) {

    keyword = keyword.toLowerCase().trim();

    /* Empty Search */

    if (keyword === "") {

        state.filtered = [...state.categories];

        renderAll();

        return;

    }

    const filtered = [];

    state.categories.forEach(category => {

        const items = category.items.filter(item => {

            const name = (item.name || "").toLowerCase();

            const description = (item.description || "").toLowerCase();

            return (

                name.includes(keyword) ||

                description.includes(keyword)

            );

        });

        if (items.length) {

            filtered.push({

                name: category.name,

                items: items

            });

        }

    });

    state.filtered = filtered;

    renderAll();

}

/*==================================================
    RESET SEARCH
==================================================*/

function resetSearch() {

    if (!searchInput) return;

    searchInput.value = "";

    state.filtered = [...state.categories];

    renderAll();

}

/*==================================================
    SCROLL TO TOP
==================================================*/

function scrollTopSmooth() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/*==================================================
    REFRESH MENU
==================================================*/

function refreshMenu() {

    state.filtered = [...state.categories];

    renderAll();

}

/*==================================================
    HELPERS
==================================================*/

function getCategoryCount() {

    return state.categories.length;

}

function getItemCount() {

    let total = 0;

    state.categories.forEach(category => {

        total += category.items.length;

    });

    return total;

}

/*==================================================
    FUTURE ORDER SYSTEM
==================================================*/

const OrderSystem = {

    cart: [],

    add(item) {

        console.log("Add to cart:", item);

    },

    remove(item) {

        console.log("Remove:", item);

    },

    clear() {

        this.cart = [];

    }

};

/*==================================================
    WINDOW ERROR
==================================================*/

window.addEventListener("error", event => {

    console.error(

        "Application Error:",

        event.error

    );

});

/*==================================================
    APP READY
==================================================*/

window.addEventListener("load", () => {

    console.log("================================");

    console.log(" Kahundanda Resort Menu Loaded ");

    console.log(" Categories :", getCategoryCount());

    console.log(" Total Items:", getItemCount());

    console.log("================================");

});
