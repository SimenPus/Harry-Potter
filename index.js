const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");
const form = document.getElementById("searchForm");

function searchCharacter() {
  const name = input.value.toLowerCase();

  fetch("https://hp-api.onrender.com/api/characters")
    .then(res => res.json())
    .then(data => {
      const character = data.find(c => c.name.toLowerCase().includes(name));

      if (!character) {
        result.innerHTML = "Fant ingen karakter.";
        return;
      }

      result.innerHTML = `
        <h2>${character.name}</h2>
        <p>Hus: ${character.house}</p>
        <p>Art: ${character.species}</p>
        <p>Kjønn: ${character.gender}</p>
        <p>Født: ${character.dateOfBirth}</p>
        <p>Patronus: ${character.patronus}</p>
        <p>Skuespiller: ${character.actor}</p>
        <p>Student: ${character.hogwartsStudent}</p>
        <p>Ansatt: ${character.hogwartsStaff}</p>
        <img src="${character.image}" width="150">
      `;
    });
}


button.addEventListener("click", searchCharacter);



var inputt = document.getElementById("searchInput");
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("searchBtn").click();
  }
});

