const coffeeData = {
  prettyInPink: {
    title: "Pretty In Pink",
    image: "images/Pretty_in_Pink.webp",
    imageAlt: "A picture of a drink from the game called Pretty In Pink",
    secondaryImage1: "images/NPimage_result.webp",
    secondaryImage1Alt: "Neapolitan",
    secondaryImage2: "images/CDimage_result.webp",
    secondaryImage2Alt: "Chocolate Delight",
    howTo: "Brew an espresso in a small glass. Then pour the espresso into a large glass. Add 4 pumps of strawberry syrup and 6 parts cold milk. Decorate it with whipped cream and strawberry slices.",
    ingerdient1: "Espresso",
    ingredientAmount1: "1 Cup",
    ingerdient2: "Strawberry Syrup",
    ingredientAmount2: "4 Pumps",
    ingerdient3: "Whole Milk",
    ingredientAmount3: "6 Parts",
    ingerdient4: "Whipped Creme",
    ingredientAmount4: "",
    ingerdient5: "Strawberry Slices",
    ingredientAmount5: "",
    ingerdient6: "",
    ingredientAmount6: "",
    ingerdient7: "",
    ingredientAmount7: "",
    ingerdient8: "",
    ingredientAmount8: "",
  },

  neapolitan: {
    title: "Neapolitan",
    image: "images/NPimage_result.webp",
    imageAlt: "A picture of a drink from the game called Neapolitan",
    secondaryImage1: "images/CDimage_result.webp",
    secondaryImage1Alt: "Chocolate Delight",
    secondaryImage2: "images/Pretty_in_Pink.webp",
    secondaryImage2Alt: "Pretty In Pink",
    howTo:
      "Brew an espresso in a small glass. Then, add 2 scoops of strawberry puree into a large glass. After, add espresso, 4 pumps of chocolate syrup. and 4 parts cold milk. Decorate it with whipped cream, strawberry slices. chocolate chips, and a vanilla bean.",
    ingerdient1: "Strawberry Puree",
    ingredientAmount1: "2 Scoops",
    ingerdient2: "Espresso",
    ingredientAmount2: "1 Cup",
    ingerdient3: "Chocolate Syrup",
    ingredientAmount3: "4 Pumps",
    ingerdient4: "Whole Milk",
    ingredientAmount4: "6 Parts",
    ingerdient5: "Whipped Creme",
    ingredientAmount5: "",
    ingerdient6: "Strawberry Slices",
    ingredientAmount6: "",
    ingerdient7: "Chocolate Chips",
    ingredientAmount7: "",
    ingerdient8: "Vanilla Bean",
    ingredientAmount8: "",
  },

  chocolateDelight: {
    title: "Chocolate Delight",
    image: "images/CDimage_result.webp",
    imageAlt: "A picture of a drink from the game called Chocolate Delight",
    secondaryImage1: "images/Pretty_in_Pink.webp",
    secondaryImage1Alt: "Pretty In Pink",
    secondaryImage2: "images/NPimage_result.webp",
    secondaryImage2Alt: "Neapolitan",
    howTo: "Brew an espresso in a small glass. Then, pour the espresso into a large glass. Add 4 pumps of chocolate syrup and 6 parts cold milk. Decorate it with whipped cream, chocolate chips, and cocoa powder.",
    ingerdient1: "Espresso",
    ingredientAmount1: "1 Cup",
    ingerdient2: "Chocolate Syrup",
    ingredientAmount2: "4 Pumps",
    ingerdient3: "Whole Milk",
    ingredientAmount3: "6 Parts",
    ingerdient4: "Whipped Creme",
    ingredientAmount4: "",
    ingerdient5: "Chocolate Chips",
    ingredientAmount5: "",
    ingerdient6: "Cocoa Powder",
    ingredientAmount6: "",
    ingerdient7: "",
    ingredientAmount7: "",
    ingerdient8: "",
    ingredientAmount8: "",
  },
};

const coffeeKeys = ["prettyInPink", "chocolateDelight", "neapolitan"];
let currentIndex = 0;

const primaryImage = document.getElementById("coffee_img1");
const secondaryImage1 = document.getElementById("coffee_img2");
const secondaryImage2 = document.getElementById("coffee_img3");
const coffeeName = document.getElementById("coffee_name");
const coffeeHowTo = document.getElementById("coffee_howTo");
const coffeeIngerdient1 = document.getElementById("ingredient1");
const coffeeIngerdient2 = document.getElementById("ingredient2");
const coffeeIngerdient3 = document.getElementById("ingredient3");
const coffeeIngerdient4 = document.getElementById("ingredient4");
const coffeeIngerdient5 = document.getElementById("ingredient5");
const coffeeIngerdient6 = document.getElementById("ingredient6");
const coffeeIngerdient7 = document.getElementById("ingredient7");
const coffeeIngerdient8 = document.getElementById("ingredient8");
const coffeeAmount1 = document.getElementById("amount1");
const coffeeAmount2 = document.getElementById("amount2");
const coffeeAmount3 = document.getElementById("amount3");
const coffeeAmount4 = document.getElementById("amount4");
const coffeeAmount5 = document.getElementById("amount5");
const coffeeAmount6 = document.getElementById("amount6");
const coffeeAmount7 = document.getElementById("amount7");
const coffeeAmount8 = document.getElementById("amount8");
const wrapper1 = document.getElementById("ingredient1_wrapper");
const wrapper2 = document.getElementById("ingredient2_wrapper");
const wrapper3 = document.getElementById("ingredient3_wrapper");
const wrapper4 = document.getElementById("ingredient4_wrapper");
const wrapper5 = document.getElementById("ingredient5_wrapper");
const wrapper6 = document.getElementById("ingredient6_wrapper");
const wrapper7 = document.getElementById("ingredient7_wrapper");
const wrapper8 = document.getElementById("ingredient8_wrapper");

function updateCoffee(coffeeKey) {
  const data = coffeeData[coffeeKey];

  if (data) {
    primaryImage.src = data.image;
    primaryImage.alt = data.imageAlt;
    secondaryImage1.src = data.secondaryImage1;
    secondaryImage1.alt = data.secondaryImage1Alt;
    secondaryImage2.src = data.secondaryImage2;
    secondaryImage2.alt = data.secondaryImage2Alt;
    primaryImage.src = data.image;
    primaryImage.alt = data.imageAlt;
    coffeeName.textContent = data.title;
    coffeeHowTo.textContent = data.howTo;
    setIngredient(wrapper1, coffeeIngerdient1, coffeeAmount1, data.ingerdient1, data.ingredientAmount1);
    setIngredient(wrapper2, coffeeIngerdient2, coffeeAmount2, data.ingerdient2, data.ingredientAmount2);
    setIngredient(wrapper3, coffeeIngerdient3, coffeeAmount3, data.ingerdient3, data.ingredientAmount3);
    setIngredient(wrapper4, coffeeIngerdient4, coffeeAmount4, data.ingerdient4, data.ingredientAmount4);
    setIngredient(wrapper5, coffeeIngerdient5, coffeeAmount5, data.ingerdient5, data.ingerdientAmount5);
    setIngredient(wrapper6, coffeeIngerdient6, coffeeAmount6, data.ingerdient6, data.ingredientAmount6);
    setIngredient(wrapper7, coffeeIngerdient7, coffeeAmount7, data.ingerdient7, data.ingredientAmount7);
    setIngredient(wrapper8, coffeeIngerdient8, coffeeAmount8, data.ingerdient8, data.ingredientAmount8);
  }
}

function setIngredient(wrapper, element, amountElement, text, amount) {
  if (text) {
    element.textContent = text;
    if (amountElement && amount) {
      amountElement.textContent = amount;
      amountElement.style = "display:flex; justify-content:center;";
    } else {
      amountElement.style.display = "none";
    }
    wrapper.style.display = "flex";
  } else {
    wrapper.style.display = "none";
    amountElement.style.display = "none";
  }
}

document.getElementById("nextKnap").addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % coffeeKeys.length;
  updateCoffee(coffeeKeys[currentIndex]);
});

document.getElementById("prevKnap").addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + coffeeKeys.length) % coffeeKeys.length;
  updateCoffee(coffeeKeys[currentIndex]);
});
