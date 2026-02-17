let currentPage = 1;
const ITEMS_PER_PAGE = 10;

const clearTodos = () => {
  const todoList = document.getElementById("todos");
  if (todoList) todoList.innerHTML = "";
};

export const todoToHtml = ({ id, completed, title }) => {
  const todoList = document.getElementById("todos");
  if (!todoList) return;

  todoList.insertAdjacentHTML(
    "beforeend",
    `<div class="form-check d-flex justify-content-between align-items-center mb-2" id="todo${id}">
      <label class="form-check-label">
        <input type="checkbox" class="form-check-input" ${completed ? "checked" : ""} />
        <span class="ms-2">${title}</span>
      </label>
      <button type="button" class="btn-close" data-id="${id}" aria-label="Close"></button>
    </div>`,
  );
};

export const addTodoFn = async () => {
  const input = document.getElementById("todoText");
  const title = input.value.trim();

  if (title) {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false }),
    });

    const todo = await res.json();

    if (currentPage === 1) todoToHtml(todo);
    input.value = "";
  }
};

export const deleteTodo = async (id) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: "DELETE",
  });

  if (res.ok) {
    document.getElementById(`todo${id}`)?.remove();
  } else {
    alert("Ошибка при удалении");
  }
};

export const onDeleteTodo = async (event) => {
  const btn = event.target.closest(".btn-close");
  if (btn) {
    const id = btn.getAttribute("data-id");
    await deleteTodo(id);
  }
};

export const moveNext = () => getAllTodos(currentPage + 1);
export const movePrev = () => {
  if (currentPage > 1) getAllTodos(currentPage - 1);
};

const TOTAL_PAGES = 20;

export const moveLast = () => getAllTodos(TOTAL_PAGES);

export const moveFirst = () => getAllTodos(1);

export const getAllTodos = async (page = 1) => {
  currentPage = page;
  clearTodos();

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos/?_page=${currentPage}&_limit=${ITEMS_PER_PAGE}`
  );
  const todos = await res.json();

  todos.reverse().forEach((todo) => todoToHtml(todo));

  const pageLabel = document.getElementById("currentPage");
  if (pageLabel) pageLabel.textContent = currentPage;


  const firstBtn = document.getElementById("firstPage");
  const prevBtn = document.getElementById("prevPage");
  const nextBtn = document.getElementById("nextPage");
  const lastBtn = document.getElementById("lastPage");

  if (firstBtn) firstBtn.disabled = (currentPage === 1);
  if (prevBtn) prevBtn.disabled = (currentPage === 1);

  if (nextBtn) nextBtn.disabled = (currentPage === TOTAL_PAGES);
  if (lastBtn) lastBtn.disabled = (currentPage === TOTAL_PAGES);
};
