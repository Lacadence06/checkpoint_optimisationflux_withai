/**
 * scripts.js – Scripts communs au projet (cartes de prix)
 */

/**
 * Crée une carte de prix réutilisable (composant DOM).
 * @param {Object} options
 * @param {string} options.title - Nom du plan
 * @param {string} options.price - Tarif affiché (ex: "$9.99 /mois")
 * @param {string[]} options.features - Liste des éléments inclus
 * @param {string} [options.buttonText="Choisir"] - Texte du bouton
 * @param {Function} [options.onButtonClick] - Callback au clic sur le bouton
 * @returns {HTMLElement} Élément DOM de la carte
 */
function Card({ title, price, features, buttonText = "Choisir", onButtonClick }) {
  const card = document.createElement("div");
  card.className = "pricing-card";

  const titleEl = document.createElement("h2");
  titleEl.className = "pricing-card__title";
  titleEl.textContent = title;

  const priceEl = document.createElement("p");
  priceEl.className = "pricing-card__price";
  priceEl.textContent = price;

  const list = document.createElement("ul");
  list.className = "pricing-card__features";
  (features || []).forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });

  const btn = document.createElement("button");
  btn.className = "pricing-card__btn";
  btn.textContent = buttonText;
  btn.type = "button";
  btn.addEventListener("click", function () {
    if (typeof onButtonClick === "function") {
      onButtonClick({ title, price, features });
    } else {
      console.log("Carte cliquée:", title);
    }
  });

  card.appendChild(titleEl);
  card.appendChild(priceEl);
  card.appendChild(list);
  card.appendChild(btn);

  return card;
}

/**
 * Données des plans pour la page composant (exemple).
 */
var PLANS_EXAMPLE = [
  {
    title: "Basic",
    price: "9,99 € /mois",
    features: ["1 Go de stockage", "Support basique", "Fonctionnalités de base"],
    buttonText: "Essai gratuit",
  },
  {
    title: "Pro",
    price: "19,99 € /mois",
    features: ["10 Go de stockage", "Support prioritaire", "Toutes les fonctionnalités"],
    buttonText: "Commencer",
  },
  {
    title: "Enterprise",
    price: "Sur devis",
    features: ["Stockage illimité", "Support dédié", "SLA personnalisé"],
    buttonText: "Nous contacter",
  },
];

/**
 * Remplit le conteneur #cards-container avec les cartes des plans (si présent).
 */
function renderCardsContainer() {
  var container = document.getElementById("cards-container");
  if (!container) return;
  PLANS_EXAMPLE.forEach(function (plan) {
    var cardEl = Card({
      title: plan.title,
      price: plan.price,
      features: plan.features,
      buttonText: plan.buttonText,
      onButtonClick: function (data) {
        alert("Plan sélectionné : " + data.title);
      },
    });
    container.appendChild(cardEl);
  });
}

/**
 * Attache le comportement au bouton "Start Trial" de index.html (si présent).
 */
function initTrialButton() {
  var btn = document.getElementById("trial-btn");
  if (!btn) return;
  btn.addEventListener("click", function () {
    alert("Start Trial clicked!");
  });
}

// Exécution au chargement du DOM
document.addEventListener("DOMContentLoaded", function () {
  initTrialButton();
  renderCardsContainer();
});
