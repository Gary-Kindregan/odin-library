const LIBRARY_CONTAINER = document.querySelector(".library");
const FORM = document.querySelector("form");

FORM.addEventListener("submit", (evt) => {
  evt.preventDefault();
  addBookToLibrary(
    FORM.title.value,
    FORM.author.value,
    FORM["number-of-pages"].value,
    FORM["has-read-book"].checked ? "Read" : "Not Read Yet",
  );

  displayBooks();
  FORM.reset();
});

function Book(title, author, numPages, hasRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.numPages = numPages;
  this.hasRead = hasRead;
}

var myLibrary = [];

function addBookToLibrary(title, author, numPages, hasRead) {
  myLibrary.push(new Book(title, author, numPages, hasRead));
}

function displayBooks() {
  LIBRARY_CONTAINER.innerHTML = "";
  myLibrary.forEach((book) => {
    LIBRARY_CONTAINER.appendChild(createBookCard(book));
  });
}

function createBookCard(book) {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book-card");
  bookDiv.setAttribute("data-id", book.id);

  const header = document.createElement("h3");
  header.classList.add("title");
  header.textContent = book.title;

  const readStatus = document.createElement("em");
  readStatus.classList.add("read-status");
  readStatus.textContent = book.hasRead;

  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = "by " + book.author;

  const pages = document.createElement("p");
  pages.classList.add("pages");
  pages.textContent = book.numPages + " Pages";

  const button = document.createElement("button");
  button.textContent = "Remove Book";
  button.addEventListener("click", (evt) => {
    removeBookFromLibrary(evt.target.parentNode.dataset.id);
  });

  bookDiv.append(header, readStatus, author, pages, button);
  return bookDiv;
}

function removeBookFromLibrary(bookIdToDelete) {
  myLibrary = myLibrary.filter((book) => book.id != bookIdToDelete);
  displayBooks();
}

addBookToLibrary("The Hobbit", "J.R.R Tolkien", 295, true);
addBookToLibrary("The Midnight Library", "Matt Haig", 100, true);
addBookToLibrary("Dungeon Crawler Carl", "Matt Dinniman", 450, false);
displayBooks();
