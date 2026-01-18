// script.js
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.navbar ul');
    const actions = document.querySelector('.actions');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
        actions.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.navbar ul li a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
            actions.classList.remove('active');
        });
    });

    // Close menu when clicking on action buttons
    document.querySelectorAll('.actions a').forEach(action => {
        action.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navLinks.classList.remove('active');
            actions.classList.remove('active');
        });
    });
});


