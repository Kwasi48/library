const delib = [];

function Book(title, pages, author) {
    this.title  = title
    this.pages = pages
    this.author=author
}

function addToLib (book) {
    delib.push(book)
}

potter = new Book('Harry Potter', '240', 'J.K Rowlings')
things = new Book('Things Fall Apart', '120', 'Chinua Achebe')
twist  = new Book ('Oliver Twist', '44', 'Charles Dickens')


addToLib(potter)
addToLib(things)
addToLib(twist)

function displayBooks (){
    for (let index = 0; index < delib.length; index++) {
    const book = delib[index];
    console.log(book.title)
    }
}

displayBooks()


