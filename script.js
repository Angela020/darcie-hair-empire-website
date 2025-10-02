// Grab the elements
const menuIcon = document.getElementById('menu-icon');
const sidebar = document.getElementById('sidebar');
const closeBtn = document.getElementById('closebtn');

// Open sidebar when hamburger icon is clicked
menuIcon.addEventListener('click', () => {
  sidebar.style.width = "250px";
});

// Close sidebar when × button is clicked
closeBtn.addEventListener('click', () => {
  sidebar.style.width = "0";
});
