
// Задание 1. Создайте класс Book.
// Конструктор принимает название книги и автора.
// Сохраните оба значения в свойствах объекта.
//
// Реализуйте методы:
// 1. getInfo() — возвращает название книги и автора.
// 2. changeTitle(newTitle) — изменяет название книги.

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    getInfo(){
        return `Название книги: ${this.title}, Автор: ${this.author}`
    }

    changeTitle(newTitle){
        this.title = newTitle;
    }
}


// Задание 2. Создайте класс EBook.
// Унаследуйте его от класса Book с помощью extends.
// Конструктор дополнительно принимает format.
// Используйте super() для вызова конструктора родителя.
// Добавьте метод getFileName(), который возвращает
// название книги с форматом файла.

class EBook extends Book{
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    getFileName(){
        return `${this.title}.${this.format}`
    }
}

module.exports = { Book, EBook };
