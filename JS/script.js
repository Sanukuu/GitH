// Находим и сохраняем в переменную кнопку, которая переключает тему
// document - команда, позволяющая проанализировать весь html документ
// getElementById - найти и получить элемент под id
const buttonTheme = document.getElementById('themeToggle');

// Создание функции для переключения темы страницы
function toggleTheme(){
    // body - это тэг из html страницы
    // classList - возвращает список всех классов у элемента
    // toggle() - переключает класс на указаный в () (доавбляет, если его нет, и удаляет, если он есть)
    document.body.classList.toggle('dark-theme');

    // contains() - провряет, содержит ли он класс ...
    if(document.body.classList.contains('dark-theme')){
        // buttonTheme - наша переменная, отсылающая к кнопке
        // textContent - изменить содержимое (текст) тега
        buttonTheme.textContent = '☀️ Светлая тема';
    }else{
        buttonTheme.textContent = '🌙 Темная тема';
    }
}

// addEventListener - "слушает" событие, на которое надо отозваться
// toggleTheme - наша функция выполнится после клика по кнопке
buttonTheme.addEventListener('click', toggleTheme)