const uur = new Date().getHours();
let woord = "welkom";

if (uur >= 6 && uur < 12) {
  woord = "Goodmorning";
} else if (uur >= 12 && uur < 18) {
  woord = "Goodafternoon";
} else if (uur >= 18) {
  woord = "Goodevening";
} else {
  woord = "Goodnight";
}

const userAccepted = confirm(woord + ", do you want to accept this cookie?");

if (userAccepted) {
  console.log("Accepted");
} else {
  console.log("Denied");
}