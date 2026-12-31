let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}


const cards = document.querySelectorAll('.detailed-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

document.querySelectorAll('.has-carousel').forEach(carousel => {
  const slides = carousel.querySelectorAll('.carousel-slide');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');
  let currentIndex = 0;

  function showSlide(index) {
    slides[currentIndex].classList.remove('active');
    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
  }

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevents the card from flipping
    showSlide(currentIndex - 1);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevents the card from flipping
    showSlide(currentIndex + 1);
  });
});