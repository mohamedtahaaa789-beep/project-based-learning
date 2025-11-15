// Global variables
let currentSlide = 1;
const totalSlides = 19;
let spyPlayerNumber = null;
let timerInterval = null;
let timeRemaining = 240; // 4 minutes in seconds
let votes = {};
const vocabWords = [
    'Arbitrary', 'Catalyst', 'Facilitate', 'Incorrigible', 'Militant',
    'Paramount', 'Rebut', 'Reprimand', 'Servitude', 'Slapdash'
];

// Initialize Three.js space background
function initSpaceBackground() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('space-background').appendChild(renderer.domElement);
    
    // Create stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 3000;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 2000;
        positions[i + 1] = (Math.random() - 0.5) * 2000;
        positions[i + 2] = (Math.random() - 0.5) * 2000;
        
        // Random colors (white, blue, purple)
        const colorChoice = Math.random();
        if (colorChoice < 0.6) {
            colors[i] = 1;
            colors[i + 1] = 1;
            colors[i + 2] = 1;
        } else if (colorChoice < 0.8) {
            colors[i] = 0.5;
            colors[i + 1] = 0.7;
            colors[i + 2] = 1;
        } else {
            colors[i] = 0.8;
            colors[i + 1] = 0.3;
            colors[i + 2] = 1;
        }
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const starMaterial = new THREE.PointsMaterial({
        size: 2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    
    // Add nebula effect (colored fog)
    scene.fog = new THREE.FogExp2(0x000033, 0.0003);
    
    camera.position.z = 5;
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        stars.rotation.x += 0.0001;
        stars.rotation.y += 0.0002;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Navigation functions
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

function goToSlide(slideNumber) {
    // Remove active class from current slide
    document.getElementById(`slide-${currentSlide}`).classList.remove('active');
    
    // Add active class to new slide
    currentSlide = slideNumber;
    document.getElementById(`slide-${currentSlide}`).classList.add('active');
    
    // Update slide counter
    document.getElementById('slide-counter').textContent = `${currentSlide} / ${totalSlides}`;
    
    // Special handling for spy game slides
    if (currentSlide === 15) {
        initializeSpyGame();
    }
}

// Riddle reveal
function revealAnswer() {
    document.getElementById('riddle-answer').classList.remove('hidden');
}

// Quiz functions
function checkAnswer(button, isCorrect) {
    const buttons = button.parentElement.querySelectorAll('.quiz-option');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
    });
    
    if (isCorrect) {
        button.classList.add('correct');
    } else {
        button.classList.add('incorrect');
        // Show correct answer
        buttons.forEach(btn => {
            if (btn !== button && !btn.classList.contains('incorrect')) {
                btn.classList.add('correct');
            }
        });
    }
}

// Spy Game Functions
function initializeSpyGame() {
    const playerGrid = document.getElementById('player-grid');
    playerGrid.innerHTML = '';
    
    // Randomly select spy
    spyPlayerNumber = Math.floor(Math.random() * 14) + 1;
    
    // Randomly select a word for this round
    const secretWord = vocabWords[Math.floor(Math.random() * vocabWords.length)];
    
    // Create 14 player boxes
    for (let i = 1; i <= 14; i++) {
        const playerBox = document.createElement('div');
        playerBox.className = 'player-box';
        playerBox.onclick = () => revealPlayerRole(i);
        
        const playerNumber = document.createElement('div');
        playerNumber.className = 'player-number';
        playerNumber.textContent = `Player ${i}`;
        
        const playerWord = document.createElement('div');
        playerWord.className = 'player-word';
        playerWord.textContent = 'Click to reveal';
        playerWord.id = `player-word-${i}`;
        
        playerBox.appendChild(playerNumber);
        playerBox.appendChild(playerWord);
        playerGrid.appendChild(playerBox);
    }
    
    // Store the secret word for this round
    window.currentSecretWord = secretWord;
}

function revealPlayerRole(playerNumber) {
    const wordElement = document.getElementById(`player-word-${playerNumber}`);
    
    if (playerNumber === spyPlayerNumber) {
        wordElement.innerHTML = '<span class="spy-indicator">🕵️ YOU ARE THE SPY!</span>';
        wordElement.parentElement.classList.add('revealed');
    } else {
        wordElement.textContent = `Word: ${window.currentSecretWord}`;
        wordElement.parentElement.classList.add('revealed');
    }
}

function resetSpyGame() {
    initializeSpyGame();
    votes = {};
    timeRemaining = 240;
    stopTimer();
}

function startSpyGame() {
    // Start timer
    timeRemaining = 240;
    startTimer();
    
    // Initialize voting grid
    initializeVotingGrid();
    
    nextSlide();
}

function startTimer() {
    stopTimer(); // Clear any existing timer
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        const timerDisplay = document.getElementById('timer');
        
        if (timerDisplay) {
            timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (timeRemaining <= 0) {
            stopTimer();
            // Auto-advance to voting
            if (currentSlide === 16) {
                nextSlide();
            }
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function initializeVotingGrid() {
    const votingGrid = document.getElementById('voting-grid');
    votingGrid.innerHTML = '';
    votes = {};
    
    for (let i = 1; i <= 14; i++) {
        const voteButton = document.createElement('button');
        voteButton.className = 'vote-button';
        voteButton.textContent = `Player ${i}`;
        voteButton.onclick = () => castVote(i, voteButton);
        voteButton.id = `vote-btn-${i}`;
        votingGrid.appendChild(voteButton);
    }
}

function castVote(playerNumber, button) {
    // Increment vote count
    votes[playerNumber] = (votes[playerNumber] || 0) + 1;
    
    // Visual feedback
    button.classList.add('voted');
    setTimeout(() => button.classList.remove('voted'), 300);
    
    // Update results
    updateVoteResults();
}

function updateVoteResults() {
    const resultsDiv = document.getElementById('vote-results');
    let resultsHTML = '<h3>Current Votes:</h3>';
    
    const sortedVotes = Object.entries(votes).sort((a, b) => b[1] - a[1]);
    
    if (sortedVotes.length === 0) {
        resultsHTML += '<p>No votes cast yet</p>';
    } else {
        sortedVotes.forEach(([player, count]) => {
            const percentage = Math.round((count / Object.values(votes).reduce((a, b) => a + b, 0)) * 100);
            resultsHTML += `<p>Player ${player}: ${count} vote(s) (${percentage}%)</p>`;
        });
    }
    
    resultsDiv.innerHTML = resultsHTML;
}

function revealSpy() {
    const spyRevealElement = document.getElementById('spy-reveal');
    const missionStatusElement = document.getElementById('mission-status');
    
    spyRevealElement.textContent = `The Spy was: Player ${spyPlayerNumber}`;
    
    // Check if players voted correctly
    const topVoted = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
    
    if (topVoted && parseInt(topVoted[0]) === spyPlayerNumber) {
        missionStatusElement.textContent = '✅ Mission Accomplished! The spy was caught!';
        missionStatusElement.style.color = '#00ff88';
    } else if (topVoted) {
        missionStatusElement.textContent = `❌ Mission Failed! You suspected Player ${topVoted[0]}, but the spy escaped!`;
        missionStatusElement.style.color = '#ff0044';
    } else {
        missionStatusElement.textContent = '❌ Mission Failed! No votes were cast!';
        missionStatusElement.style.color = '#ff0044';
    }
    
    nextSlide();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'Escape') {
        goToSlide(1);
    }
});

// Initialize on page load
window.addEventListener('load', () => {
    initSpaceBackground();
    
    // Check for hash in URL to jump to specific slide
    const hash = window.location.hash;
    if (hash && hash.startsWith('#slide-')) {
        const slideNum = parseInt(hash.replace('#slide-', ''));
        if (slideNum >= 1 && slideNum <= totalSlides) {
            goToSlide(slideNum);
        } else {
            goToSlide(1);
        }
    } else {
        goToSlide(1);
    }
});

// Cleanup timer on page unload
window.addEventListener('beforeunload', () => {
    stopTimer();
});

// Expose goToSlide globally for console access
window.goToSlide = goToSlide;
