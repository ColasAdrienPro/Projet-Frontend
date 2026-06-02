const API_URL = "http://localhost:3000/"
const btnAddUser = document.querySelector("#add-user")
const menuAuthor = document.querySelector("#author")

btnAddUser.addEventListener("click", (e)=>{
    e.preventDefault()
    addUser()
})

async function getUsers() {
    const response = await fetch(API_URL + "users")
    const data = await response.json()
    return data
}

async function addUser() {
    const objUser = {
        name: document.querySelector("#name").value,
        firstname: document.querySelector("#firstname").value,
        age: document.querySelector("#age").value,
        email: document.querySelector("#email").value,
    }

    const response = await fetch(API_URL + "users", {
        method: "POST",
        body: JSON.stringify(objUser),
        headers: {
            "Content-Type": "application/json"
        }

    })
}

async function browseUsers() {
    const users = await getUsers()
    users.users.forEach(user => {
        displayUser(user)
    });
}

function displayUser(user) {
    const opt = document.createElement("option")
    menuAuthor.appendChild(opt)
    opt.innerHTML = user.name + " " + user.firstname
    opt.value = user._id
}



browseUsers()





