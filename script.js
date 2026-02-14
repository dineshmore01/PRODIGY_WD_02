// Variables to track time
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval = null;
let isRunning = false;
let lapCounter = 0;

// Get DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

// Format time to always show 2 digits
function formatTime(value) {
    return value < 10 ? '0' + value : value;
}

// Update display
function updateDisplay() {
    display.textContent = 
        formatTime(hours) + ':' + 
        formatTime(minutes) + ':' + 
        formatTime(seconds);
}

// Start function
function start() {
    if (!isRunning) {
        isRunning = true;
        interval = setInterval(() => {
            milliseconds += 10;
            
            if (milliseconds >= 1000) {
                milliseconds = 0;
                seconds++;
            }
            
            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }
            
            if (minutes >= 60) {
                minutes = 0;
                hours++;
            }
            
            updateDisplay();
        }, 10);

        // Update button states
        startBtn.textContent = 'Resume';
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

// Pause function
function pause() {
    if (isRunning) {
        clearInterval(interval);
        isRunning = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

// Reset function
function reset() {
    clearInterval(interval);
    isRunning = false;
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapCounter = 0;
    
    updateDisplay();
    
    // Reset button states
    startBtn.textContent = 'Start';
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    
    // Clear laps
    lapsList.innerHTML = '<div class="empty-laps">No laps recorded yet</div>';
}

// Lap function
function recordLap() {
    if (isRunning) {
        lapCounter++;
        
        // Remove empty message if it exists
        const emptyMessage = lapsList.querySelector('.empty-laps');
        if (emptyMessage) {
            emptyMessage.remove();
        }
        
        // Create lap item
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'lap-number';
        lapNumber.textContent = 'Lap ' + lapCounter;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'lap-time';
        lapTime.textContent = 
            formatTime(hours) + ':' + 
            formatTime(minutes) + ':' + 
            formatTime(seconds);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        
        // Add to top of list
        lapsList.insertBefore(lapItem, lapsList.firstChild);
    }
}

// Event listeners
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (isRunning) {
            pause();
        } else {
            start();
        }
    } else if (e.code === 'KeyR') {
        reset();
    } else if (e.code === 'KeyL' && isRunning) {
        recordLap();
    }
});