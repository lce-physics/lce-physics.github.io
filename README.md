# Maths & Physique

Site statique (HTML/CSS/JS, sans outil de build) pour GitHub Pages.

## Structure

```
index.html                      Accueil (aperçu Physique + Mathématiques)
assets/site.css                 Design commun (menu + pages)
assets/site.js                  Barre de menu + liste de toutes les pages (aperçus)
physique/index.html             Aperçu Physique
physique/onde-stationnaire.html
physique/ondes-longitudinales.html
physique/conversions.html
physique/formules.html
maths/index.html                Aperçu Mathématiques
maths/7/nombres-relatifs.html   7G/7C
maths/7/fractions.html
maths/6/calcul-litteral.html    6G/6C
maths/6/equations.html
maths/5/identites-remarquables.html   5G/5C
maths/5/puissances.html
```

## Ajouter ou terminer une page

1. Créer (ou remplacer) le fichier HTML, par ex. `maths/6/equations.html`.
2. Dans le `<head>`, garder ces deux lignes (avec le bon nombre de `../`) :
   ```html
   <link rel="stylesheet" href="../../assets/site.css">
   <script src="../../assets/site.js" defer></script>
   ```
3. Dans `assets/site.js`, ajouter la page à la liste `SITE` ou passer `ready: false` à `ready: true`.

La page d’accueil et les pages d’aperçu (Physique, Mathématiques) se mettent à jour automatiquement.
Aucune autre page n’est à modifier.
