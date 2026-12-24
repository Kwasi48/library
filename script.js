const delib = [];

function Book(title, pages, author, id=crypto.randomUUID()) {
    this.title  = title
    this.pages = pages
    this.author=author
    this.id = id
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

const del = "delete"

const container  = document.getElementById("cards")
const deleteButton = document.querySelector(".delete")

container.innerHTML = delib.map(books =>`
    <div class="card">
        <div class="inn">
            <h3>${books.author}</h3>
            <p>${books.title}</p>
            <p>${books.pages}</p>
            <div><button class="delete">${del}</button></div>
        </div>
    </div>
`).join("")


// deleteButton.addEventListener('click', ()=> {
    
// })




vis = delib[0]
console.log(vis.title, vis.author)

