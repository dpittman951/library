class Book{
    constructor(title, author){
        this.title = title;
        this.author = author;
        this.id = crypto.randomUUID();
        this.isRead = false;
    }

    toggleRead(){
        this.isRead = !this.isRead;
    }

}

class Library{
    constructor(){
        this.myLibrary = [];
        this.tableBody = document.querySelector("#table tbody");
    }

    addBook(Book){
        this.myLibrary.push(Book);
        this.renderBook(Book);
    }

    removeBook(id){
        this.myLibrary = this.myLibrary.filter(book => book.id !== id);
        const row = this.tableBody.querySelector(`tr[data-id="${id}"]`);
        if(row) row.remove();
    }

    renderBook(Book){
        const newRow = document.createElement("tr");
        newRow.dataset.id = Book.id;

        const IdCell = document.createElement("td");
        IdCell.textContent = Book.id;

        const titleCell = document.createElement("td");
        titleCell.textContent = Book.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = Book.author;
    
        const readCell = document.createElement('td');
        const readButton = document.createElement("button");
        readButton.textContent = Book.isRead ? "Read" : "Not Read";
        readButton.style.backgroundColor = Book.isRead ? "green": "";
        readButton.addEventListener('click', () =>{
            Book.toggleRead();
            readButton.textContent = Book.isRead ? "Read" : "Not Read";
            readButton.style.backgroundColor = Book.isRead ? "green": "";
        });
        readCell.appendChild(readButton);
        
        const removeCell = document.createElement("td");
        const removeButton = document.createElement("button");
        removeButton.textContent = 'Remove';
        removeButton.classList.add("remove-button");
        removeButton.addEventListener('click', () =>{
            this.removeBook(Book.id);
        });
        removeCell.appendChild(removeButton);
    
        newRow.appendChild(IdCell);
        newRow.appendChild(titleCell);
        newRow.appendChild(authorCell);
        newRow.appendChild(removeCell);
        newRow.appendChild(readCell);
        this.tableBody.appendChild(newRow);
    }

    listBooks(){
        this.myLibrary.forEach(book =>
            console.log(`${book.id}:${book.title} by ${book.author}`)
        );
    }
    
}


document.addEventListener('DOMContentLoaded', () =>{
    const myLibrary = new Library();

    const example = new Book("Cranberries Are Only Good In Certain Situations","Jayson Tatum");
    myLibrary.addBook(example);
    myLibrary.listBooks();

    const newBook = document.getElementById("newBook");
    const newBookForm = document.getElementById("newBookForm");
    newBook.addEventListener('click', () => {
        newBookForm.style.display = newBookForm.style.display === 'none' ? 'flex':'none';
    });

    const submission = document.querySelector("#submit");
    submission.addEventListener('click', (e) =>{
        e.preventDefault(); //prevent refresh inside of a form
        const title = document.querySelector("#title").value.trim();
        const author = document.querySelector("#author").value.trim();

        if (!title || !author) {
            alert("Please fill out both fields.");
            return;
        }

        const newBook = new Book(title, author);
        myLibrary.addBook(newBook);

        document.querySelector("#title").value = "";
        document.querySelector("#author").value = "";
    });
}); 