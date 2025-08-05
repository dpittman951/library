const myLibrary = [];

function Book(title, author){
    this.title = title;
    this.author = author;
    this.id = crypto.randomUUID();
}

const example = new Book("Cranberries Are Only Good In Certain Situations","Jayson Tatum");
myLibrary.push(example);

let helper;

function addBookToLibrary(Book){
    myLibrary.push(Book);
    const tableBody = document.querySelector("#books tbody");
    const newRow = document.createElement("tr");
    const IdCell = document.createElement("td");
    IdCell.textContent = Book.id;
    const titleCell = document.createElement("td");
    titleCell.textContent = Book.title;
    const authorCell = document.createElement("td");
    authorCell.textContent = Book.author;

    const isRead = document.createElement('td');
    let readButton = document.createElement("button");
    readButton.textContent = 'Not Read';
    isRead.appendChild(readButton);
    isRead.addEventListener('click', (e) =>{
        if(readButton.textContent === 'Not Read'){
            readButton.textContent = 'Read';
            readButton.style.backgroundColor = 'green';
        }else{
            readButton.textContent = 'Not Read';
            readButton.style.backgroundColor = '';
        }
    });

    const removeBook = document.createElement("td");
    const removeButton = document.createElement("button");
    removeButton.textContent = 'Remove';
    removeButton.classList.add("remove-button");

    removeButton.addEventListener('click', (e) =>{
        const rowElement = e.target.closest('tr');
        const bookId = rowElement.querySelector("td").textContent;
        myLibrary.splice(myLibrary.findIndex(book => book.id == bookId)) 
        rowElement.remove();
    });
    removeBook.appendChild(removeButton);

    newRow.appendChild(IdCell);
    newRow.appendChild(titleCell);
    newRow.appendChild(authorCell);
    newRow.appendChild(removeBook);
    newRow.appendChild(isRead);
    tableBody.appendChild(newRow);
}

function listBooks(){
    for(let book in myLibrary){
        console.log(`${book.id}:${book.title} by ${book.author}`);
    }
}

document.addEventListener('DOMContentLoaded', listBooks()); 



const newBook = document.getElementById("newBook");
const newBookForm = document.getElementById("newBookForm");
newBook.addEventListener('click', () => {
    if(newBookForm.style.display === 'none'){
        newBookForm.style.display = 'flex';
    }else{
        newBookForm.style.display = 'none';
    }
});

const submission = document.querySelector("#submit");
submission.addEventListener('click', (e) =>{
    e.preventDefault(); //prevent refresh inside of a form
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;

    if (!title || !author) {
        alert("Please fill out both fields.");
        return;
    }

    const newBook = {
        id: crypto.randomUUID(), // unique ID
        title: title,
        author: author
    };
    addBookToLibrary(newBook);
});