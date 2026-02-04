document.addEventListener('DOMContentLoaded', () => {
    const isAuthenticated = () => sessionStorage.getItem('isAuthenticated') === 'true';
    const currentPage = window.location.pathname.split('/').pop();

    const publicPages = ['login.html', 'signup.html'];

    // Redirect logic
    if ((currentPage === 'login.html' || currentPage === 'signup.html') && isAuthenticated()) {
        window.location.href = 'index.html';
    } else if (!publicPages.includes(currentPage) && !isAuthenticated()) {
        window.location.href = 'login.html';
    }

    // Handle Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you'd validate credentials here
            sessionStorage.setItem('isAuthenticated', 'true');
            window.location.href = 'index.html';
        });
    }

    // Handle Signup Form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you'd register the user here
            sessionStorage.setItem('isAuthenticated', 'true');
            window.location.href = 'index.html';
        });
    }

    // Handle Logout
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('isAuthenticated');
            window.location.href = 'login.html';
        });
    }

    // Update Nav Links
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && isAuthenticated()) {
        const loginLink = navMenu.querySelector('a[href="login.html"]');
        const signupLink = navMenu.querySelector('a[href="signup.html"]');

        if (loginLink) loginLink.parentElement.remove();
        if (signupLink) signupLink.parentElement.remove();

        const logoutLi = document.createElement('li');
        logoutLi.innerHTML = '<a href="#" id="logout-link" class="nav-link">Logout</a>';
        navMenu.appendChild(logoutLi);

        // Re-add event listener for the new logout link
        const newLogoutLink = document.getElementById('logout-link');
        newLogoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('isAuthenticated');
            window.location.href = 'login.html';
        });
    }
});