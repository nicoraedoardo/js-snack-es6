// Array di squadre
const squadre = [
  { nome: "Milan", punti: 0, falliSubiti: 0 },
  { nome: "Inter", punti: 0, falliSubiti: 0 },
  { nome: "Juventus", punti: 0, falliSubiti: 0 },
  { nome: "Roma", punti: 0, falliSubiti: 0 },
];

// Funzione per numero random
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Assegniamo valori random
for (let i = 0; i < squadre.length; i++) {
  squadre[i].punti = getRandomNumber(0, 100);
  squadre[i].falliSubiti = getRandomNumber(0, 50);
}

// Nuovo array con solo nome e falli subiti
const squadreFalli = [];

for (let i = 0; i < squadre.length; i++) {
  const nuovaSquadra = {
    nome: squadre[i].nome,
    falliSubiti: squadre[i].falliSubiti,
  };

  squadreFalli.push(nuovaSquadra);
}

// Stampa in console
console.log("Array completo:", squadre);
console.log("Array con nome e falli subiti:", squadreFalli);
