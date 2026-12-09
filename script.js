const delib = [];

function Book(title, pages, author) {
    this.title  = title
    this.pages = pages
    this.author=author
}

function addToLib (title, pages, author) {
    book = new Book(title, pages, author)
    delib.push(book)
}
for (){}