let taskData = {}
let todo = document.querySelector("#todo");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");
const columns = [todo, progress, done]
let draggedTask = null;


function addTask(title, desc, column) {
    const div = document.createElement("div");
    div.classList.add("content");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${title}</h2>
        <p> ${desc}</p>
        <button>Delete</button>
    `
    column.appendChild(div)

    div.addEventListener("drag", function () {
        draggedTask = div
    })

    const deleteBtn = div.querySelector("button");
    deleteBtn.addEventListener("click", function () {
        div.remove();
        updateTaskCount()
    })
    return div
}

function updateTaskCount() {
    columns.forEach((col) => {
        const tasks = col.querySelectorAll(".content");
        const count = col.querySelector(".right");

        taskData[col.id] = Array.from(tasks).map(t => {
            return {
                titleText: t.querySelector("h2").innerText,
                descText: t.querySelector("p").innerText
            }
        })
        localStorage.setItem("tasks", JSON.stringify(taskData))
        count.innerText = tasks.length

    })
}

if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"))
    for (const col in data) {
        const column = document.querySelector(`#${col}`);
        data[col].forEach(task => {
            addTask(task.titleText, task.descText, column)
        })

        const task = column.querySelectorAll(".content")
        const count = column.querySelector(".right");
        count.innerText = task.length
    }
}



const tasks = document.querySelectorAll(".content");

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        draggedTask = task;
    })
})

function addDragEventOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over")
    })
    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over")
    })
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    column.addEventListener("drop", (e) => {

        e.preventDefault();
        column.appendChild(draggedTask);
        column.classList.remove("hover-over")

        updateTaskCount()

    })
}

addDragEventOnColumn(todo);
addDragEventOnColumn(progress);
addDragEventOnColumn(done);

const toogleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal")
const modalBg = document.querySelector(".modal .bg")
const addNewTaskButton = document.querySelector("#add-new-task");

toogleModalButton.addEventListener("click", function () {
    modal.classList.toggle("active")
})

modalBg.addEventListener("click", function () {
    modal.classList.remove("active")
})

addNewTaskButton.addEventListener("click", function () {
    let title = document.querySelector("#title-input").value;
    let desc = document.querySelector("#title-desc").value;
    

    addTask(title, desc, todo)

    updateTaskCount()
    document.querySelector("#title-input").value=""
    document.querySelector("#title-desc").value="";


    modal.classList.remove("active")
})