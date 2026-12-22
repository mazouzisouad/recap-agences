# Mettre l'appli en service (≈ 15 minutes, gratuit)

L'appli a **son propre projet Firebase** (service de Google, gratuit pour cet usage),
séparé de toute autre appli : comptes, mots de passe et données à part.

## 1. Créer le projet Firebase

1. Allez sur <https://console.firebase.google.com> et connectez-vous avec votre compte Google.
2. **Ajouter un projet** → nom : `recap-agences` → Google Analytics : **désactivé** → Créer.

## 2. Activer la base de données

1. Menu de gauche : **Créer → Firestore Database** → **Créer une base de données**.
2. Emplacement : **europe-west9 (Paris)** → Suivant → **Mode production** → Créer.
3. Onglet **Règles** : effacez tout, collez le contenu du fichier [`firestore.rules`](firestore.rules),
   **remplacez `votre-email@exemple.fr` par votre e-mail**, puis **Publier**.

## 3. Activer la connexion par e-mail

1. Menu de gauche : **Créer → Authentication** → **Commencer**.
2. Onglet **Méthode de connexion** → **Adresse e-mail/Mot de passe** → Activer → Enregistrer.
3. Onglet **Utilisateurs** → **Ajouter un utilisateur** : créez **votre** compte (le même e-mail qu'à l'étape 2)
   avec un mot de passe. Les comptes des secrétaires se créent ensuite dans l'appli : **Réglages → Nouvelle secrétaire**.
4. Onglet **Paramètres → Domaines autorisés** : ajoutez `mazouzisouad.github.io`.

## 4. Récupérer la configuration

1. Roue dentée ⚙️ en haut à gauche → **Paramètres du projet**.
2. En bas : **Vos applications** → icône **`</>`** (Web) → nom : `recap-agences` → Enregistrer.
3. Copiez le bloc `const firebaseConfig = { ... };` qui s'affiche et envoyez-le-moi :
   je le mets dans `config.js`. (Ces informations ne sont pas secrètes.)

## 5. Mettre en ligne (GitHub Pages)

Sur GitHub : ce dépôt → **Settings → Pages** → Source : *Deploy from a branch* → branche principale → `/ (root)` → Save.
L'adresse s'affiche après une minute. Sur téléphone : ouvrir l'adresse → menu du navigateur → **« Ajouter à l'écran d'accueil »**.

> GitHub Pages est gratuit pour un dépôt **public**.

## Utilisation

1. Ouvrez l'appli et connectez-vous avec votre compte (étape 3). Tremblay et Paris 19 se créent toutes seules.
2. **Réglages → Nouvelle secrétaire** : prénom, e-mail, mot de passe, agence → « Créer son accès ».
3. Donnez-lui l'adresse de l'appli, son e-mail et son mot de passe.

« Retirer » une secrétaire lui enlève l'accès (son compte reste dans Firebase → Authentication, supprimable si besoin).
