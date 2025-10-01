const pad = n => String(n).padStart(2, '0');

function time() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('mins').textContent = pad(minutes);
  document.getElementById('secs').textContent = pad(seconds);
}
time();

setInterval(time, 1000);
