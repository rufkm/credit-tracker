let cards = JSON.parse(localStorage.getItem("cards")) || [];
let editIndex = null;

const cardName = document.getElementById("cardName");
const cardCompany = document.getElementById("cardCompany");
const cardCategory = document.getElementById("cardCategory");
const cardLimit = document.getElementById("cardLimit");
const cardDate = document.getElementById("cardDate");
const addCardBtn = document.getElementById("addCardBtn");
const cardsTableBody = document.querySelector("#cardsTable tbody");
const totalCreditElem = document.getElementById("totalCredit");
const totalUtilizationElem = document.getElementById("totalUtilization");

function calculateNextDate(dateStr) {
  const date = new Date(dateStr);
  date.setFullYear(date.getFullYear() + 2);
  return date.toISOString().split('T')[0];
}

function renderCards() {
  cardsTableBody.innerHTML = "";
  let totalCredit = 0;

  cards.forEach((card, index) => {
    const thirtyPercent = (card.limit * 0.3).toFixed(2);
    totalCredit += card.limit;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${card.name}</td>
      <td>${card.company}</td>
      <td>${card.category}</td>
      <td>$${card.limit}</td>
      <td>$${thirtyPercent}</td>
      <td>${card.date}</td>
      <td>${calculateNextDate(card.date)}</td>
      <td>
        <button class="edit-btn" data-index="${index}">Edit</button>
        <button class="delete-btn" data-index="${index}">Delete</button>
      </td>
    `;
    cardsTableBody.appendChild(row);
  });

  totalCreditElem.textContent = totalCredit.toFixed(2);
  totalUtilizationElem.textContent = (totalCredit * 0.3).toFixed(2);

  // Add button event listeners after rendering
  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      editIndex = e.target.dataset.index;
      const card = cards[editIndex];
      cardName.value = card.name;
      cardCompany.value = card.company;
      cardCategory.value = card.category;
      cardLimit.value = card.limit;
      cardDate.value = card.date;
      addCardBtn.textContent = "Save Changes";
    });
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      if (confirm("Are you sure you want to delete this card?")) {
        cards.splice(index, 1);
        localStorage.setItem("cards", JSON.stringify(cards));
        renderCards();
      }
    });
  });
}

addCardBtn.addEventListener("click", () => {
  const newCard = {
    name: cardName.value,
    company: cardCompany.value,
    category: cardCategory.value,
    limit: parseFloat(cardLimit.value),
    date: cardDate.value
  };

  if (!newCard.name || !newCard.company || !newCard.category || !newCard.limit || !newCard.date) {
    alert("Please fill in all fields");
    return;
  }

  if (editIndex !== null) {
    cards[editIndex] = newCard;
    editIndex = null;
    addCardBtn.textContent = "Add Card";
  } else {
    cards.push(newCard);
  }

  localStorage.setItem("cards", JSON.stringify(cards));
  renderCards();

  cardName.value = "";
  cardCompany.value = "";
  cardCategory.value = "";
  cardLimit.value = "";
  cardDate.value = "";
});

renderCards();

