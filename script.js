function Library() {
    this.books = [];

    this.addBook = function (book) {
        this.books.push(book);
        this.displayBooks();
    };

    this.removeBook = function (bookIdToDelete) {
        this.books = this.books.filter((book) => book.id != bookIdToDelete);
        this.displayBooks();
    };

    this.displayBooks = function () {
        const libraryContainer = document.querySelector(".library");
        libraryContainer.innerHTML = "";
        this.books.forEach((book) => {
            libraryContainer.appendChild(createBookCard(book));
        });
    };
}

function Book(title, author, numPages, hasRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.numPages = numPages;
    this.hasRead = hasRead;
    this.htmlCard = createBookCard(this);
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
        library.removeBook(evt.target.parentNode.dataset.id);
    });

    bookDiv.append(header, readStatus, author, pages, button);
    return bookDiv;
}

const form = document.querySelector("form");
form.addEventListener("submit", (evt) => {
    evt.preventDefault();
    library.addBook(
        new Book(
            this.title.value,
            this.author.value,
            this["number-of-pages"].value,
            this["has-read-book"].checked ? "Read" : "Not Read Yet",
        ),
    );

    form.reset();
});

const library = new Library();
library.addBook(new Book("The Hobbit", "J.R.R Tolkien", 295, true));
library.addBook(new Book("The Midnight Library", "Matt Haig", 100, true));
library.addBook(new Book("Dungeon Crawler Carl", "Matt Dinniman", 350, false));
library.displayBooks();
