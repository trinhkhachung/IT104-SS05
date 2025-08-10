"use strict";
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        for (let i = 0; i < this.books.length; i++) {
            const book = this.books[i];
            console.log(`${i + 1}. ${book.getTitle()} - ${book.getAuthor()}`);
        }
    }
}
const book1 = new Book("BOOK1", "Author1");
const book2 = new Book("BOOK1", "Author1");
const book3 = new Book("BOOK1", "Author1");
const book4 = new Book("BOOK1", "Author1");
const book5 = new Book("BOOK1", "Author1");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.showBooks();
