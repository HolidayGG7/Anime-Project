const toggle = document.querySelector('#nav-toggle');
const menu = document.querySelector('.nav__menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('show-menu');
});