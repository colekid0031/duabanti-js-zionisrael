class Book {
  constructor(title, author, genre, year, typeOfBook) {
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.year = year;
    this.typeOfBook = typeOfBook;
    this.age = new Date().getFullYear() - this.year;
  }

  getType() {
    return this.typeOfBook;
  }

  summary() {
    
    return `${this.title} was created by ${this.author} in ${this.year}`;
  }

  getGenre() {
    return `${this.title} is a ${this.genre} ${this.typeOfBook}`;
  }
}

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    if (book instanceof Book) {
      this.books.push(book);
    } else {
      console.error("Only instances of Book can be added.");
    }
  }

  amountOfBooks() {
    return this.books.length;
  }

  getOldestBook() {
    if (this.books.length === 0) return null;

    return this.books.reduce((oldest, current) => {
      return current.age > oldest.age ? current : oldest;
    });
  }
}


const book1 = new Book("The Hobbit", "J.R.R. Tolkien", "Fantasy", 1937, "Novel");
const book2 = new Book("1984", "George Orwell", "Dystopian", 1949, "Novel");

const myLibrary = new Library("City Central Library");

myLibrary.addBook(book1);
myLibrary.addBook(book2);

console.log(myLibrary.amountOfBooks());
console.log(myLibrary.getOldestBook().summary()); 