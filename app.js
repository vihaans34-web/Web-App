let count = 0;
const btn = document.getElementById('counter');
btn.addEventListener('click', () => {
  count += 1;
  btn.textContent = `Clicks: ${count}`;
});
