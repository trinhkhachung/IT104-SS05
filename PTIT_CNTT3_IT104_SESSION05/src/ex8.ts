class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId(): number {
        return this.id;
    }
    getTitle(): string {
        return this.title;
    }
    getAuthor(): string {
        return this.author;
    }
    setTitle(newTitle: string): void {
        this.title = newTitle;
    }
    setAuthor(newAuthor: string): void {
        this.author = newAuthor;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }
    showBooks(): void {
        for (let i = 0; i < this.books.length; i++) {
            const book = this.books[i];
            console.log(`${i + 1}. [${book.getId()}] ${book.getTitle()} - ${book.getAuthor()}`);
        }
    }
    updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
        } else {
            console.log(`Không tìm thấy sách với id: ${id}`);
        }
    }
    findBooksByTitle(title: string): void {
        const foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (foundBooks.length === 0) {
            console.log(`Không tìm thấy sách với tên: ${title}`);
        } else {
            console.log(`Các sách tìm thấy với tên "${title}":`);
            foundBooks.forEach((book, i) => {
                console.log(`${i + 1}. [${book.getId()}] ${book.getTitle()} - ${book.getAuthor()}`);
            });
        }
    }
}

const book1 = new Book(1, "BOOK1", "Author1");
const book2 = new Book(2, "BOOK2", "Author2");
const book3 = new Book(3, "BOOK3", "Author3");
const book4 = new Book(4, "BOOK4", "Author4");
const book5 = new Book(5, "BOOK5", "Author5");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.updateBookById(3, "BOOK3 (Updated)", "Author3 (Updated)");
library.showBooks();
library.findBooksByTitle("BOOK3");