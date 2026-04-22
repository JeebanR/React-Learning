
const users =  [
    {
      "id": 1,
      "name": "Jeeban Rout",
      "email": "jeeban@example.com",
      "age": 25,
      "role": "admin",
      "isActive": true
    },
    {
      "id": 2,
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "age": 28,
      "role": "user",
      "isActive": true
    },
    {
      "id": 3,
      "name": "Priya Singh",
      "email": "priya@example.com",
      "age": 24,
      "role": "user",
      "isActive": false
    },
    {
      "id": 4,
      "name": "Amit Kumar",
      "email": "amit@example.com",
      "age": 30,
      "role": "manager",
      "isActive": true
    },
    {
      "id": 5,
      "name": "Sneha Patil",
      "email": "sneha@example.com",
      "age": 27,
      "role": "user",
      "isActive": true
    }
  ]
export async function getUsers(req, res){
    res.send(users);
}