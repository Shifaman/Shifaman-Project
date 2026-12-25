document.addEventListener('DOMContentLoaded', () => {
    // Gestion du formulaire de commentaires
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    commentForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Empêche l'envoi du formulaire

        const commentInput = document.getElementById('comment-input');
        const commentText = commentInput.value.trim();

        if (commentText === "") {
            alert("Veuillez écrire un commentaire avant de soumettre.");
            return;
        }

        // Vérifier si le commentaire contient "ping pong" (insensible à la casse)
        if (/ping pong/i.test(commentText)) {
            // Rediriger vers la page souhaitée
            window.location.href = "jeux.html"; // Remplacez par l'URL de votre choix
            return;
        }

        // Créer un nouvel élément de commentaire
        const commentElement = document.createElement('div');
        commentElement.classList.add('comment');
        commentElement.textContent = commentText;

        // Ajouter le commentaire à la liste
        commentsList.appendChild(commentElement);

        // Réinitialiser le champ de texte
        commentInput.value = '';
    });
});
