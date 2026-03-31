

// async function getUsers() {
//     const url = 'https://jsonplaceholder.typicode.com/users'
//     try{
//         const res = await fetch(url)
//         const data = await res.json()
//         return data
//     }
//     catch{
//         console.log('Error:', error.message)
//     }
// }

// const data = await getUsers()

// const users = structuredClone(data)

// users.forEach(user => {
//  user.isProcessed = true;
 
// });

// users[0].name = "Name will be added later.";

// console.log(data)
// console.log(users)


const products = [
  { name: 'Laptop', price: 50000, stock: 5 },
  { name: 'Mouse', price: 500, stock: 0 },
  { name: 'Keyboard', price: 2000, stock: 10 },
  { name: 'Monitor', price: 15000, stock: 3 }
];

const isStockZero = products.some(product => product.stock  === 0)

const isAbove500 = products.every(product => product.price > 500 )

console.log(isAbove500)