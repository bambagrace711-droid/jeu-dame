import { useState } from 'react'
import './Dames.css';

const initialBoard = Array(8).fill(null).map((_, row) => 
  Array(8).fill(null).map((_, col) => {
    if ((row + col) % 2 === 1) {
      if (row < 3) return 'black';
      if (row > 4) return 'red';
    }
    return null;
  })
);


function App() {

  const [board, setBoard] = useState(initialBoard);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState('red');

  const isValidMove = (start, end) => {
    const [startRow, startCol] = start;
    const [endRow, endCol] = end;
    const piece = board[startRow][startCol];
    
    // Vérification basique des déplacements
    const rowDiff = endRow - startRow;
    const colDiff = Math.abs(endCol - startCol);
    
    // Déplacement normal
    if (colDiff === 1 && Math.abs(rowDiff) === 1) {
      return piece === currentPlayer && board[endRow][endCol] === null;
    }
    
    // Capture
    if (colDiff === 2 && Math.abs(rowDiff) === 2) {
      const middleRow = (startRow + endRow) / 2;
      const middleCol = (startCol + endCol) / 2;
      return board[middleRow][middleCol] && 
             board[middleRow][middleCol] !== currentPlayer && 
             board[endRow][endCol] === null;
    }
    
    return false;
  };

  const handleSquareClick = (row, col) => {
    if (!board[row][col] && selectedPiece) {
      if (isValidMove(selectedPiece, [row, col])) {
        const newBoard = [...board.map(row => [...row])];
        const [startRow, startCol] = selectedPiece;
        
        // Déplacement simple
        newBoard[row][col] = newBoard[startRow][startCol];
        newBoard[startRow][startCol] = null;
        
        // Capture
        if (Math.abs(row - startRow) === 2) {
          const capturedRow = (startRow + row) / 2;
          const capturedCol = (startCol + col) / 2;
          newBoard[capturedRow][capturedCol] = null;
        }
        
        setBoard(newBoard);
        setCurrentPlayer(currentPlayer === 'red' ? 'black' : 'red');
      }
      setSelectedPiece(null);
    } else if (board[row][col] === currentPlayer) {
      setSelectedPiece([row, col]);
    }
  };

  return (
    <div className="dames-game">
      <h2>Joueur actuel : {currentPlayer}</h2>
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((piece, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`square ${(rowIndex + colIndex) % 2 === 0 ? 'light' : 'dark'} 
                  ${selectedPiece?.[0] === rowIndex && selectedPiece?.[1] === colIndex ? 'selected' : ''}`}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
              >
                {piece && <div className={`piece ${piece}`} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App
