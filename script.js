function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? 'PM' : 'AM';

  // Convert 24-hour to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; 

  // Add leading zeros
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;

  let timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
  document.getElementById('clock').innerText = timeString;
}

// Update every second
setInterval(updateClock, 1000);

// Run immediately to avoid delay
updateClock();
