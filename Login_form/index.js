import SuccessReg from './alfabet/success-reg.js';

// --- Ініціалізація логіки Pop-up ---
const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const successReg = new SuccessReg();

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (nameInput.value) {
        successReg.writeName(nameInput.value);
    }
});

// --- Логіка показу/приховування пароля з першої практичної ---
const passwordInput = document.getElementById('password');
const showPasswordCheckbox = document.getElementById('showPassword');

showPasswordCheckbox.addEventListener('change', function() {
    const type = showPasswordCheckbox.checked ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
});