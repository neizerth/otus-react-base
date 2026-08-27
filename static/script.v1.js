const onLoad = (callback) => {
  if (document.readyState !== 'loading') {
    return callback();
  }
  document.addEventListener('DOMContentLoaded', callback);
}

onLoad(() => {
  document.querySelectorAll('.like__button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const countElement = btn.querySelector('.like__count');
      const count = Number(countElement.textContent);

      countElement.textContent = count + 1;
    });
  });
})