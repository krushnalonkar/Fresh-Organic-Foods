//header navbar scrolled section start
let nav = document.querySelector(".navbar");
window.onscroll = function() {
    if (document.documentElement.scrollTop > 50) {
        nav.classList.add(".header_scrolled");
    }else{
        nav.classList.remove(".header_scrolled");
    }
}

let navbar = document.querySelectorAll(".nav-link");
let navCollapse = document.querySelector(".navbar-Collapse.Collapse");
navbar.forEach(function(e) {
    e.addEventListener("click", function () {
        navCollapse.classList.remove("show");      
    })
    
})