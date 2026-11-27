const navButton = document.querySelector(".nav-button");
const navigation = document.querySelector(".navigation");

navButton.addEventListener("click",function(){
    navigation.classList.toggle("is-open");
    const isOpen=navigation.classList.contains("is-open");
    navButton.setAttribute("aria-expanded",isOpen);
});