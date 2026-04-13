const input = document.getElementById("pokemonInput");
const button = document.getElementById("searchBtn");
const card = document.getElementById("card");

button.addEventListener("click", fetchPokemon);

function fetchPokemon() {
  const name = input.value.toLowerCase().trim();

  if (!name) {
    card.innerHTML = '<p class="text-red-500">Please enter a Pokémon name</p>';
    return;
  }


  card.innerHTML = '<p class="text-gray-500">Loading...</p>';

  fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .then((res) => {
      if (!res.ok) throw new Error("Not found");
      return res.json();
    })
    .then((data) => {
      displayPokemon(data);
    })
    .catch(() => {
      card.innerHTML =
        '<p class="text-red-500">Pokémon not found</p>';
    });
}

function displayPokemon(data) {
  const image = data.sprites.front_default;
  const name = data.name.toUpperCase();
  const height = data.height;
  const weight = data.weight;


  const abilities = data.abilities
    .map((item) => item.ability.name)
    .join(", ");

  card.innerHTML = `
    <img src="${image}" alt="${name}" class="mx-auto mb-3">
    <h2 class="text-xl font-bold mb-2">${name}</h2>
    <p><strong>Height:</strong> ${height}</p>
    <p><strong>Weight:</strong> ${weight}</p>
    <p class="mt-2"><strong>Abilities:</strong> ${abilities}</p>
  `;
}