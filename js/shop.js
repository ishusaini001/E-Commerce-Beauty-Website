// function toggleSidebar() {
//   const sidebar = document.querySelector(".sidebar");
//   const toggleBtn = document.querySelector(".toggle-btn");

//   sidebar.classList.toggle("collapsed");

//   // Update the toggle button arrow direction
//   if (sidebar.classList.contains("collapsed")) {
//     toggleBtn.innerHTML = "⮞"; // Point right when closed
//   } else {
//     toggleBtn.innerHTML = "⮜"; // Point left when open
//   }
// }
// Accordion Functionality
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

accordionBtn.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const isActive = accordion[index].classList.contains('active');

        // Close all accordions
        accordion.forEach((acc, i) => {
            accordionBtn[i].classList.remove('active');
            acc.classList.remove('active');
        });

        // Toggle the clicked accordion
        if (!isActive) {
            btn.classList.add('active');
            accordion[index].classList.add('active');
        }
    });
});
// =============
const track = document.querySelector('.container-track');
const cards = document.querySelectorAll('.item-card');
const prev = document.querySelector('.button-prev');
const next = document.querySelector('.button-next');

let index = 0;

function moveSlider() {
    const cardWidth = cards[0].offsetWidth + 20; // Include margin
    track.style.transform = `translateX(-${index * cardWidth}px)`;
}

prev.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    moveSlider();
});

next.addEventListener('click', () => {
    index = Math.min(cards.length - 1, index + 1);
    moveSlider();
});


function myFunction() {
    var x = document.getElementById("myDIV");
    if (x.style.display === "none") {
      x.style.display = "block";
    } else {
      x.style.display = "none";
    }
  }
