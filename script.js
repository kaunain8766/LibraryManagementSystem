// ArrayList equivalent
let books = [];

// HashMap equivalent
let bookMap = {};

function addBook() {
    let id = document.getElementById("bookId").value;
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;
    let msg = document.getElementById("message");

    if (id === "" || name === "" || author === "") {
        msg.innerText = "Please fill all fields ❌";
        return;
    }

    if (bookMap[id]) {
        msg.innerText = "Book ID already exists ❌";
        return;
    }

    let book = { id, name, author };

    books.push(book);          // ArrayList
    bookMap[id] = book;        // HashMap

    displayBooks();
    msg.innerText = "Book added successfully ✅";
}

function deleteBook() {
    let id = document.getElementById("searchId").value;
    let msg = document.getElementById("message");

    if (!bookMap[id]) {
        msg.innerText = "Book not found ❌";
        return;
    }

    books = books.filter(book => book.id !== id);
    delete bookMap[id];

    displayBooks();
    msg.innerText = "Book deleted successfully 🗑️";
}

function searchBook() {
    let id = document.getElementById("searchId").value;
    let msg = document.getElementById("message");

    if (bookMap[id]) {
        let b = bookMap[id];
        msg.innerText = `Found: ${b.name} by ${b.author} ✅`;
    } else {
        msg.innerText = "Book not found ❌";
    }
}

function displayBooks() {
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach(book => {
        let li = document.createElement("li");
        li.innerText = `${book.id} - ${book.name} (${book.author})`;
        list.appendChild(li);
    });
}
