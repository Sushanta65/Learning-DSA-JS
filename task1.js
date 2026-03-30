

async function getUsers() {
    const url = 'https://jsonplaceholder.typicode.com/users'
    try{
        const res = await fetch(url)
        const data = await res.json()
        return data
    }
    catch{
        console.log('Error:', error.message)
    }
}

const data = await getUsers()

const users = structuredClone(data)

users.forEach(user => {
 user.isProcessed = true;
 
});

users[0].name = "Name will be added later.";

console.log(data)
console.log(users)