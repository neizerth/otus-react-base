document.addEventListener('click', (e) => {
  if (!e.target.classList.contains('like__button')) {
    return;
  }

  const countElement = e.target.querySelector('.like__count');
  const count = Number(countElement.textContent);
  countElement.textContent = count + 1;
});