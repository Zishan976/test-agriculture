document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        formMessage.textContent = '';
        formMessage.style.color = '';

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const expertise = form.expertise.value.trim();

        if (!name || !email || !expertise) {
            formMessage.textContent = 'Please fill in all required fields.';
            formMessage.style.color = 'red';
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = 'red';
            return;
        }

        formMessage.textContent = 'Thank you for your inquiry. We will get back to you soon.';
        formMessage.style.color = 'green';

        form.reset();
    });
});


const hamburger = document.querySelector("#hamburger");

const navMenu = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
    if (navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
    }
});
