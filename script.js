const btn = document.getElementById("startBtn");

btn.onclick = () => {
  document.getElementById("text").textContent = "Le jeu commence...";
};
const story = {
  start: {
    text: "BAKI arrive sur le champ de bataille",
    choices: [
      { text: "Attaquer", next: "attaque" }
    ]
  },

  attaque: {
    text: "Tu attaques !",
    choices: []
  }
};function render(nodeId) {
  const node = story[nodeId];

  document.getElementById("text").textContent = node.text;

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  node.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice.text;

    button.onclick = () => render(choice.next);

    choicesDiv.appendChild(button);
  });
}