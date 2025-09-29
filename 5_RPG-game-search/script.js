const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");

const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");

const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const spAttack = document.getElementById("special-attack");
const spDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

let creatureList = [];

fetch("https://rpg-creature-api.freecodecamp.rocks/api/creatures")
  .then((res) => res.json())
  .then((data) => {
    data.forEach(({ id, name }) => {
      creatureList.push(id);
      creatureList.push(name);
    });
  });

searchBtn.addEventListener("click", () => {
  if (
    Object.keys(creatureList).includes(searchInput.value) ||
    Object.values(creatureList).includes(searchInput.value)
  ) {
    getCreature(searchInput.value).then((data) => {
      displayCreature(data);
    });
  } else {
    alert("Creature not found");
  }
});

const getCreature = async (idOrName) => {
  try {
    const res = await fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${idOrName}`
    );
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
  }
};
const displayCreature = (creature) => {
  console.log(creature);
  creatureName.textContent = creature.name;
  creatureId.textContent = "#" + creature.id;
  weight.textContent = creature.weight;
  height.textContent = creature.height;

  hp.textContent = creature.stats[0].base_stat;
  attack.textContent = creature.stats[1].base_stat;
  defense.textContent = creature.stats[2].base_stat;
  spAttack.textContent = creature.stats[3].base_stat;
  spDefense.textContent = creature.stats[4].base_stat;
  speed.textContent = creature.stats[5].base_stat;

  updateTypes(creature.types);
};

const updateTypes = (typeArr) => {
  types.innerHTML = "";
  typeArr.forEach((type) => {
    const typeDiv = document.createElement("span");
    typeDiv.textContent = type.name;
    types.appendChild(typeDiv);
    typeDiv.classList.add("type");
  });
};
