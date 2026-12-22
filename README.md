# Récap des agences

Appli web (téléphone, tablette, ordinateur) : chaque soir, la secrétaire de chaque agence envoie son récap
(inscriptions, espèces, chèques, carte bancaire, virements) et la direction voit les totaux du mois.

- **Direction** : écran « Mes chiffres » (total du mois, répartition par mode de paiement, agences qui ont envoyé
  leur récap ce soir, détail par agence et jour par jour, copie pour Excel) et « Réglages » (agences, accès des secrétaires).
  La direction ne saisit rien.
- **Secrétaire** : se connecte avec l'e-mail et le mot de passe créés par la direction, et ne voit que le formulaire
  de **son** agence. Elle ne peut relire aucun récap ni aucun total, ni envoyer pour une autre agence :
  c'est bloqué par les règles Firebase ([`firestore.rules`](firestore.rules)), pas seulement caché.

Agences créées automatiquement à la première connexion de la direction : **Tremblay** et **Paris 19**.

Mise en service : voir [FIREBASE.md](FIREBASE.md).
