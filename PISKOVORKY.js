let current = "X";
const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (cell.textContent) return;
        cell.textContent = current;
        if (checkWin()) {
            status.textContent = `Vyhrál hráč: ${current}! 🎉`;
            cells.forEach(c => c.style.pointerEvents = "none");
        } else if ([...cells].every(c => c.textContent)) {
            status.textContent = "Remíza! 🤝";
        } else {
            current = current === "X" ? "O" : "X";
            status.textContent = `Na tahu: ${current}`;
        }
    });
});

function checkWin() {
    const combos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return combos.some(([a,b,c]) =>
        cells[a].textContent &&
        cells[a].textContent === cells[b].textContent &&
        cells[a].textContent === cells[c].textContent
    );
}

function resetGame() {
    cells.forEach(c => { c.textContent = ""; c.style.pointerEvents = "auto"; });
    current = "X";
    status.textContent = "Na tahu: X";
}