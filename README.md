# Shifaman Project

Portfolio de mes projets de serveurs roleplay sur Garry's Mod, réalisé pour un cours de HTML, CSS et JavaScript. Le site n'utilise ni framework ni dépendance.

## Pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil et présentation des projets |
| `syhl2.html` | SY Half-Life 2 RP, version bêta |
| `syhl2v1.html` | SY Half-Life 2 RP, version V1, avec vidéos |
| `ayspostapo.html` | AYS Post Apo RP |
| `aboutme.html` | À propos de moi, contact Discord et commentaires |
| `auth.html` | Page de connexion de démonstration |
| `jeux.html` | Jeu de Pong à deux joueurs |

Pour ouvrir le Pong depuis le site, il faut écrire « ping pong » dans les commentaires. Joueur 1 : `Z` et `S`. Joueur 2 : flèches haut et bas.

## Lancer le site

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur local :

```bash
git clone https://github.com/Shifaman/Shifaman-Project.git
cd Shifaman-Project
python3 -m http.server 8000
```

Puis aller sur <http://localhost:8000>.

## Organisation

```text
├── *.html          Pages du site
├── css/            style.css (commun) et styles propres à une page
├── js/             main.js (commun), auth.js, commentaires.js, pong.js
└── assets/
    ├── fonts/      Polices
    ├── icons/      Logos et icônes
    ├── images/     Captures d'écran, par projet
    └── videos/     Démonstrations de la V1
```

## Limites connues

- **La connexion ne protège rien.** Les identifiants sont vérifiés dans le navigateur et visibles dans le code. C'est un exercice, à ne pas réutiliser pour un vrai site.
- **Les commentaires ne sont pas enregistrés.** Ils disparaissent au rechargement de la page.

## Licence

Le code (HTML, CSS, JavaScript) est sous [licence MIT](LICENSE).

Cette licence **ne couvre pas** le dossier `assets/` :

- **Polices** : Designer (Yehor Lisnyi, Artyway), Destruction Manual (Chequered Ink) et Nagonia restent soumises aux conditions de leurs auteurs.
- **Logos, captures et vidéos** : ils ne sont pas proposés à la réutilisation. Certains montrent des éléments de Half-Life 2 (Valve) et de Garry's Mod (Facepunch Studios), qui appartiennent à leurs propriétaires.

Projet de fan, sans lien avec Valve ni Facepunch Studios.
