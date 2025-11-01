/// Local array to store todo items
let todos = [];

function validateForm(todo, date) {
  if (todo.trim() === "" || date === "") {
    return false;
  }
  return true;
}

/// Function to add a new todo item
function addTodo() {
  const todoInput = document.getElementById("todo-input");
  const todoDate = document.getElementById("todo-date");

  if (!validateForm(todoInput.value, todoDate.value)) {
    alert("Form validation failed. Please check your inputs.");
  } else {
    todos.push({ task: todoInput.value, dueDate: todoDate.value });

    // Reset input form
    todoInput.value = "";
    todoDate.value = "";

    renderTodos();
  }
}

/// Placeholder function for future feature
function deleteAllTodos() {
  if (todos.length === 0) {
    alert("Tidak ada todo untuk dihapus.");
    return;
  }

  const confirmDelete = confirm("Yakin ingin menghapus semua todo?");
  if (confirmDelete) {
    todos = [];
    renderTodos();
  }
}

/// Placeholder functions for future features
function filterTodo() {}

/// Function to render todo items to the DOM
function renderTodos() {
  const todoList = document.getElementById("todo-list");

  // Kosongkan dulu isinya
  todoList.innerHTML = "";

  // Jika tidak ada todo
  if (todos.length === 0) {
    todoList.innerHTML = `<li class="text-gray-500 py-2">No task found</li>`;
    return;
  }

  // Render setiap todo
  todos.forEach((todo, index) => {
    todoList.innerHTML += `
      <li class="flex justify-between items-center bg-slate-800 text-gray-200 p-2 my-2 rounded">
        <span>${todo.task} - ${todo.dueDate}</span>
      </li>
    `;
  });
}
