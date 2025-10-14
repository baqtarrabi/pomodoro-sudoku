document.addEventListener('DOMContentLoaded', () => {
  let timeLeft = 25 * 60;
  let timer;
  let isRunning = false;
  let isFocus = true;
  let sessions = 0;
  let breakTimer; // handles Sudoku break timer

  const timeDisplay = document.getElementById('time-display');
  const modeLabel = document.getElementById('mode-label');
  const progressBar = document.getElementById('progress-bar');
  const sessionCount = document.getElementById('session-count');
  const focusInput = document.getElementById('focus-input');
  const breakInput = document.getElementById('break-input');
  const settingsPanel = document.getElementById('settings-panel');
  const sudokuSection = document.getElementById('sudoku-section');
  const timerSection = document.getElementById('timer-section');
  const breakTimerDisplay = document.getElementById('break-timer');

  // Load saved settings if available
  if (localStorage.getItem('focusTime')) focusInput.value = localStorage.getItem('focusTime');
  if (localStorage.getItem('breakTime')) breakInput.value = localStorage.getItem('breakTime');

  // --- Timer Display Update ---
  function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    const focusMinutes = parseInt(localStorage.getItem('focusTime')) || 25;
    const breakMinutes = parseInt(localStorage.getItem('breakTime')) || 5;
    const totalTime = isFocus ? focusMinutes * 60 : breakMinutes * 60;
    const progress = ((totalTime - timeLeft) / totalTime) * 100;
    progressBar.style.width = `${progress}%`;
  }

  // --- Main Pomodoro Timer ---
  function startTimer() {
    if (!isRunning) {
      isRunning = true;
      timer = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft <= 0) {
          clearInterval(timer);
          isRunning = false;
          switchMode();
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
  }

  function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    const focusMinutes = parseInt(localStorage.getItem('focusTime')) || 25;
    const breakMinutes = parseInt(localStorage.getItem('breakTime')) || 5;
    timeLeft = isFocus ? focusMinutes * 60 : breakMinutes * 60;
    updateDisplay();
  }

  // --- Start Break Timer (Sudoku phase) ---
  function startBreakTimer() {
    clearInterval(breakTimer);
    const breakMinutes = parseInt(localStorage.getItem('breakTime')) || 5;
    let breakTimeLeft = breakMinutes * 60;

    const updateBreakDisplay = () => {
      const m = Math.floor(breakTimeLeft / 60);
      const s = breakTimeLeft % 60;
      breakTimerDisplay.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    updateBreakDisplay();
    breakTimer = setInterval(() => {
      breakTimeLeft--;
      updateBreakDisplay();

      if (breakTimeLeft <= 0) {
        clearInterval(breakTimer);
        alert('⏰ Break over! Time to focus again.');
        backToFocus(); // reset back to Focus Time automatically
      }
    }, 1000);
  }

  // --- Switch between Focus and Break ---
  function switchMode() {
    if (isFocus) {
      sessions++;
      sessionCount.textContent = `Completed Pomodoros: ${sessions}`;
    }

    isFocus = !isFocus;

    const focusMinutes = parseInt(localStorage.getItem('focusTime')) || 25;
    const breakMinutes = parseInt(localStorage.getItem('breakTime')) || 5;
    timeLeft = isFocus ? focusMinutes * 60 : breakMinutes * 60;

    progressBar.style.width = '0%';
    modeLabel.textContent = isFocus ? 'Focus Time' : 'Break Time';
    modeLabel.style.color = isFocus ? '#999' : '#39ff14';
    timeDisplay.style.color = isFocus ? '#39ff14' : '#00ffff';
    updateDisplay();

    if (!isFocus) {
      // Break mode (show Sudoku)
      timerSection.style.display = 'none';
      sudokuSection.style.display = 'block';
      if (typeof generateSudoku === 'function') generateSudoku();
      startBreakTimer();
    } else {
      // Focus mode
      sudokuSection.style.display = 'none';
      timerSection.style.display = 'block';
    }
  }

  // --- Return to Focus Mode (used when break ends or "Back to Study" clicked) ---
  function backToFocus() {
    clearInterval(breakTimer); // stop the break timer

    sudokuSection.style.display = 'none';
    timerSection.style.display = 'block';

    // Reset visual labels and state
    isFocus = true;
    modeLabel.textContent = 'Focus Time';
    modeLabel.style.color = '#999';
    timeDisplay.style.color = '#39ff14';

    // Reset to user's custom focus duration
    const focusMinutes = parseInt(localStorage.getItem('focusTime')) || 25;
    timeLeft = focusMinutes * 60;
    updateDisplay();

    // Reset progress bar
    progressBar.style.width = '0%';
  }

  // --- Event Listeners ---
  document.getElementById('start-btn').addEventListener('click', startTimer);
  document.getElementById('pause-btn').addEventListener('click', pauseTimer);
  document.getElementById('reset-btn').addEventListener('click', resetTimer);
  document.getElementById('settings-btn').addEventListener('click', () => {
    settingsPanel.style.display = settingsPanel.style.display === 'none' ? 'flex' : 'none';
  });
  document.getElementById('save-settings').addEventListener('click', () => {
    localStorage.setItem('focusTime', focusInput.value);
    localStorage.setItem('breakTime', breakInput.value);
    resetTimer();
    settingsPanel.style.display = 'none';
  });
  document.getElementById('back-btn').addEventListener('click', backToFocus);

  updateDisplay();
});
