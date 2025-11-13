// bootstrap
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));


let search = document.querySelector(".top-search");
let btn = document.querySelector(".glass");

btn.addEventListener("click", () => {

    let icon = btn.firstElementChild;

    if (icon.classList.contains("fa-magnifying-glass")) {
        // If the icon is the magnifying glass...
        icon.classList.replace("fa-magnifying-glass", "fa-xmark");
        search.style.display = "flex";
        search.style.alignItems = "center";
        search.style.justifyContent = "space-between";
     

    } else {
        // If it's already the facebook icon...
        icon.classList.replace("fa-xmark", "fa-magnifying-glass");
        search.style.display = "none";
    }

});



