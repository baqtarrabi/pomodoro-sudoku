const sudokuBoard = document.getElementById('sudoku-board');
const messages = [
  "You're doing awesome!",
  "Almost there!",
  "Great job staying focused!",
  "One step closer to your goals!"
];

// --- Define multiple 4x4 Sudoku puzzles ---
const sudokuPuzzles = [
  // Puzzle 1
  { preset: { 0: '1', 5: '3', 10: '4', 15: '2' } },
  // Puzzle 2
  { preset: { 1: '4', 4: '2', 9: '1', 14: '3' } },
  // Puzzle 3
  { preset: { 2: '2', 7: '1', 8: '3', 13: '4' } },
];

let currentPuzzle = 0; // tracks which puzzle is being played

// --- Generate Sudoku ---
function generateSudoku() {
  sudokuBoard.innerHTML = "";

  document.getElementById('break-message').textContent =
    messages[Math.floor(Math.random() * messages.length)];

  // Create 16 input cells
  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('input');
    cell.type = 'text';
    cell.maxLength = 1;
    cell.classList.add('sudoku-cell');
    cell.addEventListener('input', (e) => {
      if (!/^[1-4]$/.test(e.target.value)) e.target.value = '';
    });
    sudokuBoard.appendChild(cell);
  }

  // Load the current puzzle preset
  const puzzle = sudokuPuzzles[currentPuzzle];
  const cells = sudokuBoard.querySelectorAll('input');
  Object.keys(puzzle.preset).forEach(i => {
    cells[i].value = puzzle.preset[i];
    cells[i].disabled = true;
    cells[i].style.color = '#00ffff';
  });
}

// --- Check Sudoku Solution ---
function checkSolution() {
  const cells = Array.from(sudokuBoard.querySelectorAll('input'));
  const grid = [];
  for (let i = 0; i < 4; i++) {
    grid.push(cells.slice(i * 4, i * 4 + 4).map(c => c.value));
  }

  // Validate rows and columns for unique values 1–4
  for (let i = 0; i < 4; i++) {
    const row = grid[i];
    const col = grid.map(r => r[i]);
    if (
      row.includes('') || col.includes('') ||
      new Set(row).size !== 4 || new Set(col).size !== 4
    ) {
      alert('❌ Not correct, keep going!');
      return;
    }
  }

  // ✅ If correct
  alert(`✅ Great job! Puzzle ${currentPuzzle + 1} solved!`);

  // Move to next puzzle if available
  currentPuzzle++;
  if (currentPuzzle < sudokuPuzzles.length) {
    alert(`Next puzzle coming up! (${currentPuzzle + 1}/${sudokuPuzzles.length})`);
    generateSudoku();
  } else {
    alert('🎉 You finished all Sudoku puzzles! Take a deep breath and enjoy your break!');
  }
}

// --- Clear Sudoku Board ---
function clearBoard() {
  sudokuBoard.querySelectorAll('input').forEach(c => { if (!c.disabled) c.value = ''; });
}

// --- Event Listeners ---
document.getElementById('check-btn').addEventListener('click', checkSolution);
document.getElementById('clear-btn').addEventListener('click', clearBoard);
document.getElementById('back-btn').addEventListener('click', () => {
  document.getElementById('sudoku-section').style.display = 'none';
  document.getElementById('timer-section').style.display = 'block';
  currentPuzzle = 0; // reset to puzzle 1 when going back to study
});
