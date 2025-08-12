let hamburger = document.querySelector('#hamburger');
let navbar = document.querySelector('#nav-links');

hamburger.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

window.onscroll = () => {
  navbar.classList.remove('active');
};



const typed = new Typed('.multi-text', {
      strings: ['Frontend Developer', 'Shopify Developer', 'WordPress Developer', 'UI/UX Designer'],
      typeSpeed: 80,
      backSpeed: 80,
      backDelay: 1200,
      loop: true,
    });