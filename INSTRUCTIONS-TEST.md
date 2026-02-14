# Instructions pour tester la carte de prix

## Test en HTML (vanilla)

1. **Une seule carte (index.html)**  
   Ouvrir `index.html` dans le navigateur. Le bouton "Start Trial" affiche une alerte au clic.

2. **Composant réutilisable (plusieurs cartes)**  
   Ouvrir `pricing-card-component.html` dans le navigateur. Vous verrez 3 cartes (Basic, Pro, Enterprise). Chaque bouton affiche une alerte avec le nom du plan.

3. **Utiliser le composant dans votre propre page**  
   - Copier les styles `.pricing-card*` et `.pricing-grid` dans votre CSS.  
   - Copier la fonction `Card({ title, price, features, buttonText, onButtonClick })` dans votre JS.  
   - Créer un conteneur (ex: `<div id="cards-container" class="pricing-grid"></div>`) et ajouter des cartes :

```javascript
const container = document.getElementById("cards-container");
const card = Card({
  title: "Mon Plan",
  price: "29 € /mois",
  features: ["Option A", "Option B"],
  buttonText: "Souscrire",
  onButtonClick: (data) => console.log("Choisi:", data.title)
});
container.appendChild(card);
```

---

## Test en React

1. Créer un composant `PricingCard.jsx` :

```jsx
import React from "react";
import "./PricingCard.css"; // reprendre les styles .pricing-card* du HTML

export function PricingCard({ title, price, features = [], buttonText = "Choisir", onButtonClick }) {
  return (
    <div className="pricing-card">
      <h2 className="pricing-card__title">{title}</h2>
      <p className="pricing-card__price">{price}</p>
      <ul className="pricing-card__features">
        {features.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <button
        type="button"
        className="pricing-card__btn"
        onClick={() => onButtonClick?.({ title, price, features })}
      >
        {buttonText}
      </button>
    </div>
  );
}
```

2. Utilisation dans une page :

```jsx
<PricingCard
  title="Pro"
  price="19,99 € /mois"
  features={["10 Go", "Support prioritaire"]}
  buttonText="Commencer"
  onButtonClick={(data) => alert("Plan : " + data.title)}
/>
```

3. Copier les règles CSS du fichier `pricing-card-component.html` (bloc `.pricing-card` à `.pricing-card__btn:focus`) dans `PricingCard.css`.

---

## Vérifications rapides

- **Responsive** : Redimensionner la fenêtre ; les cartes s’adaptent (grille avec `minmax(260px, 1fr)` dans `pricing-card-component.html`).  
- **Boutons** : Clic sur chaque bouton → alerte ou callback exécuté.  
- **Accessibilité** : Le bouton a un `outline` au focus (tabulation).
