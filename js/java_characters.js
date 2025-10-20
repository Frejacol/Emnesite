const characterData = {
  max: {
    name: "MAX SHOMER",
    image: "images/Max.webp",
    description:
      "Max Shomer is a strict but skilled World Coffee Association judge in Good Coffee, Great Coffee. He tests players' latte art skills and occasionally shows appreciation for well-made coffee, adding a mix of challenge and depth to the game's story.",
  },
  maisie: {
    name: "MAISIE",
    image: "images/Maisie.webp",
    description:
      "Maisie is a cheerful character in Good Coffee, Great Coffee who owns the café 'A Cup of Maisie'. She helps teach players the basics of running a coffee shop and participates in competitions like the WCA trials. After her café closes, she explores new hobbies, reflecting her resilient and upbeat personality.",
  },
  teddy: {
    name: "TEDDY",
    image: "images/Teddy.webp",
    description:
      "Teddy is a friendly and enthusiastic character in Good Coffee, Great Coffee. He works at the World Coffee Association and often supports the player with tips and encouragement, adding a lighthearted and helpful presence to the game.",
  },
  oscar: {
    name: "OSCAR BREWMAN",
    image: "images/Oscar.webp",
    description: "Oscar Brewman is a competitive and confident World Coffee Association judge in Good Coffee, Great Coffee. He often rivals Max and challenges players in coffee-making trials, adding tension and excitement to the story.",
  },
  carl: {
    name: "CARL",
    image: "images/Carl.webp",
    description:
      "Carl is a laid-back and friendly character in Good Coffee, Great Coffee. He works alongside the player in coffee competitions, offering advice, encouragement, and support, and his easygoing personality provides a calming presence amid the challenges of running a café.",
  },
  judy: {
    name: "JUDY BEAN",
    image: "images/Judy.webp",
    description: "Judy Bean is an energetic and quirky character in Good Coffee, Great Coffee. She is a barista with a playful personality who interacts with the player throughout the game, bringing humor and charm to the café experience.",
  },
};

// Hent modal elementer
const modal = document.getElementById("characterModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");
const closeBtn = document.querySelector(".close");
const characterCards = document.querySelectorAll(".characterCards");

// Åbn modal når der klikkes på et kort
characterCards.forEach((card) => {
  card.addEventListener("click", function (e) {
    e.preventDefault();
    const character = this.dataset.character;
    const data = characterData[character];

    if (data) {
      modalImage.src = data.image;
      modalImage.alt = data.name;
      modalName.textContent = data.name;
      modalDescription.textContent = data.description;
      modal.style.display = "block";
    }
  });
});

// Luk modal ved klik på X
closeBtn.onclick = function () {
  modal.style.display = "none";
};
