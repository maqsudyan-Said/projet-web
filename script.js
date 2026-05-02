// ===============================
// 1. Variables de jeu
// ===============================
let currentScene = "intro";
let reputation = 0;
let civils = 0;
let playerName = sessionStorage.getItem("session:player") || "BAKI";

// ===============================
// 2. Configuration des Scènes & Images
// ===============================
const scenes = {
    intro: "Kaboul, 2026. Les ruines fument encore après l’assaut. " + playerName + ", jeune chef d’armée perse, observe la ville dévastée.\n1) Aider les civils\n2) Attaquer les rebelles\n3) Ignorer les appels à l’aide",
    aiderCivils: "Tu aides les civils à fuir. Un enfant est coincé.\n1) Le sauver\n2) Laisser tomber et partir au combat",
    sauvetage: "Tu soulèves les débris et sauves l'enfant.\n1) Continuer à aider\n2) Partir dans une ruelle suspecte",
    ruelle: "Une ruelle sombre… tu entends un bruit.\n1) Avancer\n2) Revenir aider les civils",
    embuscade: "Un groupe d'ennemis t'attaque par surprise.\n1) Te battre\n2) Fuir",
    combat: "Tu fonces vers l'ennemi principal.\n1) Attaquer sans réfléchir\n2) Observer avant d'agir",
    combat2: "Le combat devient intense.\n1) Donner tout\n2) Reculer pour analyser",
    boss: "Le boss final apparaît.\n1) L'affronter\n2) Tenter de discuter\n3) Fuir",
    ignorer: "Tu ignores la situation. Les civils te regardent mal.\n1) Revenir aider\n2) Partir loin",
    fuite: "Tu t'éloignes du danger. Tu es en sécurité mais honteux.\n1) Revenir\n2) Continuer ta route",
    finHero: "FIN HÉROÏQUE : Tu as sauvé la ville. Les civils te remercient.",
    finNeutre: "FIN NEUTRE : Tu as survécu, mais sans marquer les esprits.",
    finMauvais: "MAUVAISE FIN : Tu as abandonné les civils. Ta réputation est détruite."
};

const sceneImages = {
    intro: "images/intro.jpg",
    aiderCivils: "images/aideCivils.jpg",
    sauvetage: "images/sauvetage.jpg",
    ruelle: "images/ruelle.jpg",
    embuscade: "images/embuscade.jpg",
    combat: "images/combat.jpg",
    combat2: "images/combatIntense.jpg",   
    boss: "images/boss.jpg",
    ignorer: "images/ignoreCivils.jpg",
    fuite: "images/fuite.jpg",
    finHero: "images/sauvetageFin.jpg",
    finNeutre: "images/finNeutre.jpg",   
    finMauvais: "images/mauvaiseFin.jpg" 
};

// ===============================
// 3. Références DOM (On les déclare UNE SEULE FOIS)
// ===============================
const storyText = document.getElementById("story");
const statusText = document.getElementById("status");
const sceneImgElement = document.getElementById("sceneImage");

const choice1Btn = document.getElementById("choice1");
const choice2Btn = document.getElementById("choice2");
const choice3Btn = document.getElementById("choice3");

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("game");
const startBtn = document.getElementById("startBtn");
const playerNameInput = document.getElementById("playerNameInput");

// ===============================
// 4. Fonctions de base
// ===============================
function showScene(sceneName) {
    currentScene = sceneName;
    
    // Mise à jour du texte (on injecte le nom du joueur dans l'intro)
    let text = scenes[sceneName];
    if(sceneName === "intro") {
        text = text.replace("BAKI", playerName);
    }
    storyText.innerText = text;
    
    // Mise à jour de l'image via ton objet sceneImages
    if (sceneImages[sceneName]) {
        sceneImgElement.src = sceneImages[sceneName];
    }

    // Mise à jour du statut
    statusText.innerText = "Réputation : " + reputation + " | Civils : " + civils;

    // Gestion de l'affichage du bouton 3
    choice3Btn.style.display = scenes[sceneName].includes("3)") ? "block" : "none";
}

function handleChoice(choice) {
    if (currentScene === "intro") {
        if (choice === 1) { reputation += 1; civils += 1; showScene("aiderCivils"); }
        else if (choice === 2) { reputation += 1; showScene("combat"); }
        else if (choice === 3) { reputation -= 1; showScene("ignorer"); }
    }
    else if (currentScene === "aiderCivils") {
        if (choice === 1) { reputation += 2; civils += 2; showScene("sauvetage"); }
        else if (choice === 2) { reputation -= 1; showScene("combat"); }
    }
    else if (currentScene === "sauvetage") {
        if (choice === 1) { reputation += 2; civils += 1; showScene("finHero"); }
        else if (choice === 2) { showScene("ruelle"); }
    }
    else if (currentScene === "ruelle") {
        if (choice === 1) { showScene("embuscade"); }
        else if (choice === 2) { showScene("aiderCivils"); }
    }
    else if (currentScene === "embuscade") {
        if (choice === 1) { reputation += 1; showScene("combat2"); }
        else if (choice === 2) { reputation -= 1; showScene("fuite"); }
    }
    else if (currentScene === "combat") {
        if (choice === 1) { reputation -= 1; showScene("combat2"); }
        else if (choice === 2) { reputation += 1; showScene("boss"); }
    }
    else if (currentScene === "combat2") {
        if (choice === 1) { reputation += 1; showScene("boss"); }
        else if (choice === 2) { reputation += 2; showScene("boss"); }
    }
    else if (currentScene === "boss") {
        if (choice === 1) { reputation += 2; showScene("finHero"); }
        else if (choice === 2) { reputation += 1; showScene("finNeutre"); }
        else if (choice === 3) { reputation -= 2; showScene("finMauvais"); }
    }
    else if (currentScene === "ignorer") {
        if (choice === 1) { reputation += 1; showScene("aiderCivils"); }
        else if (choice === 2) { reputation -= 1; showScene("fuite"); }
    }
    else if (currentScene === "fuite") {
        if (choice === 1) { showScene("intro"); }
        else if (choice === 2) { showScene("finMauvais"); }
    }
}

// ===============================
// 5. Événements
// ===============================

// BOUTON COMMENCER
startBtn.addEventListener("click", () => {
    const nameValue = playerNameInput.value.trim();
    if (nameValue !== "") {
        playerName = nameValue;
        sessionStorage.setItem("session:player", playerName);
    }
    
    startScreen.style.display = "none";
    gameScreen.style.display = "block";
    showScene("intro");
});

// BOUTONS DE CHOIX
choice1Btn.addEventListener("click", () => handleChoice(1));
choice2Btn.addEventListener("click", () => handleChoice(2));
choice3Btn.addEventListener("click", () => handleChoice(3));

// BOUTONS SYSTEME
document.getElementById("saveBtn").addEventListener("click", () => {
    const data = { scene: currentScene, reputation, civils, playerName };
    localStorage.setItem("bakiSave", JSON.stringify(data));
});

document.getElementById("loadBtn").addEventListener("click", () => {
    const save = localStorage.getItem("bakiSave");
    if (save) {
        const data = JSON.parse(save);
        currentScene = data.scene;
        reputation = data.reputation;
        civils = data.civils;
        playerName = data.playerName;
        startScreen.style.display = "none";
        gameScreen.style.display = "block";
        showScene(currentScene);
    }
});

document.getElementById("resetBtn").addEventListener("click", () => {
    localStorage.removeItem("bakiSave");
    location.reload(); // Recharge la page proprement
});