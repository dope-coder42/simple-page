// Simple interactive script
document.addEventListener('DOMContentLoaded', () => {
  const counter = document.getElementById('counter');
  if (counter) {
    let count = 0;
    counter.addEventListener('click', () => {
      count++;
      counter.textContent = `Clicked ${count} times`;
    });
  }
});