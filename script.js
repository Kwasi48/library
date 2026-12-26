const delib = [];

function Book(title, pages, author, read=false, id=crypto.randomUUID()) {
    this.title  = title
    this.pages = pages
    this.author=author
    this.id = id
    this.read = read
}

Book.prototype.isRead = function(){
    this.read = !this.read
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





const del = "delete"

const container  = document.getElementById("cards")
const deleteButton = document.querySelector(".delete")
const bookForm  = document.getElementById("book-form")
const dialog = document.getElementById('dialg')
const openD  = document.getElementById("openD")
const subbtn = document.getElementById("sbt")
const cnbtn = document.getElementById("cal")


openD.addEventListener('click', ()=> {
    dialog.showModal()
})

cnbtn.addEventListener('click', ()=> {
    dialog.close()
})

 

bookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const author = document.getElementById("author").value
    const title = document.getElementById("title").value
    const pages = document.getElementById('pages').value
    

    const nwbook = new Book(title, pages, author)
    addToLib(nwbook)
    displayLib()
    dialog.close()

})

function displayLib(){
    container,innerHTML = ''
    delib.forEach((book, index) => {
        const card = document.createElement('div');
        card.classList.add('card');

        const 
    })
}






function deleteBook (index){
    delib.splice(index, 1)
     displayLib()
}

displayBooks()
 
// deleteButton.addEventListener('click', ()=> {
    
// })




// vis = delib[0]
// console.log(vis.title, vis.author)

