
//window.onload = function () {

    const palos = ["sword", "pica", "heart", "diamond"];
    const simbolos = ["♠", "♣", "♥", "♦"];

    const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    const paloRandom = Math.floor(Math.random() * 4);
    const valorRandom = Math.floor(Math.random() * 13);

    const carta = document.getElementById("card");

    carta.classList.add(palos[paloRandom]);

    document.querySelector(".top").innerHTML = simbolos[paloRandom];
    document.querySelector(".bottom").innerHTML = simbolos[paloRandom];
    document.querySelector(".number").innerHTML = valores[valorRandom];

//}