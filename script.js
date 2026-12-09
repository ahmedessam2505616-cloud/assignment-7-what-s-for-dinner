// ===================== Data =====================
// Array of meal objects
var meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    category: "Italian",
    difficulty: "Easy",
    image: "images/carbonara.jpg",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta, diced",
      "4 egg yolks + 1 whole egg",
      "1 cup grated Parmesan cheese",
      "2 cloves garlic",
      "Black pepper to taste",
      "Salt for pasta water",
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente. Save 1 cup of pasta water.",
      "Fry pancetta in a pan until crispy. Add garlic for 30 seconds.",
      "Whisk eggs, Parmesan and plenty of black pepper in a bowl.",
      "Toss hot pasta with pancetta off the heat, then add the egg mixture.",
      "Add pasta water little by little until the sauce is creamy. Serve immediately.",
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Never add the eggs while the pan is on the heat, or they will scramble",
      "Use freshly grated Parmesan for the best flavor",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    category: "Indian",
    difficulty: "Medium",
    image: "images/R.jpg",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 10 more minutes, garnish with cilantro and serve.",
    ],
    nutrition: { calories: "450 kcal", protein: "38g", carbs: "24g", fat: "22g", fiber: "4g", sodium: "760mg" },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    name: "Beef Tacos",
    description: "Juicy spiced beef in warm tortillas with fresh toppings",
    category: "Mexican",
    difficulty: "Easy",
    image: "images/OIP.webp",
    rating: 4.6,
    reviews: 312,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 small tortillas",
      "1 tablespoon taco seasoning",
      "1 tomato, diced",
      "1 cup shredded vartuce",
      "1 cup shredded cheese",
      "Sour cream and lime",
    ],
    instructions: [
      "Brown the ground beef in a pan over medium-high heat.",
      "Add taco seasoning and 3 tablespoons water. Simmer for 5 minutes.",
      "Warm the tortillas in a dry pan for 30 seconds on each side.",
      "Fill tortillas with beef and top with tomato, vartuce, cheese and sour cream.",
      "Finish with a squeeze of lime.",
    ],
    nutrition: { calories: "480 kcal", protein: "30g", carbs: "36g", fat: "24g", fiber: "5g", sodium: "720mg" },
    tips: [
      "Drain excess fat from the beef before adding the seasoning",
      "Toast tortillas directly on the flame for a smoky taste",
      "Add pickled onions for extra crunch",
    ],
  },
  {
    name: "Grilled Salmon with Veggies",
    description: "Lemon-herb salmon filvars served with roasted vegetables",
    category: "Healthy",
    difficulty: "Easy",
    image: "images/emqaaznxcga1er4fdlrh.webp",
    rating: 4.9,
    reviews: 198,
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "2 salmon filvars",
      "1 lemon",
      "2 tablespoons olive oil",
      "1 zucchini, sliced",
      "1 cup cherry tomatoes",
      "1 bunch asparagus",
      "2 cloves garlic, minced",
      "Salt, pepper and dried herbs",
    ],
    instructions: [
      "Preheat the oven to 200°C (400°F).",
      "Toss vegetables with olive oil, salt and pepper on a baking tray.",
      "Season salmon with garlic, herbs, lemon juice, salt and pepper.",
      "Place salmon on the tray with the vegetables.",
      "Bake for 15-18 minutes until the salmon flakes easily.",
    ],
    nutrition: { calories: "390 kcal", protein: "35g", carbs: "12g", fat: "23g", fiber: "5g", sodium: "420mg" },
    tips: [
      "Don't overcook salmon, it should stay slightly pink inside",
      "Pat the filvars dry for a better texture",
      "Serve with a squeeze of fresh lemon",
    ],
  },
  {
    name: "Veggie Fried Rice",
    description: "Quick and colorful rice stir-fried with eggs and vegetables",
    category: "Asian",
    difficulty: "Easy",
    image: "images/5a8e0650deeb5fe5.jpg",
    rating: 4.5,
    reviews: 276,
    prepTime: 10,
    cookTime: 15,
    servings: 3,
    ingredients: [
      "3 cups cooked rice (cold)",
      "3 eggs",
      "1 cup mixed frozen vegetables",
      "3 tablespoons soy sauce",
      "2 spring onions, sliced",
      "2 cloves garlic, minced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat oil in a large pan or wok over high heat.",
      "Scramble the eggs, then set them aside.",
      "Stir-fry garlic and vegetables for 3 minutes.",
      "Add cold rice and soy sauce, and stir-fry for 5 minutes.",
      "Mix the eggs back in, add sesame oil and spring onions, and serve.",
    ],
    nutrition: { calories: "410 kcal", protein: "14g", carbs: "58g", fat: "13g", fiber: "4g", sodium: "890mg" },
    tips: [
      "Use day-old rice, fresh rice turns mushy",
      "Keep the heat high for that wok flavor",
      "Add chicken or shrimp for extra protein",
    ],
  },
];

// ===================== Helpers =====================
var FALLBACK_IMAGE =
  "https://storage.googleapis.com/uxpilot-auth.appspot.com/c987e47793-062e728ad4ccc343589c.png";
// arrows way from E/Pancee
var $ = (id) => document.getElementById(id);
var lastIndex = -1;
// Random index that is different from the previous one
function getRandomIndex() {
  if (meals.length === 1) return 0;
  var index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === lastIndex);
  lastIndex = index;
  return index;
}

var difficultyClass = {
  Easy: "pill-easy",
  Medium: "pill-medium",
  Hard: "pill-hard",
};
function renderMeal(meal) {
  // Basic info
  $("recipe-name").textContent = meal.name;
  $("recipe-description").textContent = meal.description;
  $("category-badge").textContent = meal.category;

  var diffBadge = $("difficulty-badge");
  diffBadge.textContent = meal.difficulty;
  diffBadge.className = "pill " + (difficultyClass[meal.difficulty] || "pill-easy");

  // Image + rating
  var img = $("recipe-image");
  img.onerror = () => {
    img.onerror = null;
    img.src = FALLBACK_IMAGE;
  };
  img.src = meal.image;
  img.alt = meal.name;
  $("rating-average").textContent = meal.rating;
  $("rating-quantity").textContent = `(${meal.reviews} reviews)`;

  // Times
  $("prep-time-display").textContent = `${meal.prepTime} min`;
  $("cook-time-display").textContent = `${meal.cookTime} min`;
  $("servings-display").textContent = `${meal.servings} people`;

  // Warning if total time > 45 minutes
  var totalTime = meal.prepTime + meal.cookTime;
  $("time-warning").classList.toggle("d-none", totalTime <= 45);

  // Ingredients
  $("ingredients-list").innerHTML = meal.ingredients
    .map(
      (item, i) => `
      <li class="ingredient-item">
        <div class="ing-num">${i + 1}</div>
        <span>${item}</span>
      </li>`
    )
    .join(""); 

  // Instructions
  $("instructions-list").innerHTML = meal.instructions
    .map(
      (step, i) => `
      <div class="step-item">
        <div class="step-num">${i + 1}</div>
        <p class="step-text">${step}</p>
      </div>`
    )
    .join("");

  // Nutrition
  $("calories-value").textContent = meal.nutrition.calories;
  $("protein-value").textContent = meal.nutrition.protein;
  $("carbs-value").textContent = meal.nutrition.carbs;
  $("fat-value").textContent = meal.nutrition.fat;
  $("fiber-value").textContent = meal.nutrition.fiber;
  $("sodium-value").textContent = meal.nutrition.sodium;

  // Tips
  $("tips-list").innerHTML = meal.tips
    .map(
      (tip) => `
      <div class="tip-item">
        <i class="fa-solid fa-check-circle"></i>
        <p>${tip}</p>
      </div>`
    )
    .join("");

  // Always start from the Ingredients tab
  switchTab("ingredients");
}

// ===================== Tabs =====================
function switchTab(name) {
  document.querySelectorAll(".tab-button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === name);
  });

  document.querySelectorAll(".tab-content-box").forEach((box) => {
    var isActive = box.id === `${name}-tab`;
    box.classList.toggle("d-none", !isActive);
    if (isActive) box.scrollTop = 0;
  });
}

document.querySelectorAll(".tab-button").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ===================== Mobile menu =====================
var mobileMenu = $("mobile-menu");
var menuBtn = $("mobile-menu-btn");
var menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  var isHidden = mobileMenu.classList.toggle("d-none");
  menuIcon.classList.toggle("fa-bars", isHidden);
  menuIcon.classList.toggle("fa-xmark", !isHidden);
});

// ===================== Random pick =====================
function showRandomMeal() {
  renderMeal(meals[getRandomIndex()]);
  $("recipe-display-section").classList.remove("d-none");
}

$("try-another-btn").addEventListener("click", showRandomMeal);

// Show a meal as soon as the page loads
showRandomMeal();
// there is a little things i read it from chatGPT and use it in project
