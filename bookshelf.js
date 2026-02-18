//whattt



let bookShelf = ["The Great Gatsby", "To Kill a Mockingbird", "Lord of the flies", "Pride and Prejudice"];


//Add book to front
function addFront() {
    let bookInput = document.getElementById("Bookinput");
    let bookName = bookInput.value.trim();
    if (bookName) {
        bookShelf.unshift(bookName);
        bookInput.value = "";
        displayBooks();
    }
}

//Add book to end
function addEnd() {
    let bookInput = document.getElementById("Bookinput");
    let bookName = bookInput.value.trim();
    if (bookName) {
        bookShelf.push(bookName);
        bookInput.value = "";
        displayBooks();
    }
}

//Remove book front
function removeFront() {
    if (bookShelf.length > 0) {
        bookShelf.shift();
        displayBooks();
    }
}


//Remove book end
function removeEnd() {
    if (bookShelf.length > 0) {
        bookShelf.pop();
        displayBooks();
    }
}


function displayBooks(){
    // get by ID "output"
    const output = document.getElementById("output");

    let html=`
    <h2>Current Book Shelf</h2>
    <p>Front of Shelf</p>
    `;

    if (bookShelf.length === 0) {
        html += `<p>No books on shelf</p>`;
    } else {
        html += `<ol>`;
        // for loop through books
        for (let i = 0; i < bookShelf.length; i++) {
            // html += `<li>Book Name</li>`
            html += `<li>${bookShelf[i]}</li>`;
        }
        html += `</ol>`;
    }

    html += `<p>End of Shelf</p>`;
    // output.innerHTML = html
    output.innerHTML = html;
}
displayBooks()