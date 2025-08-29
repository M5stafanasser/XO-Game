    const cells = Array.from(document.querySelectorAll(".cell"));
    const status = document.getElementById("status");
    const restartBtn = document.getElementById("restart");
    const resetScoresBtn = document.getElementById("reset-scores");
    const darkModeToggle = document.getElementById("darkmode");
    const scoreX = document.getElementById("score-x");
    const scoreO = document.getElementById("score-o");
    const scoreDraw = document.getElementById("score-draw");

    let currentPlayer = "X";
    let board = Array(9).fill("");
    let gameActive = true;
    let scores = {
      X: 0,
      O: 0,
      draws: 0
    };

    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], 
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], 
      [0, 4, 8],
      [2, 4, 6], 
    ];


    function loadScores() {
      const savedScores = localStorage.getItem('xoGameScores');
      if (savedScores) {
        scores = JSON.parse(savedScores);
        updateScoreboard();
      }
    }

    function updateScoreboard() {
      scoreX.textContent = scores.X;
      scoreO.textContent = scores.O;
      scoreDraw.textContent = scores.draws;
    }


    function saveScores() {
      localStorage.setItem('xoGameScores', JSON.stringify(scores));
    }

   
    function resetScores() {
      scores = { X: 0, O: 0, draws: 0 };
      updateScoreboard();
      saveScores();
    }

    function checkWin() {
      for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          highlightWin(pattern);
          return board[a];
        }
      }
      return null;
    }

    function checkDraw() {
      return board.every((cell) => cell) && !checkWin();
    }

    function highlightWin(pattern) {
      const isDark = document.body.classList.contains("darktheme");
      pattern.forEach((idx) => {
      cells[idx].style.background = isDark ? "#4CAF50" : "#4CAF50"; 
      cells[idx].style.color = "black";
      cells[idx].style.fontWeight = "bold";
      
      });
    }

    function handleCellClick(e) {
      const idx = cells.indexOf(e.target);
      if (!gameActive || board[idx]) return;

      board[idx] = currentPlayer;
      e.target.textContent = currentPlayer;
      e.target.style.backgroundColor = "gold";

      const winner = checkWin();
      if (winner) {
        status.textContent =`Player ${winner} wins!`;
        gameActive = false;
        scores[winner]++;
        saveScores();
        updateScoreboard();
        return;
      }
      
      if (checkDraw()) {
        status.textContent = "It's a draw!";
        gameActive = false;
        scores.draws++;
        saveScores();
        updateScoreboard();
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.textContent = `Player ${currentPlayer}'s turn`;
    }

    function restartGame() {
      board = Array(9).fill("");
      currentPlayer = "X";
      gameActive = true;
      status.textContent = "Player X's turn";
      cells.forEach((cell) => {
        cell.textContent = "";
        cell.removeAttribute("style");
      });
    }

    function toggleDarkMode() {
      document.body.classList.toggle("darktheme");
    }
    
    
    loadScores();
    cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
    darkModeToggle.addEventListener("change", toggleDarkMode);
    restartBtn.addEventListener("click", restartGame);
    resetScoresBtn.addEventListener("click", resetScores);