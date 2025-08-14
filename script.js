document.getElementById('book-form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Get input values
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const year = document.getElementById('year').value.trim();

  if (!title || !author || !year) {
    alert('Please fill in all fields.');
    return;
  }

  // Create book object
  const book = {
    id: Date.now(),
    title,
    author,
    year
  };

  addBookToList(book);
  clearForm();
});

function addBookToList(book) {
  const list = document.getElementById('book-list');

  const li = document.createElement('li');
  li.dataset.id = book.id;

  li.innerHTML = `
    <span><strong>${book.title}</strong> by ${book.author} (${book.year})</span>
    <button class="delete-btn">Delete</button>
  `;

  list.appendChild(li);

  li.querySelector('.delete-btn').addEventListener('click', () => {
    list.removeChild(li);
  });
}

function clearForm() {
  document.getElementById('title').value = '';
  document.getElementById('author').value = '';
  document.getElementById('year').value = '';
}
