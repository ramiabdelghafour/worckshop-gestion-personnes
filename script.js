
const personnes = JSON.parse(localStorage.getItem("personnes")) || [];

const form = document.getElementById("personForm");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const resetBtn = document.getElementById("resetBtn");

const cards = document.getElementById("cards");

personnes.forEach(p => createCard(p));

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let nom = document.getElementById("nom");
  let prenom = document.getElementById("prenom");
  let naissance = document.getElementById("naissance");
  let adresse = document.getElementById("adresse");
  let ville = document.getElementById("ville");
  let photo = document.getElementById("photo");

  const photoURL = URL.createObjectURL(photo.files[0]);

  const personne = {
    nom: nom.value,
    prenom: prenom.value,
    naissance: naissance.value,
    adresse: adresse.value,
    ville: ville.value,
    photo: photoURL
  };

  personnes.push(personne);
  localStorage.setItem("personnes", JSON.stringify(personnes));

  createCard(personne);

  form.reset();
});

function createCard(personne) {
  let card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="photo"><img src="${personne.photo}"></div>
    <div class="name">${personne.prenom} ${personne.nom}</div>
    <div class="info"><b>Date de naissance:</b> ${personne.naissance}</div>
    <div class="info"><b>Adresse:</b> ${personne.adresse}</div>
    <div class="info"><b>Ville:</b> ${personne.ville}</div>
  `;

  cards.appendChild(card);
}

