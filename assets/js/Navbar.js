const main = document.getElementById("main");
const navbar = document.getElementsByClassName("navbar")[0];

main.addEventListener('scroll', (e)=>{
    
    (main.scrollTop > 24) ? navbar.classList.add("activNavbar") :
    navbar.classList.remove("activNavbar");


})