let todos = document.getElementById("bottom");
let inp = document.getElementById("inp");
let btn = document.getElementById("btn");

const API_URL = "http://localhost:3000/todos";
let oxirgiID = 1;

function getTodos() {
    axios.get(API_URL).then(function(res) {
        let data = res.data;
        todos.innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            let todo = data[i];

            if (Number(todo.id) > oxirgiID) {
                oxirgiID = Number(todo.id);
            }
            todos.innerHTML += `
                <div class="item">
                    <div class="left">
                        <input 
                            type="checkbox"
                            ${todo.done ? "checked" : ""}
                            onchange="toggleTodo(${todo.id}, this.checked)"
                        />
                        <h2>${todo.title}</h2>
                    </div>
                    <div class="right">
                        <button onclick="editTodo(${todo.id})">edit</button>
                        <button onclick="deleteTodo(${todo.id})">delete</button>
                    </div>
                </div>
            `;
        }
    });
}

function toggleTodo(id, checked) {
    axios.get(API_URL + "/" + id).then(function(res) {
        let todo = res.data;

        axios.put(API_URL + "/" + id, {
            id: id,
            title: todo.title,
            done: checked
        }).then(function() {
            getTodos();
        });
    });
}

btn.addEventListener("click", function() {
    let text = inp.value.trim();
    if (text == "") return;

    axios.post(API_URL, {
        id: oxirgiID + 1,
        title: text,
        done: false
    }).then(function() {
        oxirgiID = oxirgiID + 1;
        inp.value = "";
        getTodos();
    });
});

function editTodo(id) {
    let newText = prompt("Yangi todo kiriting:");

    if (!newText || newText.trim() == "") return;

    axios.get(API_URL + "/" + id).then(function(res) {
        let todo = res.data;

        axios.put(API_URL + "/" + id, {
            id: id,
            title: newText,
            done: todo.done
        }).then(function() {
            getTodos();
        });
    });
}

function deleteTodo(id) {
    axios.delete(API_URL + "/" + id).then(function() {
        getTodos();
    });
}

getTodos();