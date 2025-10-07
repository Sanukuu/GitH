//Находим все необходимые элементы на стрнице и сохраняем в переменные
const buttonTheme = document.getElementById('themeToggle');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');

//Массив для хранения данных (задач)
let tasks = [];

function toggleTheme(){
    document.body.classList.toggle('dark-theme');

    if(document.body.classList.contains('dark-theme')){
        buttonTheme.textContent = ' Светлая тема';
//Локальное хранение состояние темы (чтобы сохранить тему после перезагрузки)
        localStorage.setItem('darkTheme', 'enabled');
    }else{
        buttonTheme.textContent = ' Темная тема';
        localStorage.setItem('darkTheme', 'disabled');
    }
}


//ФУНКЦИИ ДЛЯ РАБОТЫ С ЗАДАЧАМИ

//Функция добавления новой задачи
function addTask(){
//trim-убирает лишние пробелы в значении
    const taskText = taskInput.value.trim();
// Проверка на пустое поле ввода
    if (taskText == '') {
        alert('Пожалуйста введите задачу!');
        return; //Выход из функции (прерывание выполения функции)
    }

//Создание объекта задачи
//Объекты - это структура, которая хранит данные в виде пар - ключ, значение
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    }

//Добавление нашей задачи в список (массив) задач
//push()-добавление элемента в конец списка (append в python)
    tasks.push(newTask);

//Очищаем поля ввода после внесения данных
    taskInput.value = '';

    saveTasks();

//Обновляем список задач (отображение списка)
    renderTasks();

//Обновляем счетчики задач
    updateCounters();
} 

//Функция для выполнения задачи
function toggleTaskCompletion(taskId){
//Будем искать задачу в массиве по id
//find() - метод поиска элемента в массиве
    const task = tasks.find(task => task.id === taskId);

//Если задача найдена
    if(task){
        task.completed = !task.completed; //Преобразовать в противоположное значение
        saveTasks();
        renderTasks();
        updateCounters();
    }
}

//Функция удаления задачи
function deleteTask(taskId){
    //filter()-метод создания нового массива, с элементами, которые прошли фильтрацию
    //Оставляем только те задачи, которые прошли проверку (их id не равен удаляемому)
    tasks = tasks.filter(task => task.id !== taskId);

    saveTasks();
    renderTasks();
    updateCounters();
}

// Обновление счетчика задач, при изменении задач (удалении, добавлении и тд)
function updateCounters(){
    // length - свойство, которое возвращает число элементов в массиве
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(task => task.completed).length;

    // Обновим текст счетчиков в HTML
    totalTasksSpan.textContent = totalTasks;
    completedTasksSpan.textContent = completedTasks;
}


// Функция отображения (обновления) всего списка задач
function renderTasks(){
// Очищение текущего списка
    taskList.innerHTML = '';

    // Перебераем все элементы в массиве
    // forEach() - метод перебора каждого элемента массива
    tasks.forEach(task => {
        // Создание элемента списка
        // CreateElement() - метод создания нового HTML-элемента
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';

        // Добавление класса если задача выполнена
        if(task.completed){
            taskItem.classList.add('completed');
        }

        // Создание HTML структуры для новой задачи
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">X</button>
        `;

        // Обработчики событий для чекбокса и крестика
        const checkbox = taskItem.querySelector('.task-checkbox');
        const deleteBtn = taskItem.querySelector('.delete-btn');

        // Обработка нажатия на чекбокс
        checkbox.addEventListener('click', () =>{
            toggleTaskCompletion(task.id);
        });

        deleteBtn.addEventListener('click', () =>{
            deleteTask(task.id);
        });

        // Обработка нажатия по крестику (кнопке)
        // Добавляем задачу в список HTML
        // appendChild() - метод доавления элемента в конец другого элемента
        taskList.appendChild(taskItem);
    });
}




//ОБРАБОТЧИКИ СОБЫТИЙ
buttonTheme.addEventListener('click', toggleTheme);

addTaskBtn.addEventListener('click', addTask);

// === ИНИЦИАЛИЗАЦИЯ ===
// Проверка сохранненой темы
if(localStorage.getItem('darkTheme') === 'enabled'){
    document.body.classList.add('dark-theme');
    buttonTheme.textContent = '☀️ Светлая тема';
}

// Загружаем задачи из localstorage при загрузке страницы
function loadTasks(){
    const savedTasks = localStorage.getItem('tasks');
    if(savedTasks){
        tasks = JSON.parse(savedTasks); // Преобразование строк обратно в массив

        renderTasks();
        updateCounters();
    }
}

// Сохраняем задачи в localStorage
function saveTasks(){
    // JSON.stringify - преобразуем массив задач в строку (важно для сохранения)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Обновляем функцию добавления задачи, чтобы она сохраняла задачу в локал. хранилище
// const originalAddTasks = addTask;
// addTask = function(){
//     originalAddTasks();
//     saveTasks();
// };

// Загружаем задачи при запуске старницы
loadTasks();

