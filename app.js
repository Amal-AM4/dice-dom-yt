const title = document.getElementById("title");
const rollBtn = document.getElementById("rollBtn");

const diceImages = document.querySelectorAll("img");

rollBtn.addEventListener("click", function () {
  title.textContent = "Rolling... 🎲";

  diceImages[0].classList.add("roll-animation");
  diceImages[1].classList.add("roll-animation");

  setTimeout(() => {
    const p1 = Math.floor(Math.random() * 6) + 1;
    const p2 = Math.floor(Math.random() * 6) + 1;

    console.log(`${p1} ${p2}`);

    diceImages[0].setAttribute("src", `images/dice${p1}.png`);
    diceImages[1].setAttribute("src", `images/dice${p2}.png`);

    diceImages[0].classList.remove("roll-animation");
    diceImages[1].classList.remove("roll-animation");


    if (p1 > p2) {
        title.textContent = 'Player 1 Wins! ⛳'
    } else if (p2 > p1) {
        title.textContent = 'Player 2 Wins! ⛳'
    } else {
        title.textContent = 'Draw! 😕'
    }


  }, 1000);
});
