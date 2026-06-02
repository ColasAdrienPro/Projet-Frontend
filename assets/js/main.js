async function deleteUser(id) {
    const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE"
    })

    const data = await response.json()
    console.log(data)
}

async function deleteRecipe(id) {
const response = await fetch(`http://localhost:3000/recipes/${id}`, {
        method: "DELETE"
    })

    const data = await response.json()
    console.log(data)
}
