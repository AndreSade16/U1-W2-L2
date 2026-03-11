/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const n1 = 8;
const n2 = 10;

if (n1 > n2) {
  console.log("n1 è maggiore di n2");
} else if (n2 > n1) {
  console.log("n2 è maggiore di n1");
} else {
  console.log("n1 e n2 sono uguali");
}

/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

if (n1 !== 5) {
  console.log("not equal");
} else {
  console.log("equal");
}

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

if (n2 % 5 === 0) {
  console.log("divisibile per 5");
} else {
  console.log("non divisibile per 5");
}

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

if (n1 === 8 || n2 === 8 || n1 + n2 === 8 || n1 - n2 === 8 || n2 - n1 === 8) {
  console.log("isEight: ", true);
} else {
  console.log("isEight: ", false);
}

/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let totalShoppingCart = 20;
const minimumForFreeShipping = 50;
let shippingFee = 10;
let amountToPay = totalShoppingCart;

if (totalShoppingCart < minimumForFreeShipping) {
  amountToPay += shippingFee;
}

console.log("il totale da pagare è: ", amountToPay);

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let isBlackFriday = true;
let newAmount = totalShoppingCart;
if (isBlackFriday) {
  const discount = totalShoppingCart / 5;
  newAmount -= discount;
}

shippingFee = newAmount < minimumForFreeShipping ? 10 : 0;

console.log(
  `Grazie al BlackFriday, il tuo totale passa da ${totalShoppingCart} a ${newAmount} includendo le spese di spedizione di ${shippingFee}€! ${shippingFee ? "" : "(Il tuo carrello vale più di 50€ e le spese di spedizione sono offerte!)"}`,
);

/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let a = 8;
let b = 3;
let c = 15;

let max, mid, min;

if (a >= b && a >= c) {
  max = a;
  if (b >= c) {
    mid = b;
    min = c;
  } else {
    mid = c;
    min = b;
  }
} else if (b >= a && b >= c) {
  max = b;
  if (a >= c) {
    mid = a;
    min = c;
  } else {
    mid = c;
    min = a;
  }
} else {
  max = c;
  if (a >= b) {
    mid = a;
    min = b;
  } else {
    mid = b;
    min = a;
  }
}

console.log(max, mid, min);

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let value = "";

if (typeof value === "number") {
  console.log("il valore ha il tipo 'numero'");
} else {
  console.log("il valore non ha tipo 'numero'");
}

/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const number = 10;

if (number % 2 === 0) {
  console.log("il numero è divisibile per 2");
} else {
  console.log("il numero NON è divisibile per 2");
}

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.
  let val = 7
  if (val < 10) {
      console.log("Meno di 10");
    } else if (val < 5) {
      console.log("Meno di 5");
    } else {
      console.log("Uguale a 10 o maggiore");
    }
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let val = 7;
if (val < 10) {
  console.log("Meno di 10");
} else if (val < 5) {
  console.log("Meno di 5");
} else if (val >= 10) {
  console.log("Uguale a 10 o maggiore");
}

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

me.city = "Toronto";

console.log(me.city);

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

delete me.lastName;

console.log(
  "Logghiamo in console il mio lastName dopo averlo eliminato: ",
  me.lastName,
);

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

me.skills.pop();
console.log(
  "Logghiamo le mie skills dopo aver rimosso l'ultimo degli element nell'array 'skills'",
  me.skills,
);

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const emptyArr = [];
emptyArr.push(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
console.log("Ecco l'array dopo le operazioni di push:", emptyArr);

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

emptyArr.splice(9, 1, 100);
console.log("Ecco l'array dopo la sostituzione: ", emptyArr);
