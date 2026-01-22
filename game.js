


/*document.addEventListener('DOMContentLoaded', function() {
    // Game variables
    let flippedCards = [];
    let matchedPairs = 0;
    let totalMoves = 0;
    let canFlip = true;
    let gameStarted = false;
    let timerInterval;
    let seconds = 0;
    
    // Get elements
    const introPage = document.getElementById('intro-page');
    const gamePage = document.getElementById('game-page');
    const playButton = document.getElementById('play-button');
    const homeButton = document.getElementById('home-btn');
    const restartButton = document.getElementById('restart-btn');
    const gameGrid = document.getElementById('game-grid');
    const timerElement = document.getElementById('timer');
    const movesElement = document.getElementById('moves');
    const matchesElement = document.getElementById('matches');
    const hintButton = document.getElementById('hint-btn');
    const leaderboardButton = document.getElementById('leaderboard-btn');
    
    // Audio elements
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');
    const winnerSound = document.getElementById('winnerSound');
    const backgroundSound = document.getElementById('backgroundSound');
    
    // Card configuration
    const cardsConfig = [
        { id: 'one', img: 'nivea5.png', pairGroup: 1 },
        { id: 'five', img: 'nivea5.png', pairGroup: 1 },
        { id: 'two', img: 'nivea2.png', pairGroup: 2 },
        { id: 'six', img: 'nivea2.png', pairGroup: 2 },
        { id: 'three', img: 'nivea3.png', pairGroup: 3 },
        { id: 'four', img: 'nivea3.png', pairGroup: 3 },
        { id: 'seven', img: 'nivea7.png', pairGroup: 4 },
        { id: 'nine', img: 'nivea7.png', pairGroup: 4 },
        { id: 'eight', img: 'nivea8.png', pairGroup: 5 },
        { id: 'ten', img: 'nivea8.png', pairGroup: 5 },
        { id: 'eleven', img: 'nivea1.png', pairGroup: 6 },
        { id: 'sixteen', img: 'nivea1.png', pairGroup: 6 },
        { id: 'twelve', img: 'nivea4.png', pairGroup: 7 },
        { id: 'fifteen', img: 'nivea4.png', pairGroup: 7 },
        { id: 'thirteen', img: 'nivea6.png', pairGroup: 8 },
        { id: 'fourteen', img: 'nivea6.png', pairGroup: 8 }
    ];

    // LEADERBOARD FUNCTIONS
    
    // Initialize leaderboard
    if (!window.gameLeaderboard) {
        const stored = localStorage.getItem('niveaLeaderboard');
        if (stored) {
            window.gameLeaderboard = JSON.parse(stored);
        } else {
            // Default "dummy" scores if nothing saved yet
            window.gameLeaderboard = [
                { name: 'Sarah', time: '01:23', timeSeconds: 83, moves: 24, date: '1/20/2026' },
                { name: 'Mike', time: '01:45', timeSeconds: 105, moves: 26, date: '1/19/2026' },
                { name: 'Emma', time: '02:10', timeSeconds: 130, moves: 28, date: '1/18/2026' }
            ];
            // Save defaults immediately so they persist
            localStorage.setItem('niveaLeaderboard', JSON.stringify(window.gameLeaderboard));
        }
    }
    
    // Get leaderboard from memory
    function getLeaderboard() {
        // Always try to refresh from storage in case another tab updated it
        const stored = localStorage.getItem('niveaLeaderboard');
        if (stored) {
            window.gameLeaderboard = JSON.parse(stored);
        }
        return window.gameLeaderboard || [];
    }
    
    // Save leaderboard to memory AND LocalStorage
    function saveLeaderboard(leaderboard) {
        window.gameLeaderboard = leaderboard;
        localStorage.setItem('niveaLeaderboard', JSON.stringify(leaderboard));
    }
    
    // Add score to leaderboard
    function addToLeaderboard(playerName, time, moves) {
        let leaderboard = getLeaderboard();
        
        const score = {
            name: playerName,
            time: time,
            timeSeconds: seconds,
            moves: moves,
            date: new Date().toLocaleDateString()
        };
        
        leaderboard.push(score);
        
        // Sort by time (fastest first - lower seconds is better), then by moves (fewest first)
        leaderboard.sort((a, b) => {
            if (a.timeSeconds !== b.timeSeconds) {
                return a.timeSeconds - b.timeSeconds; // Ascending time
            }
            return a.moves - b.moves; // Ascending moves
        });
        
        // Keep only top 10
        leaderboard = leaderboard.slice(0, 10);
        
        saveLeaderboard(leaderboard);
        return leaderboard;
    }
    
    // Check if player made it to leaderboard
    function isTopScore(timeSeconds, moves) {
        const leaderboard = getLeaderboard();
        
        if (leaderboard.length < 10) {
            return true; // Leaderboard not full yet
        }
        
        // Check if this score beats the worst score
        const worstScore = leaderboard[leaderboard.length - 1];
        if (timeSeconds < worstScore.timeSeconds) {
            return true;
        }
        if (timeSeconds === worstScore.timeSeconds && moves < worstScore.moves) {
            return true;
        }
        
        return false;
    }
    
    // Show leaderboard modal
    function showLeaderboardModal() {
        const leaderboard = getLeaderboard();
        const modal = document.getElementById('leaderboardModal');
        const tbody = document.getElementById('leaderboardBody');
        
        console.log('Opening leaderboard, scores:', leaderboard); // Debug
        
        if (!modal) {
            console.error('Leaderboard modal not found!');
            return;
        }
        
        if (!tbody) {
            console.error('Leaderboard tbody not found!');
            return;
        }
        
        tbody.innerHTML = '';
        
        if (leaderboard.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; font-size: 18px; color: #666;">No scores yet. Be the first to set a record!</td></tr>';
        } else {
            leaderboard.forEach((score, index) => {
                const row = document.createElement('tr');
                const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
                row.innerHTML = `
                    <td style="font-size: 24px; font-weight: bold;">${medal} ${index + 1}</td>
                    <td style="font-size: 18px; font-weight: 600;">${score.name}</td>
                    <td style="font-size: 18px; color: #174C8A; font-weight: bold;">${score.time}</td>
                    <td style="font-size: 18px;">${score.moves}</td>
                    <td style="font-size: 16px; color: #666;">${score.date}</td>
                `;
                tbody.appendChild(row);
            });
        }
        
        // Show modal
        modal.style.display = 'flex';
        modal.classList.add('show');
        
        console.log('Leaderboard modal should now be visible');
    }
    
    // Hide leaderboard modal
    function hideLeaderboardModal() {
        const modal = document.getElementById('leaderboardModal');
        if (modal) {
            modal.style.display = 'none';
            modal.classList.remove('show');
        }
    }

    // Play button - show game page
    playButton.addEventListener('click', function() {
        introPage.classList.add('hidden');
        gamePage.style.display = 'block';
        initializeGame();
        startTimer();
        
        playMusic();
    });
    
    // Home button - show intro page
    homeButton.addEventListener('click', function() {
        resetGame();
        gamePage.style.display = 'none';
        introPage.classList.remove('hidden');
        
        // Stop background music when going home
        if (backgroundSound) {
            backgroundSound.pause();
            backgroundSound.currentTime = 0;
        }
    });
    
    // Restart button
    restartButton.addEventListener('click', function() {
        resetGame();
        initializeGame();
        startTimer();
    });
    
    // Leaderboard button
    if (leaderboardButton) {
        leaderboardButton.addEventListener('click', function() {
            showLeaderboardModal();
        });
    }
    
    // Hint button
    hintButton.addEventListener('click', function() {
        const allCards = document.querySelectorAll('.memory-card:not(.matched)');
        allCards.forEach(card => {
            if (!card.classList.contains('flipped')) {
                card.classList.add('flipped');
                setTimeout(() => {
                    if (!card.classList.contains('matched')) {
                        card.classList.remove('flipped');
                    }
                }, 1500);
            }
        });
    });
    
    // Initialize the game
    function initializeGame() {
        flippedCards = [];
        matchedPairs = 0;
        totalMoves = 0;
        canFlip = true;
        gameStarted = false;
        
        gameGrid.innerHTML = '';
        updateStats();
        
        const cards = [...cardsConfig];
        shuffleArray(cards);
        
        cards.forEach((cardConfig) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.cardId = cardConfig.id;
            card.dataset.pairGroup = cardConfig.pairGroup;
            card.dataset.cardImg = cardConfig.img;
            
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <img src="assets/niveafront.png" alt="Card Front">
                    </div>
                    <div class="card-back">
                        <img src="assets/${cardConfig.img}" alt="Card ${cardConfig.id}">
                    </div>
                </div>
            `;
            
            card.addEventListener('click', function() {
                if (!gameStarted) {
                    gameStarted = true;
                }
                flipCard(this);
            });
            
            gameGrid.appendChild(card);
        });
    }
    
    // Flip card function
    function flipCard(card) {
        if (card.classList.contains('flipped') || 
            card.classList.contains('matched') || 
            flippedCards.length >= 2 || 
            !canFlip) {
            return;
        }
        
        card.classList.add('flipped');
        flippedCards.push(card);
        
        if (flippedCards.length === 2) {
            canFlip = false;
            totalMoves++;
            updateStats();
            
            const card1 = flippedCards[0];
            const card2 = flippedCards[1];
            
            const card1Group = card1.dataset.pairGroup;
            const card2Group = card2.dataset.pairGroup;
            const card1Img = card1.dataset.cardImg;
            const card2Img = card2.dataset.cardImg;
            const card1Id = card1.dataset.cardId;
            const card2Id = card2.dataset.cardId;
            
            const isMatch = (card1Group === card2Group) && 
                          (card1Img === card2Img) && 
                          (card1Id !== card2Id);
            
            if (isMatch) {
                setTimeout(() => {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    updateStats();
                    
                    // Play correct match sound
                    correctSound.currentTime = 0;
                    correctSound.play();
                    
                    flippedCards = [];
                    canFlip = true;
                    
                    if (matchedPairs === 8) {
                        endGame();
                    }
                }, 500);
            } else {
                // Play wrong match sound immediately
                wrongSound.currentTime = 0;
                wrongSound.play();
                
                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                    
                    flippedCards = [];
                    canFlip = true;
                }, 1000);
            }
        }
    }
    
    // Update game stats
    function updateStats() {
        movesElement.textContent = totalMoves;
        matchesElement.textContent = `${matchedPairs}/8`;
        
        const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        timerElement.textContent = `${minutes}:${secs}`;
    }
    
    // Start timer
    function startTimer() {
        seconds = 0;
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (gameStarted) {
                seconds++;
                updateStats();
            }
        }, 1000);
    }
    
    // End game - Show victory modal FIRST, then leaderboard
    function endGame() {
        clearInterval(timerInterval);
        gameStarted = false;
        
        // Stop background music
        if (backgroundSound) {
            backgroundSound.pause();
            backgroundSound.currentTime = 0;
        }
        
        setTimeout(() => {
            const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
            const secs = (seconds % 60).toString().padStart(2, '0');
            const timeString = `${minutes}:${secs}`;
            
            // Play winner sound
            winnerSound.currentTime = 0;
            winnerSound.play();
            
            // Show victory modal with stats
            showVictoryModal(timeString, totalMoves, matchedPairs);
        }, 500);
    }
    
    // Reset game
    function resetGame() {
        clearInterval(timerInterval);
        seconds = 0;
        flippedCards = [];
        matchedPairs = 0;
        totalMoves = 0;
        canFlip = true;
        gameStarted = false;
        updateStats();
    }
    
    // Shuffle array function
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    // Make functions globally accessible
    window.initializeGame = initializeGame;
    window.startTimer = startTimer;
    window.resetGame = resetGame;
    window.showLeaderboardModal = showLeaderboardModal;
    window.hideLeaderboardModal = hideLeaderboardModal;
    window.addToLeaderboard = addToLeaderboard;
    window.isTopScore = isTopScore;
    window.playMusic = playMusic;
});

// Victory Modal Functions
function showVictoryModal(time, moves, pairs) {
    const overlay = document.getElementById('victoryModalOverlay');
    const timeEl = document.getElementById('modalFinalTime');
    const movesEl = document.getElementById('modalMoves');
    const pairsEl = document.getElementById('modalPairs');

    timeEl.textContent = time;
    movesEl.textContent = moves;
    pairsEl.textContent = `${pairs}/8`;

    overlay.classList.add('show');
}

function hideVictoryModal() {
    document.getElementById('victoryModalOverlay').classList.remove('show');
}

function handlePlayAgain() {
    hideVictoryModal();
    window.resetGame();
    window.initializeGame();
    window.startTimer();
}

function handleGoHome() {
    hideVictoryModal();
    const gamePage = document.getElementById('game-page');
    const introPage = document.getElementById('intro-page');
    gamePage.style.display = 'none';
    introPage.classList.remove('hidden');
    window.resetGame();
}

// NEW: Handle View Leaderboard from Victory Modal
function handleViewLeaderboard() {
    // Get player name from input at the TOP of the game page
    const playerNameInput = document.getElementById('playerNameInput');
    let playerName = 'Anonymous';
    
    if (playerNameInput && playerNameInput.value.trim()) {
        playerName = playerNameInput.value.trim();
    }
    
    // Get current game stats from the victory modal
    const timeEl = document.getElementById('modalFinalTime');
    const movesEl = document.getElementById('modalMoves');
    const time = timeEl.textContent;
    const moves = parseInt(movesEl.textContent);
    
    console.log('Saving score:', { playerName, time, moves }); // Debug
    
    // Add score to leaderboard
    window.addToLeaderboard(playerName, time, moves);
    
    // Hide victory modal
    hideVictoryModal();
    
    // Show leaderboard with the new score
    setTimeout(() => {
        window.showLeaderboardModal();
    }, 300);
}*/


document.addEventListener('DOMContentLoaded', function () {
    // Game variables
    let flippedCards = [];
    let matchedPairs = 0;
    let totalMoves = 0;
    let canFlip = true;
    let gameStarted = false;
    let timerInterval;
    let seconds = 0;

    // Get elements
    const introPage = document.getElementById('intro-page');
    const gamePage = document.getElementById('game-page');
    const playButton = document.getElementById('play-button');
    const homeButton = document.getElementById('home-btn');
    const restartButton = document.getElementById('restart-btn');
    const gameGrid = document.getElementById('game-grid');
    const timerElement = document.getElementById('timer');
    const movesElement = document.getElementById('moves');
    const matchesElement = document.getElementById('matches');
    const hintButton = document.getElementById('hint-btn');
    const leaderboardButton = document.getElementById('leaderboard-btn');

    // Audio elements
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');
    const winnerSound = document.getElementById('winnerSound');
    const backgroundSound = document.getElementById('backgroundSound');

    // Play background music helper
    function playMusic() {
        if (backgroundSound) {
            backgroundSound.currentTime = 0;
            backgroundSound.loop = true;
            backgroundSound.volume = 0.3;
            backgroundSound.play().catch(err => console.log('Background music play failed:', err));
        }
    }

    // Card configuration
    const cardsConfig = [
        { id: 'one', img: 'nivea5.png', pairGroup: 1 },
        { id: 'five', img: 'nivea5.png', pairGroup: 1 },
        { id: 'two', img: 'nivea2.png', pairGroup: 2 },
        { id: 'six', img: 'nivea2.png', pairGroup: 2 },
        { id: 'three', img: 'nivea3.png', pairGroup: 3 },
        { id: 'four', img: 'nivea3.png', pairGroup: 3 },
        { id: 'seven', img: 'nivea7.png', pairGroup: 4 },
        { id: 'nine', img: 'nivea7.png', pairGroup: 4 },
        { id: 'eight', img: 'nivea8.png', pairGroup: 5 },
        { id: 'ten', img: 'nivea8.png', pairGroup: 5 },
        { id: 'eleven', img: 'nivea1.png', pairGroup: 6 },
        { id: 'sixteen', img: 'nivea1.png', pairGroup: 6 },
        { id: 'twelve', img: 'nivea4.png', pairGroup: 7 },
        { id: 'fifteen', img: 'nivea4.png', pairGroup: 7 },
        { id: 'thirteen', img: 'nivea6.png', pairGroup: 8 },
        { id: 'fourteen', img: 'nivea6.png', pairGroup: 8 }
    ];

    // LEADERBOARD FUNCTIONS

    // Initialize leaderboard with sample data (for testing)
    if (!window.gameLeaderboard) {
        window.gameLeaderboard = [
            { name: 'Sarah', time: '01:23', timeSeconds: 83, moves: 24, date: '1/20/2026' },
            { name: 'Mike', time: '01:45', timeSeconds: 105, moves: 26, date: '1/19/2026' },
            { name: 'Emma', time: '02:10', timeSeconds: 130, moves: 28, date: '1/18/2026' }
        ];
    }

    // Get leaderboard from memory
    function getLeaderboard() {
        return window.gameLeaderboard || [];
    }

    // Save leaderboard to memory
    function saveLeaderboard(leaderboard) {
        window.gameLeaderboard = leaderboard;
    }

    // Add score to leaderboard
    function addToLeaderboard(playerName, time, moves) {
        let leaderboard = getLeaderboard();

        const score = {
            name: playerName,
            time: time,
            timeSeconds: seconds,
            moves: moves,
            date: new Date().toLocaleDateString()
        };

        leaderboard.push(score);

        // Sort by time (fastest first), then by moves (fewest first)
        leaderboard.sort((a, b) => {
            if (a.timeSeconds !== b.timeSeconds) {
                return a.timeSeconds - b.timeSeconds;
            }
            return a.moves - b.moves;
        });

        // Keep only top 10
        leaderboard = leaderboard.slice(0, 10);

        saveLeaderboard(leaderboard);
        return leaderboard;
    }

    // Check if player made it to leaderboard
    function isTopScore(timeSeconds, moves) {
        const leaderboard = getLeaderboard();

        if (leaderboard.length < 10) {
            return true; // Leaderboard not full yet
        }

        // Check if this score beats the worst score
        const worstScore = leaderboard[leaderboard.length - 1];
        if (timeSeconds < worstScore.timeSeconds) {
            return true;
        }
        if (timeSeconds === worstScore.timeSeconds && moves < worstScore.moves) {
            return true;
        }

        return false;
    }

    // Show leaderboard modal
    function showLeaderboardModal() {
        const leaderboard = getLeaderboard();
        const modal = document.getElementById('leaderboardModal');
        const tbody = document.getElementById('leaderboardBody');

        console.log('Opening leaderboard, scores:', leaderboard); // Debug

        if (!modal) {
            console.error('Leaderboard modal not found!');
            return;
        }

        if (!tbody) {
            console.error('Leaderboard tbody not found!');
            return;
        }

        tbody.innerHTML = '';

        if (leaderboard.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; font-size: 18px; color: #666;">No scores yet. Be the first to set a record!</td></tr>';
        } else {
            leaderboard.forEach((score, index) => {
                const row = document.createElement('tr');
                const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '';
                row.innerHTML = `
                    <td style="font-size: 24px; font-weight: bold;">${medal} ${index + 1}</td>
                    <td style="font-size: 18px; font-weight: 600;">${score.name}</td>
                    <td style="font-size: 18px; color: #174C8A; font-weight: bold;">${score.time}</td>
                    <td style="font-size: 18px;">${score.moves}</td>
                    <td style="font-size: 16px; color: #666;">${score.date}</td>
                `;
                tbody.appendChild(row);
            });
        }

        // Show modal
        modal.style.display = 'flex';
        modal.classList.add('show');

        console.log('Leaderboard modal should now be visible');
    }

    // Hide leaderboard modal
    function hideLeaderboardModal() {
        const modal = document.getElementById('leaderboardModal');
        if (modal) {
            modal.style.display = 'none';
            modal.classList.remove('show');
        }
    }



    // Play button - show game page
    playButton.addEventListener('click', function () {
        introPage.classList.add('hidden');
        gamePage.style.display = 'block';
        initializeGame();
        startTimer();
        playMusic();
    });

    // Home button - show intro page
    homeButton.addEventListener('click', function () {
        resetGame();
        gamePage.style.display = 'none';
        introPage.classList.remove('hidden');

        // Stop background music when going home
        if (backgroundSound) {
            backgroundSound.pause();
            backgroundSound.currentTime = 0;
        }
    });

    // Restart button
    restartButton.addEventListener('click', function () {
        resetGame();
        initializeGame();
        startTimer();
        playMusic();
    });

    // Leaderboard button
    if (leaderboardButton) {
        leaderboardButton.addEventListener('click', function () {
            showLeaderboardModal();
        });
    }

    // Hint button
    hintButton.addEventListener('click', function () {
        const allCards = document.querySelectorAll('.memory-card:not(.matched)');
        allCards.forEach(card => {
            if (!card.classList.contains('flipped')) {
                card.classList.add('flipped');
                setTimeout(() => {
                    if (!card.classList.contains('matched')) {
                        card.classList.remove('flipped');
                    }
                }, 1500);
            }
        });
    });

    // Initialize the game
    function initializeGame() {
        flippedCards = [];
        matchedPairs = 0;
        totalMoves = 0;
        canFlip = true;
        gameStarted = false;

        gameGrid.innerHTML = '';
        updateStats();

        const cards = [...cardsConfig];
        shuffleArray(cards);

        cards.forEach((cardConfig) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.cardId = cardConfig.id;
            card.dataset.pairGroup = cardConfig.pairGroup;
            card.dataset.cardImg = cardConfig.img;

            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <img src="assets/niveafront.png" alt="Card Front">
                    </div>
                    <div class="card-back">
                        <img src="assets/${cardConfig.img}" alt="Card ${cardConfig.id}">
                    </div>
                </div>
            `;

            card.addEventListener('click', function () {
                if (!gameStarted) {
                    gameStarted = true;
                }
                flipCard(this);
            });

            gameGrid.appendChild(card);
        });
    }

    // ... flipCard ...

    // Make functions globally accessible

    function flipCard(card) {
        if (card.classList.contains('flipped') ||
            card.classList.contains('matched') ||
            flippedCards.length >= 2 ||
            !canFlip) {
            return;
        }

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            canFlip = false;
            totalMoves++;
            updateStats();

            const card1 = flippedCards[0];
            const card2 = flippedCards[1];

            const card1Group = card1.dataset.pairGroup;
            const card2Group = card2.dataset.pairGroup;
            const card1Img = card1.dataset.cardImg;
            const card2Img = card2.dataset.cardImg;
            const card1Id = card1.dataset.cardId;
            const card2Id = card2.dataset.cardId;

            const isMatch = (card1Group === card2Group) &&
                (card1Img === card2Img) &&
                (card1Id !== card2Id);

            if (isMatch) {
                setTimeout(() => {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    updateStats();

                    // Play correct match sound
                    correctSound.currentTime = 0;
                    correctSound.play();

                    flippedCards = [];
                    canFlip = true;

                    if (matchedPairs === 8) {
                        endGame();
                    }
                }, 500);
            } else {
                // Play wrong match sound immediately
                wrongSound.currentTime = 0;
                wrongSound.play();

                setTimeout(() => {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');

                    flippedCards = [];
                    canFlip = true;
                }, 1000);
            }
        }
    }

    // Update game stats
    function updateStats() {
        movesElement.textContent = totalMoves;
        matchesElement.textContent = `${matchedPairs}/8`;

        const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        timerElement.textContent = `${minutes}:${secs}`;
    }

    // Start timer
    function startTimer() {
        seconds = 0;
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (gameStarted) {
                seconds++;
                updateStats();
            }
        }, 1000);
    }

    // End game - Show victory modal FIRST, then leaderboard
    function endGame() {
        clearInterval(timerInterval);
        gameStarted = false;

        // Stop background music
        if (backgroundSound) {
            backgroundSound.pause();
            backgroundSound.currentTime = 0;
        }

        // Trigger confetti celebration
        triggerVictoryConfetti();

        setTimeout(() => {
            const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
            const secs = (seconds % 60).toString().padStart(2, '0');
            const timeString = `${minutes}:${secs}`;

            // Play winner sound
            winnerSound.currentTime = 0;
            winnerSound.play();

            // Show victory modal with stats
            showVictoryModal(timeString, totalMoves, matchedPairs);
        }, 500);
    }

    // Confetti function for victory celebration
    function triggerVictoryConfetti() {
        if (typeof confetti === 'undefined') {
            console.error('Confetti library not loaded');
            return;
        }

        // "Realism" burst effect
        const count = 200;
        const defaults = {
            origin: { y: 0.6 }, // Slightly lower than center to burst upwards
            zIndex: 100000,
            colors: ['#174C8A', '#FFFFFF', '#FFD700'] // Nivea Blue, White, Gold
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    }
    // Reset game
    function resetGame() {
        clearInterval(timerInterval);
        seconds = 0;
        flippedCards = [];
        matchedPairs = 0;
        totalMoves = 0;
        canFlip = true;
        gameStarted = false;
        updateStats();
    }

    // Shuffle array function
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Make functions globally accessible
    window.initializeGame = initializeGame;
    window.startTimer = startTimer;
    window.resetGame = resetGame;
    window.showLeaderboardModal = showLeaderboardModal;
    window.hideLeaderboardModal = hideLeaderboardModal;
    window.addToLeaderboard = addToLeaderboard;
    window.isTopScore = isTopScore;
    window.playMusic = playMusic;
});

// Victory Modal Functions
function showVictoryModal(time, moves, pairs) {
    const overlay = document.getElementById('victoryModalOverlay');
    const timeEl = document.getElementById('modalFinalTime');
    const movesEl = document.getElementById('modalMoves');
    const pairsEl = document.getElementById('modalPairs');

    timeEl.textContent = time;
    movesEl.textContent = moves;
    pairsEl.textContent = `${pairs}/8`;

    overlay.classList.add('show');
}

function hideVictoryModal() {
    document.getElementById('victoryModalOverlay').classList.remove('show');
}

function handlePlayAgain() {
    hideVictoryModal();
    window.resetGame();
    window.initializeGame();
    window.startTimer();
    if (window.playMusic) window.playMusic();
}

function handleGoHome() {
    hideVictoryModal();
    const gamePage = document.getElementById('game-page');
    const introPage = document.getElementById('intro-page');
    gamePage.style.display = 'none';
    introPage.classList.remove('hidden');
    window.resetGame();
}

// NEW: Handle View Leaderboard from Victory Modal
function handleViewLeaderboard() {
    // Get player name from input at the TOP of the game page
    const playerNameInput = document.getElementById('playerNameInput');
    let playerName = 'Anonymous';

    if (playerNameInput && playerNameInput.value.trim()) {
        playerName = playerNameInput.value.trim();
    }

    // Get current game stats from the victory modal
    const timeEl = document.getElementById('modalFinalTime');
    const movesEl = document.getElementById('modalMoves');
    const time = timeEl.textContent;
    const moves = parseInt(movesEl.textContent);

    console.log('Saving score:', { playerName, time, moves }); // Debug

    // Add score to leaderboard
    window.addToLeaderboard(playerName, time, moves);

    // Hide victory modal
    hideVictoryModal();

    // Show leaderboard with the new score
    setTimeout(() => {
        window.showLeaderboardModal();
    }, 300);
}