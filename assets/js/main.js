const API_URL = "http://localhost:3000/"
const btnAddUser = document.querySelector("#add-user")
const btnAddRecipe = document.querySelector("#send-recipe")
const menuAuthor = document.querySelector("#author")

const radios = document.querySelectorAll('input[name="difficulty"]');
const select = document.getElementById('author');
let tempRadio = "";
let tempSelect = "";


radios.forEach(radio => {
    radio.addEventListener('change', () => {
        tempRadio = radio.value;
    });
});

select.addEventListener('change', () => {
    tempSelect = select.value;
});

btnAddUser.addEventListener("click", (e) => {
    e.preventDefault()
    addUser()
})

btnAddRecipe.addEventListener("click", (e) => {
    e.preventDefault()
    addRecipe()
    console.log([document.querySelector("#ingredients").value]);
    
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

async function getRecipes() {
    const response = await fetch(API_URL + "recipes")
    const data = await response.json()
    return data
}


async function addRecipe() {
    const objRecipe = {
        title: document.querySelector("#title").value,
        ingredients: [document.querySelector("#ingredients").value],
        instructions: [document.querySelector("#instruction").value],
        preparationTime: document.querySelector("#preparation-time").value,
        cookingTime: document.querySelector("#cooking-time").value,
        difficulty: tempRadio,
        category: document.querySelector("#category").value,
        image: document.querySelector("#image").value,
        author: tempSelect,

    }

    const response = await fetch(API_URL + "recipes", {
        method: "POST",
        body: JSON.stringify(objRecipe),
        headers: {
            "Content-Type": "application/json"
        }
    })
}

async function browseRecipes() {
    const recipes = await getRecipes()
        recipes.recipes.forEach(recipe => {
            displayRecipe(recipe)
        })
}



browseUsers()





