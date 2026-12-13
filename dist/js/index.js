const inputUser = document.querySelector("#input-user");
const btnSubmit = document.querySelector("#submit");
const listItems = document.querySelector(".list-section");
function loadTasks() {
    try {
        const savedData = localStorage.getItem("Todo_List");
        if (!savedData)
            return [];
        const parsed = JSON.parse(savedData);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch (error) {
        return [];
    }
}
const taskList = loadTasks();
btnSubmit?.addEventListener("click", () => {
    let inputValue = inputUser?.value.trim();
    if (!inputValue) {
        alert("Please the valid value!");
        return;
    }
    addListFn(inputValue);
});
function addListFn(inputValue) {
    const tasks = {
        id: Math.floor(Math.random() * 10000) + 1,
        userInput: inputValue.toUpperCase(),
        isCheck: false,
    };
    taskList.push(tasks);
    localStorage.setItem("Todo_List", JSON.stringify(taskList));
    renderTasks();
    listCount();
    if (inputUser)
        inputUser.value = "";
}
function renderTasks() {
    if (!listItems)
        return;
    listItems.innerHTML = "";
    taskList.forEach((task, index) => {
        const item = document.createElement("div");
        item.className = "list-items";
        item.innerHTML = `
        <input type="checkbox" ${task.isCheck ? "checked" : ""} class='check-btn'>
        <p class="list-name" style='text-decoration: ${task.isCheck ? "line-through" : "none"}'>${task.userInput}</p>
        <button class="delete-btn">DELETE</button>
    `;
        const checkBox = item.querySelector(".check-btn");
        checkBox?.addEventListener("change", () => {
            toggleChange(task.id, checkBox.checked);
        });
        const deleteBtn = item.querySelector(".delete-btn");
        deleteBtn?.addEventListener("click", () => {
            taskList.splice(index, 1);
            localStorage.setItem("Todo_List", JSON.stringify(taskList));
            renderTasks();
            listCount();
        });
        listItems.appendChild(item);
    });
}
function toggleChange(id, checked) {
    const taskToggle = taskList.find((task) => task.id === id);
    if (taskToggle)
        taskToggle.isCheck = checked;
    localStorage.setItem("Todo_List", JSON.stringify(taskList));
    renderTasks();
}
function listCount() {
    const displayItems = document.querySelector("#display-list");
    if (displayItems)
        displayItems.innerText = `${taskList.length === 0 ? "LIST" : "LISTS"}: ${taskList.length}`;
}
renderTasks();
listCount();
export {};
//# sourceMappingURL=index.js.map