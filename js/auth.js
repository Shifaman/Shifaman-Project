// Récupération des éléments
const loginForm = document.getElementById('loginForm');
const togglePassword = document.getElementById('togglePassword');
const errorMessage = document.getElementById('error-message');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

// Gestion de la soumission du formulaire
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    const username = usernameInput.value;
    const password = passwordInput.value;

    // Vérification simple des identifiants
    if (username === "MyfouPrime" && password === "MDPS") {
        document.querySelector('.login-container').classList.add('fade-out');
        setTimeout(() => {
            window.location.href = "index.html"; // Redirection après animation
        }, 1000);
    } else {
        errorMessage.style.display = 'block'; // Affiche l'erreur si échec
    }
});

// Affiche/masque le mot de passe
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? '' : '🔒';
});
