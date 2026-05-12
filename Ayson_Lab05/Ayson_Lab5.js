let cells = document.querySelectorAll(".button");
let resetBtn = document.querySelector(".resetbutton");
let current = "X";   
let gameOver = false;


for (let i = 0; i < 9; i++) {
    cells[i].textContent = "";
    cells[i].onclick = function() {
        playCell(cells[i]);
    };
}

function checkWinner() {
    let wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    for (let i = 0; i < wins.length; i++) {
        let a = wins[i][0];
        let b = wins[i][1];
        let c = wins[i][2];

        if (cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent) {
            return true;
        }
    }

    return false;
}

function playCell(cell) {
    if (cell.textContent !== "" || gameOver) {
        return; 
    }

    cell.textContent = current;

    if (checkWinner()) {
        gameOver = true;
        alert(current + " wins!");
    } else {
        if (current === "X") {
            current = "O";
        } else {
            current = "X";
        }
    }
}


resetBtn.onclick = function() {
    for (let i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
    }

    current = "X";
    gameOver = false;
};