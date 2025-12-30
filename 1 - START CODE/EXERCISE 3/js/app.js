 
const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  const card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = randomColor;

  // 2 - Set card text
  const text = document.createElement("p");
  text.textContent = "description";
  
  // 3 - Set card footer
  const footer = document.createElement("div");
  footer.className = "card-footer";

  const btnRemove = document.createElement("button");
  btnRemove.textContent = "Remove Card";

  //  4 - Manage footer button
  btnRemove.addEventListener("click", () => {
  card.remove();
  });

  footer.appendChild(btnRemove);
  // 5 - Add card to containers
  footer.appendChild(btnRemove);

  // 5 - Add card to containers
  card.appendChild(text);
  card.appendChild(footer);

  const container = document.querySelector(".container");
  container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);
