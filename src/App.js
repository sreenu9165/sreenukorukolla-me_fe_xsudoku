import { useState } from "react";
import "./App.css";

const SIZE = 9;

function App() {
  const emptyGrid = Array.from({ length: SIZE }, () => Array(SIZE).fill(""));

  const [grid, setGrid] = useState(emptyGrid);
  const [message, setMessage] = useState("");
  const [invalidCells, setInvalidCells] = useState([]);

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const newGrid = grid.map((r) => [...r]);
      newGrid[row][col] = value;
      setGrid(newGrid);
    }
  };

  const clearBoard = () => {
    setGrid(emptyGrid);
    setMessage("");
    setInvalidCells([]);
  };

  const validateSudoku = () => {
    let conflicts = [];

    const checkSet = (values, positions) => {
      const seen = {};
      values.forEach((val, idx) => {
        if (!val) return;
        if (seen[val]) {
          conflicts.push(positions[idx], seen[val]);
        } else {
          seen[val] = positions[idx];
        }
      });
    };

    // Rows
    for (let r = 0; r < 9; r++) {
      checkSet(
        grid[r],
        grid[r].map((_, c) => [r, c]),
      );
    }

    // Columns
    for (let c = 0; c < 9; c++) {
      checkSet(
        grid.map((r) => r[c]),
        grid.map((_, r) => [r, c]),
      );
    }

    // Boxes
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        let values = [];
        let positions = [];
        for (let r = br * 3; r < br * 3 + 3; r++) {
          for (let c = bc * 3; c < bc * 3 + 3; c++) {
            values.push(grid[r][c]);
            positions.push([r, c]);
          }
        }
        checkSet(values, positions);
      }
    }

    if (conflicts.length > 0) {
      setInvalidCells(conflicts);
      setMessage("❌ Invalid Sudoku! Conflicts found.");
    } else {
      setInvalidCells([]);
      setMessage("✅ Sudoku is valid so far!");
    }
  };

  return (
    <div className="container">
      <h1>Sudoku Validator</h1>
      <p className="subtitle">Enter numbers 1-9 and validate the board.</p>

      <div className="board">
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isInvalid = invalidCells.some(
              ([ir, ic]) => ir === r && ic === c,
            );

            return (
              <input
                key={`${r}-${c}`}
                className={`cell ${isInvalid ? "invalid" : ""}`}
                value={cell}
                onChange={(e) => handleChange(r, c, e.target.value)}
              />
            );
          }),
        )}
      </div>

      <div className="buttons">
        <button className="validate" onClick={validateSudoku}>
          Validate
        </button>
        <button className="clear" onClick={clearBoard}>
          Clear
        </button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
