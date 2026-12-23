# Traduction FR / EN

- Ouvrir `index.html` comme dans la version originale. Au premier lancement, choisir Français ou English.
- Le bouton FR/EN en haut à droite permet de changer de langue à tout moment. La préférence est enregistrée séparément de la sauvegarde du jeu.
- `i18n.js` traduit les textes de présentation, y compris les informations et fenêtres générées par le moteur. Il préserve les valeurs d'origine afin de rétablir les textes français instantanément.
- `script.js` et les ressources visuelles d'origine ne sont pas modifiés. Le format des sauvegardes, les noms personnalisés et les identifiants internes sont conservés.
- Ajouter les correspondances de traduction dans le tableau `pairs` de `i18n.js` pour tout nouveau texte affiché.

Tests automatisés (Node.js 18 ou ultérieur) :

```sh
node --test tests/i18n.test.js
```

Le test charge le vrai HTML et les scripts dans leur ordre normal avec un DOM simulé. Il couvre le choix de langue, la création, la reprise d'un personnage, le combat, les fenêtres, le changement de langue et la préférence. Il ne valide pas le rendu CSS dans un navigateur.
