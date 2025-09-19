document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeSignupModal = document.getElementById('closeSignupModal');

    // Open the login modal
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'flex';
        document.body.classList.add('modal-open'); // Disable body scroll
    });

    // Open the signup modal
    signupBtn.addEventListener('click', () => {
        signupModal.style.display = 'flex';
        document.body.classList.add('modal-open');
    });

    // Close the login modal
    closeLoginModal.addEventListener('click', () => {
        loginModal.style.display = 'none';
        document.body.classList.remove('modal-open');
    });

    // Close the signup modal
    closeSignupModal.addEventListener('click', () => {
        signupModal.style.display = 'none';
        document.body.classList.remove('modal-open');
    });

    // Close the modal when clicking outside the modal content
    window.addEventListener('click', (event) => {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
        if (event.target === signupModal) {
            signupModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });
});
