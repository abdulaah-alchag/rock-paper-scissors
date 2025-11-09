const hand = ["rock", "paper", "scissor"];
const argObj = process.argv.slice(2, 3);
const arg = argObj.toString().toLowerCase().trim();
// console.log(typeof arg);

// User input überprufen ! includes methods durch array true|false
const found = hand.includes(arg);
// console.log(found);
if (!found) {
  console.log(
    `${arg} ist keiner Wert, bitte wähl einen passenden Wert und versuch nochmal !`
  );
} else {
  console.log(`Du hast ${arg} ausgewähl`);

  // Random Element erzeugung
  const randomElement = Math.floor(Math.random() * hand.length);
  console.log(`Die Auswahl des Computers ist: ${hand[randomElement]}`);

  // gewonnen, verloren, unentschieden outputs
  function gewonnen() {
    console.log("Herzlichen Glückwunsch, Du hast gewonnen!");
  }
  function verloren() {
    console.log("Leider du hast verloren!");
  }
  function unentschieden() {
    console.log("das Ergebnis ist Unentschieden");
  }

  // conditional Ternarry operator hat vereinfacht die Bedingungen
  switch (arg) {
    case "rock":
      hand[randomElement] === "rock"
        ? unentschieden()
        : hand[randomElement] === "paper"
        ? verloren()
        : gewonnen();
      break;
    case "paper":
      hand[randomElement] === "rock"
        ? gewonnen()
        : hand[randomElement] === "paper"
        ? unentschieden()
        : verloren();
      break;
    case "scissor":
      hand[randomElement] === "rock"
        ? verloren()
        : hand[randomElement] === "paper"
        ? gewonnen()
        : unentschieden();
      break;
    // default:
    // console.log(`bitte wiederhole nochmal.`);
  }
}
