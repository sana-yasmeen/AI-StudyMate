const otpTab = document.getElementById('otp-tab');
const passwordTab = document.getElementById('password-tab');
const otpForm = document.getElementById('otp-form');
const passwordForm = document.getElementById('password-form');
const loginForm = document.getElementById('login-form');

otpTab.addEventListener('click', () => {
    otpTab.classList.add('active');
    passwordTab.classList.remove('active');
    otpForm.classList.add('active');
    passwordForm.classList.remove('active');
});

passwordTab.addEventListener('click', () => {
    passwordTab.classList.add('active');
    otpTab.classList.remove('active');
    passwordForm.classList.add('active');
    otpForm.classList.remove('active');
});

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (otpForm.classList.contains('active')) {
        const phoneNumber = document.getElementById('phone-number').value;
        const otp = document.getElementById('otp').value;

        if (otp === "") {
            fetch('https://api.corpus.swecha.org/auth/request-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone_number: phoneNumber })
            })
            .then(response => {
                if (!response.ok) throw new Error('Failed to request OTP.');
                alert('OTP sent to your number!');
            });
        } else {
            fetch('https://api.corpus.swecha.org/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone_number: phoneNumber, otp: otp })
            })
            .then(response => {
                if (!response.ok) throw new Error('Login failed. Invalid OTP.');
                return response.json();
            })
            .then(data => {
                alert('Login Successful!');
                localStorage.setItem('accessToken', data.access_token);
                window.location.href = 'categories.html';
            });
        }
    } else if (passwordForm.classList.contains('active')) {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        fetch('https://api.corpus.swecha.org/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: username, password: password })
        })
        .then(response => {
            if (!response.ok) throw new Error('Login failed. Invalid username or password.');
            return response.json();
        })
        .then(data => {
            alert('Login Successful!');
            localStorage.setItem('accessToken', data.access_token);
            window.location.href = 'categories.html';
        });
    }
});