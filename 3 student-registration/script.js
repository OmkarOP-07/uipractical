// Form validation
document.getElementById('registration-form').addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const dob = document.getElementById('dob').value;
    const course = document.getElementById('course').value;
    const address = document.getElementById('address').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    let isValid = true;

    // Name validation
    if (name.length < 2) {
        showError('name-error', 'Name must be at least 2 characters long.');
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email-error', 'Please enter a valid email address.');
        isValid = false;
    }

    // Phone validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        showError('phone-error', 'Please enter a valid 10-digit phone number.');
        isValid = false;
    }

    // DOB validation
    if (!dob) {
        showError('dob-error', 'Please select your date of birth.');
        isValid = false;
    } else {
        const birthDate = new Date(dob);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 17 || age > 25) {
            showError('dob-error', 'Age must be between 17 and 25 years.');
            isValid = false;
        }
    }

    // Course validation
    if (!course) {
        showError('course-error', 'Please select a course.');
        isValid = false;
    }

    // Address validation
    if (address.length < 10) {
        showError('address-error', 'Address must be at least 10 characters long.');
        isValid = false;
    }

    // Password validation
    if (password.length < 8) {
        showError('password-error', 'Password must be at least 8 characters long.');
        isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(password)) {
        showError('password-error', 'Password must contain uppercase, lowercase, number, and special character.');
        isValid = false;
    }

    // Confirm password
    if (password !== confirmPassword) {
        showError('confirm-error', 'Passwords do not match.');
        isValid = false;
    }

    if (isValid) {
        alert('Registration successful! Welcome to WIT Solapur.');
        this.reset();
    }
});

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}