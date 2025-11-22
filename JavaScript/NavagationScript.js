let prevScrollpos = window.pageYOffset;

window.onscroll = function() {
  let currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.querySelector(".Nav").style.top = "0";
  } else {
    document.querySelector(".Nav").style.top = "-100px";
  }
  prevScrollpos = currentScrollPos;
}

const navigation = document.querySelector(".navigation");
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
   if (lastScrollY < window.scrollY) {
    
   } 
});