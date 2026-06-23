let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {

    let input = document.getElementById("todoInput");

    if (input.value.trim() === "") return;

    todos.push({
        id: Date.now(),
        text: input.value,
        completed: false,
        timeLeft: 24 * 60 // 24 minutes timer
    });

    input.value = "";

    saveTodos();
    renderTodos();
}

function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();
    renderTodos();
}

function toggleTodo(id) {

    todos.forEach(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
        }
    });

    saveTodos();
    renderTodos();
}

function formatTime(seconds) {

    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    return `${mins}:${String(secs).padStart(2,"0")}`;
}

function renderTodos() {

    let list = document.getElementById("todoList");

    list.innerHTML = "";

    todos.forEach(todo => {

        list.innerHTML += `
        <li class="todo-item">

            <div class="todo-left">

                <input
                    type="checkbox"
                    ${todo.completed ? "checked" : ""}
                    onchange="toggleTodo(${todo.id})"
                >

                <div>

                    <div class="${todo.completed ? "completed" : ""}">
                        ${todo.text}
                    </div>

                    <div class="timer">
                        ⏰ ${formatTime(todo.timeLeft)}
                    </div>

                </div>

            </div>

            <button
                class="delete-btn"
                onclick="deleteTodo(${todo.id})"
            >
                Delete
            </button>

        </li>
        `;
    });
}

setInterval(() => {

    todos.forEach(todo => {

        if (todo.timeLeft > 0) {
            todo.timeLeft--;
        }

    });

    saveTodos();
    renderTodos();

}, 1000);

renderTodos();