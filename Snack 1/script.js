// Array di bici
const bici = [
  { nome: "Bianchi", peso: 7.2 },
  { nome: "Pinarello", peso: 6.8 },
  { nome: "Trek", peso: 7.5 },
  { nome: "Specialized", peso: 6.5 },
];

// Prendiamo la prima bici come riferimento
let biciLeggera = bici[0];

// Ciclo per confrontare i pesi
for (let i = 1; i < bici.length; i++) {
  if (bici[i].peso < biciLeggera.peso) {
    biciLeggera = bici[i];
  }
}

// Stampa risultato
console.log(
  "La bici più leggera è:",
  biciLeggera.nome,
  "con peso",
  biciLeggera.peso,
  "kg"
);
