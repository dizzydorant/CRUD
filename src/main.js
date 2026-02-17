import './style.css'
import { getAllTodos, moveNext, movePrev, moveLast, onDeleteTodo, addTodoFn, moveFirst } from './util.js';


window.addEventListener("DOMContentLoaded", () => getAllTodos(1));

document.getElementById('addTodo').addEventListener('click', addTodoFn);
document.getElementById('todos').addEventListener("click", onDeleteTodo);


document.getElementById('nextPage').addEventListener('click', moveNext);
document.getElementById('prevPage').addEventListener('click', movePrev);
document.getElementById('lastPage').addEventListener('click', moveLast);
document.getElementById('firstPage').addEventListener('click', moveFirst);