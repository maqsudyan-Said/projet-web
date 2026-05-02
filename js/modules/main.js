import { scenes, sceneImages } from "./data.js";

let state = {
    currentScene: "intro",
    playerName: ""
};
const startScreen = document.querySelector("#startScreen");
const gameScreen = document.querySelector("#game");
const storyEl = document.querySelector("#story");
const sceneImgEl = document.querySelector("#sceneImage");
const nameInput = document.querySelector("#playerNameInput");
/**
 * Affiche la scène et utilise le template pour le nom du joueur.
 * @param {string} sceneKey scène à charger.
 */
function showScene(sceneKey) {
    state.currentScene = sceneKey;
    
    // UTILISATION DU TEMPLATE
    const temp = document.querySelector("#playerTemplate");
    const clone = temp.content.cloneNode(true);
    clone.querySelector(".name-slot").textContent = state.playerName;
    const infoZone = document.querySelector("#playerInfo");
    infoZone.innerHTML = ""; 
    infoZone.appendChild(clone);

    // Mise à jour visuelle
    storyEl.textContent = scenes[sceneKey];
    sceneImgEl.src = sceneImages[sceneKey];

    // Sauvegarde en session (Spécification session:runState)
    sessionStorage.setItem("session:runState", JSON.stringify(state));
}

function handleChoice(num) {
    const cur = state.currentScene;

    if (cur === "intro") {
        if (num === 1) showScene("aiderCivils");
        else if (num === 2) showScene("combat");
        else showScene("ignorer");
    } 
    else if (cur === "aiderCivils") {
        if (num === 1) showScene("sauvetage");
        else showScene("combat");
    }
    else if (cur === "sauvetage") {
        if (num === 1) showScene("combat");
        else showScene("ruelle");
    }
    else if (cur === "ruelle") {
        if (num === 1) showScene("embuscade");
        else showScene("aiderCivils");
    }
    else if (cur === "embuscade") {
        if (num === 1) showScene("combat");
        else showScene("fuite");
    }
    else if (cur === "combat") {
        showScene("combat2");
    }
    else if (cur === "combat2") {
        showScene("boss");
    }
    else if (cur === "boss") {
        if (num === 1) showScene("finHero");
        else if (num === 2) showScene("finNeutre");
        else showScene("finMauvais");
    }
    else if (cur === "ignorer") {
        if (num === 1) showScene("aiderCivils");
        else showScene("fuite");
    }
    else if (cur === "fuite") {
        if (num === 1) showScene("intro");
        else showScene("finMauvais");
    }
}

// Rend la fonction accessible au HTML
window.handleChoice = handleChoice;

// Démarrer l'histoire
document.querySelector("#startBtn").onclick = function() {
    const name = nameInput.value.trim();
    if (name) {
        state.playerName = name;
        sessionStorage.setItem("session:player", name); // Spécification session:player

        startScreen.style.display = "none";
        gameScreen.style.display = "block";
        showScene("intro");
    } else {
        alert("Entre ton nom, guerrier !");
    }
};

// Sauvegarder (LocalStorage)
document.querySelector("#saveBtn").onclick = function() {
    const key = "player:" + state.playerName + ":state";
    localStorage.setItem(key, JSON.stringify(state));
    alert("Progression sauvegardée !");
};

// Reset
document.querySelector("#resetBtn").onclick = function() {
    sessionStorage.clear();
    location.reload();
};

// Reprendre la session si l'onglet est rafraîchi
const saved = sessionStorage.getItem("session:runState");
if (saved) {
    state = JSON.parse(saved);
    startScreen.style.display = "none";
    gameScreen.style.display = "block";
    showScene(state.currentScene);
}