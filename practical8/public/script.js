let count = localStorage.getItem('repCount') 
  ? parseInt(localStorage.getItem('repCount')) 
  : 0;

const counterDisplay = document.getElementById('counter');

function updateDisplay() {
  counterDisplay.textContent = count;
  localStorage.setItem('repCount', count);
}

function changeCount(value) {
  count += value;
  if (count < 0) count = 0;
  updateDisplay();
}

function resetCount() {
  count = 0;
  updateDisplay();
}

updateDisplay(); // Show stored count on page load
