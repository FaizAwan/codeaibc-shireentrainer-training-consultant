/* Form validation & localStorage handling for contact submissions */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const confirmation = document.getElementById('confirmation');
    const newMsgBtn = document.getElementById('new-message-btn');

    if (!form) return;

    const showError = (input, message) => {
        const errorEl = input.parentElement.querySelector('.error-msg');
        errorEl.textContent = message;
        input.setAttribute('aria-invalid', 'true');
    };

    const clearError = (input) => {
        const errorEl = input.parentElement.querySelector('.error-msg');
        errorEl.textContent = '';
        input.removeAttribute('aria-invalid');
    };

    const validateField = (input) => {
        if (input.required && !input.value.trim()) {
            showError(input, 'This field is required.');
            return false;
        }
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                showError(input, 'Please enter a valid email address.');
                return false;
            }
        }
        if (input.type === 'tel' && input.value) {
            const telRegex = /^\\+?[0-9\\s-]{7,15}$/;
            if (!telRegex.test(input.value.trim())) {
                showError(input, 'Enter a valid phone number.');
                return false;
            }
        }
        if (input.minLength && input.value.length < input.minLength) {
            showError(input, `Minimum ${input.minLength} characters required.`);
            return false;
        }
        clearError(input);
        return true;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = Array.from(form.elements).filter(el => el.tagName !== 'BUTTON');
        let allValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) allValid = false;
        });
        if (!allValid) return;

        const submission = {
            id: Date.now(),
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            message: form.message.value.trim(),
            date: new Date().toISOString()
        };

        // Store in localStorage
        const stored = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        stored.push(submission);
        localStorage.setItem('contactSubmissions', JSON.stringify(stored));

        form.reset();
        form.classList.add('hidden');
        confirmation.classList.remove('hidden');
    });

    newMsgBtn.addEventListener('click', () => {
        confirmation.classList.add('hidden');
        form.classList.remove('hidden');
    });
});