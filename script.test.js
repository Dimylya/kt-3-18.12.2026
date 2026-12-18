const { test, describe } = require('node:test');
const assert = require('node:assert/strict');

const { Book, EBook } = require('./scripts.js');

describe('Book', () => {
  test('конструктор сохраняет название и автора', () => {
    const book = new Book('Война и мир', 'Лев Толстой');

    assert.equal(book.title, 'Война и мир');
    assert.equal(book.author, 'Лев Толстой');
  });

  test('getInfo возвращает информацию о книге', () => {
    const book = new Book('Мастер и Маргарита', 'Михаил Булгаков');

    assert.equal(
      book.getInfo(),
      'Название книги: Мастер и Маргарита, Автор: Михаил Булгаков'
    );
  });

  test('changeTitle изменяет название книги', () => {
    const book = new Book('Старое название', 'Автор');

    book.changeTitle('Новое название');

    assert.equal(book.title, 'Новое название');
    assert.equal(book.getInfo(), 'Название книги: Новое название, Автор: Автор');
  });
});

describe('EBook', () => {
  test('наследуется от Book', () => {
    const ebook = new EBook('Книга', 'Автор', 'pdf');

    assert.ok(ebook instanceof Book);
    assert.ok(ebook instanceof EBook);
  });

  test('конструктор сохраняет формат и данные родителя', () => {
    const ebook = new EBook('Книга', 'Автор', 'epub');

    assert.equal(ebook.title, 'Книга');
    assert.equal(ebook.author, 'Автор');
    assert.equal(ebook.format, 'epub');
    assert.equal(ebook.getInfo(), 'Название книги: Книга, Автор: Автор');
  });

  test('getFileName возвращает название с расширением формата', () => {
    const ebook = new EBook('JavaScript', 'Брендан Айх', 'pdf');

    assert.equal(ebook.getFileName(), 'JavaScript.pdf');
  });

  test('getFileName учитывает новое название после changeTitle', () => {
    const ebook = new EBook('Старое название', 'Автор', 'fb2');

    ebook.changeTitle('Новое название');

    assert.equal(ebook.getFileName(), 'Новое название.fb2');
  });
});
