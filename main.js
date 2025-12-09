let inp = document.querySelector('.inp');
let but = document.querySelector('.add-btn');
let addSection = document.querySelector('.add-section');
let createUl = document.createElement('ul'); 
let tasks = [];
addSection.appendChild(createUl);
// Load saved tasks
if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.forEach(task => {
        let li = document.createElement('li');
        li.className = "list-item";
        li.style.cssText = "color: #fff; background-color: #d72525ff; padding: 12px; margin: 8px 0; border-radius: 5px; border-left: 4px solid #007bff;";
        li.innerText = task;
        let delBtn = document.createElement('button');
        delBtn.className = "del";
        delBtn.textContent = "Delete";
        delBtn.style.cssText = "background-color: #007bff; color: #fff; padding: 6px 12px; border: none; border-radius: 3px; cursor: pointer; margin-left: 10px;";
        li.appendChild(delBtn);
        delBtn.addEventListener("click", function () {
            li.remove();
            tasks = tasks.filter(t => t !== task);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        });
        createUl.appendChild(li);
    });
}
but.addEventListener("click", function (e) {
    e.preventDefault();
    let value = inp.value.trim();
    if (value === "") return;
    let li = document.createElement('li');
    li.className = "list-item";
    li.style.cssText = "color: #fff; background-color: #d72525ff; padding: 12px; margin: 8px 0; border-radius: 5px; border-left: 4px solid #007bff;";
    li.innerText = value;
    let delBtn = document.createElement('button');
    delBtn.className = "del";
    delBtn.textContent = "Delete";
    delBtn.style.cssText = "background-color: #007bff; color: #fff; padding: 6px 12px; border: none; border-radius: 3px; cursor: pointer; margin-left: 10px;";
    li.appendChild(delBtn);
    createUl.appendChild(li);
    tasks.push(value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    delBtn.addEventListener("click", function () {
        li.remove();
        tasks = tasks.filter(t => t !== value);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    });
    inp.value = "";
});
