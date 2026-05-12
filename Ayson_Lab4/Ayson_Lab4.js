const cells = document.querySelectorAll(".button");
const resetBtn = document.querySelector(".resetbutton");

let current = "X";
let gameOver = false;

cells.forEach(cell => cell.textContent = "");

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "" || gameOver) return;

        cell.textContent = current;

        if (checkWinner()) {
            gameOver = true;
            setTimeout(() => {
                alert(current + " wins!");
            }, 200);
            return;
        }

        if ([...cells].every(c => c.textContent !== "")) {
            gameOver = true;
            setTimeout(() => {
                alert("It's a draw!");
            }, 200);
            return;
        }

        current = current === "X" ? "O" : "X";
    });
});
function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    for (let pattern of wins) {
        const [a,b,c] = pattern;

        if (
            cells[a].textContent &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            return true;
        }
    }
    return false;
}

resetBtn.addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    current = "X";
    gameOver = false;
});