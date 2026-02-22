let arr = [
    "Complete a responsive web design project using HTML and CSS.",
    "Practice JavaScript DOM manipulation concepts.",
    "Deploy my To-Do List App and share it on LinkedIn."
];


function display() {
    let tab = "";
    for (let ind in arr) {
        tab += `
        <tr>
            <td>${arr[ind]}</td>
            <td>
                <button onclick="deleteTask(${ind})">Delete</button>
                <button onclick="updateTask(${ind})">Update</button>
            </td>
        </tr>
        `;
    }

    let content = `
        <table border="2" class="table">
            ${tab}
        </table>
        <br>
        <div style="text-align:center;">
            <button onclick="addTask()">Add Task</button>
        </div>
    `;

    document.getElementById("ref").innerHTML = content;
}
display();
function deleteTask(index){
    let confirmDelete = confirm("Do you want to delete this task?");

    if(!confirmDelete){
        return;
    }

    arr.splice(index, 1);
    display();
}
function updateTask(index){
    let updatedTask = prompt("Enter the updated task", arr[index]);

    if(updatedTask === null || updatedTask.trim() === ""){
        return;
    }

    arr[index] = updatedTask;
    display();
}
function addTask(){
    let task = prompt("Enter the task to add");

    if(task === null || task.trim() === ""){
        return; // If user cancels or enters empty
    }

    arr.push(task);
    display();
}