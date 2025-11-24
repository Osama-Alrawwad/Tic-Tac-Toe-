let blocks = document.querySelectorAll(".blocks div");
let turn = "X";
let count =0;
document.querySelector(".game .info span").innerHTML = turn;

blocks.forEach((block) => {
  block.addEventListener("click", function () {
    clickUser(block);
  });
});

function clickUser(block) {
  if (block.innerHTML === "" && turn == "X") {
    block.innerHTML = turn;
    turn = "O";
    block.style.color = "#1cee2c";
    document.querySelector(".game .info span").innerHTML = turn;
    count++;
    checkWinner();
  }
  if (block.innerHTML === "" && turn == "O") {
    block.innerHTML = turn;
    turn = "X";
    block.style.color = "#6c9ce7";
    document.querySelector(".game .info span").innerHTML = turn;
    checkWinner();
    count++;
  }
}
function checkWinner() {
  if (
    blocks[0].innerHTML == blocks[1].innerHTML &&
    blocks[1].innerHTML == blocks[2].innerHTML &&
    blocks[1].innerHTML !== ""
  ) {
    winner(0, 1, 2, blocks[0].innerHTML);
  } else if (
    blocks[3].innerHTML == blocks[4].innerHTML &&
    blocks[4].innerHTML == blocks[5].innerHTML &&
    blocks[4].innerHTML !== ""
  ) {
    winner(3, 4, 5, blocks[3].innerHTML);
  } else if (
    blocks[6].innerHTML == blocks[7].innerHTML &&
    blocks[7].innerHTML == blocks[8].innerHTML &&
    blocks[6].innerHTML !== ""
  ) {
    winner(6, 7, 8, blocks[7].innerHTML);
  } else if (
    blocks[0].innerHTML == blocks[3].innerHTML &&
    blocks[3].innerHTML == blocks[6].innerHTML &&
    blocks[3].innerHTML !== ""
  ) {
    winner(0, 3, 6, blocks[6].innerHTML);
  } else if (
    blocks[1].innerHTML == blocks[4].innerHTML &&
    blocks[4].innerHTML == blocks[7].innerHTML &&
    blocks[1].innerHTML !== ""
  ) {
    winner(1, 4, 7, blocks[7].innerHTML);
  } else if (
    blocks[2].innerHTML == blocks[5].innerHTML &&
    blocks[5].innerHTML == blocks[8].innerHTML &&
    blocks[2].innerHTML !== ""
  ) {
    winner(2, 5, 8, blocks[5].innerHTML);
  } else if (
    blocks[0].innerHTML == blocks[4].innerHTML &&
    blocks[4].innerHTML == blocks[8].innerHTML &&
    blocks[4].innerHTML !== ""
  ) {
    winner(0, 4, 8, blocks[0].innerHTML);
  } else if (
    blocks[2].innerHTML == blocks[4].innerHTML &&
    blocks[4].innerHTML == blocks[6].innerHTML &&
    blocks[2].innerHTML !== ""
  ) {
    winner(2, 4, 6, blocks[4].innerHTML);
  } else {
  if (count==9) {
    draw();
  }
  }
}

function winner(num1, num2, num3, winnerName) {
  blocks[num1].style.backgroundColor = "#3f3f3f";
  blocks[num2].style.backgroundColor = "#3f3f3f";
  blocks[num3].style.backgroundColor = "#3f3f3f";
  document.querySelector(".start-screen").style.display = "flex";
  document.querySelector(".start-screen p span").innerHTML = winnerName;
  document.querySelector(".btn").onclick = function () {
    location.reload();
  };
}
function draw() {
  document.querySelector(".start-screen").style.display = "flex";
  document.querySelector(".start-screen p ").innerHTML = "Draw !";
  document.querySelector(".btn").onclick = function () {
    location.reload();
  };
}
