let menuBox = document.getElementById("mobile-menu");
let closeBtn = document.getElementById("closeBtn");
let menuBtn = document.getElementById("menuBtn");

function hideMenu(){
    menuBox.style.display = "none";
    closeBtn.style.display = "none";
    menuBtn.style.display = "block";
}
function showMenu(){
    menuBox.style.display = "block";
    closeBtn.style.display = "block";
    menuBtn.style.display = "none";
}

const topBtn = document.getElementById("scrollup");
window.addEventListener("scroll", ()=>{
    if(window.scrollY > 400){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", ()=>{
    window.scrollTo({
        top:0,
        behaviour:"smooth"
    });
});