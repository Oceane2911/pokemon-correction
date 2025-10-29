import Pokemon from "./Pokemon.js";

export default class UI {
  static dialogHTML = document.getElementById("dialog");
  static gameHTML = document.getElementById("game");

  // vide le dialog et le game
  static dialogReset() {
    this.dialogHTML.innerHTML = "";
  }

  static gameReset() {
    this.gameHTML.innerHTML = "";
  }

  // création des texte
  static message(text) {
    UI.dialogReset();
    UI.dialogHTML.textContent = text;
  }
  // création du dialog des attaque
  static dialogAtck(player) {
    UI.dialogReset();

    const atcks = document.createElement("div");
    atcks.classList.add("atcks");

    player.atcks.forEach((atck) => {
      const button = document.createElement("button");
      button.textContent = atck.name;
      atcks.appendChild(button);
    });

    UI.dialogHTML.appendChild(atcks);
    // <div class="atcks">
    //     <button>atck1</button>
    //     <button>atck2</button>
    //     <button>atck3</button>
    //     <button>atck4</button>
    //   </div>
  }
  // fonction pour le choix du pokemon
  static PokeChoice(handler) {
    UI.gameReset();
    // création des élèment HTML
    const pokechoice = document.createElement("div");
    pokechoice.classList.add("pokechoice");

    Pokemon.data.forEach((pokeData) => {
      const pokemon = document.createElement("button");
      pokemon.classList.add("pokemon", pokeData.name);
      pokemon.textContent = pokeData.name;
      pokemon.addEventListener("click", () => {
        handler(pokeData);
      });
      pokechoice.appendChild(pokemon);
    });

    UI.gameHTML.appendChild(pokechoice);
  }
  // création des elt HTML pour le combat pour chaque joueur 
  static displayFIght(players) {
    UI.gameReset();

    for (let i = 0; i < players.length; i++) {
      const pokemon = document.createElement("div");
      pokemon.classList.add("player", `player${i}`, players[i].name);
      UI.gameHTML.appendChild(pokemon);
    }
  }
}
