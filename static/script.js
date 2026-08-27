const articles = [
  {
    title: 'React',
    likesCount: 567,
    description: 'React is a JavaScript library'
  },
  {
    title: 'Vue',
    likesCount: 345,
    description: 'Vue is a progressive framework'
  }
]

const renderArticle = (article) => {
  const articleElement = document.createElement('article');
  articleElement.classList.add('article');

  const titleElement = document.createElement('h2');
  titleElement.textContent = article.title;

  const descriptionElement = document.createElement('p');
  descriptionElement.textContent = article.description;

  const likeButton = renderLike(article.likesCount);

  articleElement.appendChild(titleElement);
  articleElement.appendChild(descriptionElement);
  articleElement.appendChild(likeButton);

  return articleElement;
}


const renderLike = (count) => {
  const container = document.createElement('div');
  container.classList.add('like');

  const button = document.createElement('button');
  button.className = 'like__button';

  const likeElement = document.createElement('span');
  likeElement.classList.add('like__count');
  likeElement.textContent = count;

  button.appendChild(likeElement);
  container.append(button);

  return container;
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('.like__button');
  if (!button) {
    console.log('not a like button');
    return;
  }

  const countElement = button.querySelector('.like__count');

  const count = Number(countElement.textContent);
  countElement.textContent = count + 1;

  console.log('like button clicked', countElement.textContent);
});

const onLoad = (callback) => {
  if (document.readyState !== 'loading') {
    return callback();
  }
  document.addEventListener('DOMContentLoaded', callback);
}

onLoad(() => {
  const root = document.querySelector('#app');

  articles.forEach((article) => {
    const articleElement = renderArticle(article);
    root.appendChild(articleElement);
  });
});