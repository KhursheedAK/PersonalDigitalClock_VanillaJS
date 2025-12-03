document.addEventListener('DOMContentLoaded', () => {
  console.log('Document loaded');

  let is24Hour = true; // default mode

  const updateTime = () => {
    let date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let displayHours = hours;
    let ampm = '';

    // Convert to 12-hour format if needed
    if (!is24Hour) {
      ampm = hours >= 12 ? 'PM' : 'AM';
      displayHours = hours % 12 || 12;
    }

    let paddedHours = displayHours.toString().padStart(2, '0');
    let paddedMinutes = minutes.toString().padStart(2, '0');
    let paddedSeconds = seconds.toString().padStart(2, '0');

    let digitalClockTimer = document.querySelector('.digital-clock-timer');

    digitalClockTimer.innerHTML = `<h1>${paddedHours}:${paddedMinutes}:${paddedSeconds} ${
      !is24Hour ? ampm : ''
    }</h1>`;
  };

  const toggler = document.querySelector('.digital-clock-mode-toggler');

  // toggle button
  document
    .querySelector('.digital-clock-mode-toggler')
    .addEventListener('click', () => {
      is24Hour = !is24Hour;

      toggler.querySelector('#toggle-btn').innerText = is24Hour
        ? 'Switch to 12-hour mode'
        : 'Switch to 24-hour mode';
    });

  updateTime();
  setInterval(updateTime, 1000);
});
