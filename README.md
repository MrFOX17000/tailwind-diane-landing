# Diane — Fashion Landing (TailwindCSS)

[Lien projet :](https://mrfox17000.github.io/tailwind-diane-landing/)

Landing page **responsive** pour la marque de vêtements **Diane**.  
Construite en **HTML5 + TailwindCSS**, avec **Montserrat** (Google Fonts) et **Font Awesome** pour les icônes.

---

## ✨ Aperçu rapide

- Bandeau promo avec timer visuel
- Header avec navigation (Men/Women/Kids/Gifts) + icônes (recherche, panier, login)
- **Hero** plein écran (image de couverture, CTA “Shop now”)
- Section **New Collection** (6 cartes produits, grilles responsives)
- Bloc éditorial **Wear to wedding** (image + CTA)
- 3 vignettes catégories **Men/Women/Kids**
- Footer informatif + formulaire newsletter
- Barre légale finale (copyright, T&C, hiring)

---

## 📚 Contexte

Projet réalisé dans le cadre de ma formation sur [Dyma](https://dyma.fr).  
Un grand merci à l’équipe Dyma pour leurs contenus pédagogiques clairs et concrets 🙌

---

## ▶️ Installation & démarrage

### 1) Installer

npm install

### 2) Lancer en dev (watch)

npm start

### Ouvre ensuite index.html dans ton navigateur

---

## 🧰 Stack & dépendances

- **HTML5**
- **TailwindCSS** (build local → `output.css`)
- **Google Fonts** : `Montserrat`
- **Font Awesome** (via kit)

---

## 🗂 Structure du projet

.
├─ src/
│ └─ index.html
│ └─ styles.css  
│ └─ output.css.css # @import "tailwindcss";
├─ assets/
│ └─ images/
│ ├─ hero.jpg
│ ├─ product-1.jpg ... product-6.jpg
│ ├─ wedding.png
│ ├─ man.jpg
│ ├─ woman.jpg
│ └─ kids.jpg
├─ package-lock.json
└─ package.json

---

## 🧪 Points techniques Tailwind notables

- Background images utilitaires : bg-[url('./assets/images/hero.jpg')]

- Grilles responsives avec flex / basis-96 / gap-x-4

- Effets hover underline avec pseudo-éléments via after:...

- Spacing custom : h-76 → pense à l’extend.spacing (voir config)

---

## 📸 Screenshots

Un design épuré et moderne, pensé pour refléter l’identité d’une marque de vêtements premium.

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)

---

## 🎯 Objectifs pédagogiques

- Construire une landing e-commerce mobile-first

- Maîtriser Tailwind (layout, spacing, typographie, images de fond)

- Gérer un design réactif propre sans framework JS

---

## 👨‍💻 Auteur

Projet réalisé par **Mathias**  
📚 Formation [Dyma](https://dyma.fr)

---

## 📫 Contact

- [LinkedIn](https://www.linkedin.com/in/mathias-renard-70a919239/)
- [GitHub](https://github.com/MrFOX17000)
- [E-mail](mailto:renardmathias2@gmail.com)
