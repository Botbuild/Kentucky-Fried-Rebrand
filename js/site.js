const menuItems = {
  signature: [
    {
      name: "Classic Original Recipe Chicken",
      copy: "The heritage piece: hand-breaded flavor, held to a tighter crispness standard and served with modern pairings.",
      image: "https://images.pexels.com/photos/106343/pexels-photo-106343.jpeg?auto=compress&cs=tinysrgb&w=1100",
      meta: ["11 herbs & spices", "heritage", "$5.99+"]
    },
    {
      name: "Air-Crisp Chicken Option",
      copy: "A lighter-finish preparation with the familiar seasoning profile and a crisp exterior designed for everyday meals.",
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1100&q=82",
      meta: ["lighter finish", "high protein", "$6.49+"]
    },
    {
      name: "Grilled Herb Chicken",
      copy: "Marinated chicken grilled with pepper, garlic, paprika, and herbs for guests who want flavor without breading.",
      image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?auto=format&fit=crop&w=1100&q=82",
      meta: ["grilled", "lean choice", "$6.29+"]
    }
  ],
  bowls: [
    {
      name: "Protein Power Bowl",
      copy: "Chicken, warm grains, sweet corn, roasted vegetables, slaw, and a peppery herb drizzle.",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=82",
      meta: ["36g protein", "balanced", "$8.99"]
    },
    {
      name: "Chicken & Veggie Bowl",
      copy: "A colorful bowl with grilled or Air-Crisp chicken, greens, corn salad, cabbage, carrots, and toasted seasoning.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=82",
      meta: ["fresh veg", "customizable", "$8.49"]
    }
  ],
  wraps: [
    {
      name: "Crispy Chicken Wrap",
      copy: "Crispy seasoned chicken, fresh slaw, pickles, greens, and a light comeback sauce in a warm tortilla.",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1100&q=82",
      meta: ["portable", "crunch", "$5.99"]
    },
    {
      name: "Grilled Chicken Wrap",
      copy: "Grilled herb chicken, romaine, tomato, cabbage, cucumber, and yogurt-pepper sauce.",
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1100&q=82",
      meta: ["lighter", "fresh", "$6.29"]
    }
  ],
  sides: [
    {
      name: "Roasted Vegetables",
      copy: "Carrots, broccoli, peppers, and onions roasted with a savory herb finish.",
      image: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1100&q=82",
      meta: ["hot side", "vegetable-forward", "$2.99"]
    },
    {
      name: "Corn Salad",
      copy: "Sweet corn, herbs, red pepper, lime, and a gentle spice note.",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1100&q=82",
      meta: ["bright", "low sugar", "$2.79"]
    },
    {
      name: "Sweet Potato Wedges",
      copy: "Oven-finished wedges with paprika, black pepper, and a clean salted edge.",
      image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=1100&q=82",
      meta: ["oven-finished", "fiber", "$3.29"]
    },
    {
      name: "Fresh Coleslaw",
      copy: "Cabbage, carrots, herbs, and a lighter dressing with the tang people remember.",
      image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=1100&q=82",
      meta: ["fresh", "classic", "$2.49"]
    }
  ],
  drinks: [
    {
      name: "Unsweetened Tea",
      copy: "Fresh-brewed tea served cold with lemon, mint, or peach essence.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1100&q=82",
      meta: ["0g sugar", "fresh brewed", "$1.99"]
    },
    {
      name: "Fruit Infused Water",
      copy: "Still or sparkling water with citrus, berry, cucumber, or seasonal fruit.",
      image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1100&q=82",
      meta: ["hydrating", "no syrup", "$1.79"]
    },
    {
      name: "Low Sugar Lemonade",
      copy: "A tart lemonade made for refreshment instead of a sugar rush.",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=1100&q=82",
      meta: ["low sugar", "citrus", "$2.29"]
    }
  ]
};

const ingredients = [
  {
    id: "chicken",
    label: "Chicken",
    title: "Chicken with tighter quality standards",
    bullets: ["Prepared in smaller kitchen batches", "Available fried, Air-Crisp, or grilled", "Built to keep the famous seasoning profile intact"]
  },
  {
    id: "spices",
    label: "Herbs & Spices",
    title: "The heritage flavor still leads",
    bullets: ["Peppery, savory, aromatic seasoning", "Used across chicken, bowls, wraps, and select sides", "Secret blend stays secret, ingredient purpose becomes clearer"]
  },
  {
    id: "produce",
    label: "Fresh Produce",
    title: "Vegetables that feel like part of the meal",
    bullets: ["Cabbage, carrots, greens, corn, peppers, and herbs", "Fresh crunch in wraps and bowls", "Roasted side options for a warmer dinner plate"]
  },
  {
    id: "grains",
    label: "Warm Grains",
    title: "A foundation for balanced bowls",
    bullets: ["Adds texture and staying power", "Pairs with chicken and vegetables", "Helps make value meals feel complete"]
  },
  {
    id: "drinks",
    label: "Smarter Drinks",
    title: "Refreshment without the sugar default",
    bullets: ["Unsweetened tea", "Fruit-infused water", "Low sugar lemonade"]
  }
];

const nutritionItems = {
  mains: [
    { name: "Classic Original Recipe Chicken", calories: 390, protein: 28, sodium: 860, price: 5.99 },
    { name: "Air-Crisp Chicken Option", calories: 310, protein: 31, sodium: 690, price: 6.49 },
    { name: "Grilled Herb Chicken", calories: 260, protein: 34, sodium: 520, price: 6.29 },
    { name: "Protein Power Bowl", calories: 540, protein: 36, sodium: 760, price: 8.99 },
    { name: "Grilled Chicken Wrap", calories: 430, protein: 29, sodium: 710, price: 6.29 }
  ],
  sides: [
    { name: "Roasted Vegetables", calories: 110, protein: 4, sodium: 210, price: 2.99 },
    { name: "Corn Salad", calories: 140, protein: 4, sodium: 190, price: 2.79 },
    { name: "Sweet Potato Wedges", calories: 220, protein: 3, sodium: 260, price: 3.29 },
    { name: "Fresh Coleslaw", calories: 130, protein: 2, sodium: 180, price: 2.49 }
  ],
  drinks: [
    { name: "Unsweetened Tea", calories: 0, protein: 0, sodium: 10, price: 1.99 },
    { name: "Fruit Infused Water", calories: 10, protein: 0, sodium: 0, price: 1.79 },
    { name: "Low Sugar Lemonade", calories: 60, protein: 0, sodium: 15, price: 2.29 }
  ]
};

const stores = [
  {
    name: "New KFC Test Kitchen - Downtown",
    address: "124 Market Street",
    features: "Air-Crisp chicken, bowl bar, infused water station",
    distance: "1.4 mi"
  },
  {
    name: "New KFC Family Table - Westside",
    address: "880 Canyon Avenue",
    features: "Family meal bundles, roasted sides, digital pickup",
    distance: "3.8 mi"
  },
  {
    name: "New KFC Express - Campus",
    address: "42 College Walk",
    features: "Wraps, grilled chicken, low-sugar drinks",
    distance: "5.2 mi"
  }
];

const els = {
  navToggle: document.querySelector(".nav-toggle"),
  topNav: document.querySelector(".top-nav"),
  menuTabs: [...document.querySelectorAll(".menu-tabs button")],
  menuShowcase: document.querySelector("#menuShowcase"),
  ingredientButtons: document.querySelector("#ingredientButtons"),
  ingredientDetail: document.querySelector("#ingredientDetail"),
  mainSelect: document.querySelector("#mainSelect"),
  sideSelect: document.querySelector("#sideSelect"),
  drinkSelect: document.querySelector("#drinkSelect"),
  nutritionCard: document.querySelector("#nutritionCard"),
  smartPick: document.querySelector("#smartPick"),
  familyPick: document.querySelector("#familyPick"),
  locatorForm: document.querySelector("#locatorForm"),
  zipInput: document.querySelector("#zipInput"),
  locatorResults: document.querySelector("#locatorResults")
};

function renderMenu(category = "signature") {
  els.menuTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.category === category));
  els.menuShowcase.innerHTML = menuItems[category].map((item) => `
    <article class="menu-card reveal in-view">
      <div class="menu-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="menu-content">
        <h3>${item.name}</h3>
        <p>${item.copy}</p>
        <div class="menu-meta">${item.meta.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
}

function renderIngredients(activeId = ingredients[0].id) {
  const active = ingredients.find((item) => item.id === activeId) || ingredients[0];
  els.ingredientButtons.innerHTML = ingredients.map((item) => `
    <button type="button" class="${item.id === active.id ? "active" : ""}" data-ingredient="${item.id}">${item.label}</button>
  `).join("");
  els.ingredientDetail.innerHTML = `
    <h3>${active.title}</h3>
    <ul>${active.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
  `;
  els.ingredientButtons.querySelectorAll("[data-ingredient]").forEach((button) => {
    button.addEventListener("click", () => renderIngredients(button.dataset.ingredient));
  });
}

function fillSelect(select, items) {
  select.innerHTML = items.map((item, index) => `<option value="${index}">${item.name}</option>`).join("");
}

function selectedMeal() {
  return {
    main: nutritionItems.mains[Number(els.mainSelect.value)],
    side: nutritionItems.sides[Number(els.sideSelect.value)],
    drink: nutritionItems.drinks[Number(els.drinkSelect.value)]
  };
}

function updateNutrition() {
  const meal = selectedMeal();
  const total = Object.values(meal).reduce((sum, item) => ({
    calories: sum.calories + item.calories,
    protein: sum.protein + item.protein,
    sodium: sum.sodium + item.sodium,
    price: sum.price + item.price
  }), { calories: 0, protein: 0, sodium: 0, price: 0 });

  els.nutritionCard.innerHTML = `
    <p class="eyebrow">Your build</p>
    <h3>${meal.main.name}</h3>
    <p>${meal.side.name} with ${meal.drink.name}. A balanced view before you order.</p>
    <div class="nutrition-stats">
      <span><strong>${total.calories}</strong> calories</span>
      <span><strong>${total.protein}g</strong> protein</span>
      <span><strong>${total.sodium}mg</strong> sodium</span>
      <span><strong>$${total.price.toFixed(2)}</strong> estimated price</span>
    </div>
  `;
}

function setMeal(mainName, sideName, drinkName) {
  els.mainSelect.value = nutritionItems.mains.findIndex((item) => item.name === mainName);
  els.sideSelect.value = nutritionItems.sides.findIndex((item) => item.name === sideName);
  els.drinkSelect.value = nutritionItems.drinks.findIndex((item) => item.name === drinkName);
  updateNutrition();
}

function renderStores(zip = "") {
  const heading = zip && zip.length === 5 ? `Launch options near ${zip}` : "Featured launch-market stores";
  els.locatorResults.innerHTML = `
    <p class="eyebrow">${heading}</p>
    ${stores.map((store) => `
      <article class="store-card">
        <div>
          <h3>${store.name}</h3>
          <p>${store.address}</p>
          <p>${store.features}</p>
        </div>
        <span>${store.distance}</span>
      </article>
    `).join("")}
  `;
}

function setupRevealAnimation() {
  const revealEls = [...document.querySelectorAll(".reveal")];
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((item) => item.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((item) => observer.observe(item));
}

els.navToggle.addEventListener("click", () => {
  const expanded = els.navToggle.getAttribute("aria-expanded") === "true";
  els.navToggle.setAttribute("aria-expanded", String(!expanded));
  document.body.classList.toggle("menu-open", !expanded);
});

els.topNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.body.classList.remove("menu-open");
    els.navToggle.setAttribute("aria-expanded", "false");
  }
});

els.menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderMenu(tab.dataset.category));
});

[els.mainSelect, els.sideSelect, els.drinkSelect].forEach((select) => {
  select.addEventListener("change", updateNutrition);
});

els.smartPick.addEventListener("click", () => {
  setMeal("Grilled Herb Chicken", "Roasted Vegetables", "Fruit Infused Water");
});

els.familyPick.addEventListener("click", () => {
  setMeal("Classic Original Recipe Chicken", "Fresh Coleslaw", "Low Sugar Lemonade");
});

els.locatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderStores(els.zipInput.value.trim());
});

fillSelect(els.mainSelect, nutritionItems.mains);
fillSelect(els.sideSelect, nutritionItems.sides);
fillSelect(els.drinkSelect, nutritionItems.drinks);
renderMenu();
renderIngredients();
updateNutrition();
renderStores();
setupRevealAnimation();
