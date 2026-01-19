const express = require("express");
const app = express();

app.use(express.json());

// Static Array (Temporary Database)
let users = [
    { id: 1, name: "Rahul", age: 22 },
    { id: 2, name: "Amit", age: 24 },
    { id: 3, name: "Neha", age: 21 }
];

// READ - Get All Users
app.get("/users", (req, res) => {
    res.json(users);
});

// CREATE - Add User
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    users.push(newUser);
    res.json({ message: "User Added", data: newUser });
});

// UPDATE - Edit User
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    users = users.map(user =>
        user.id === id ? { ...user, ...req.body } : user
    );
    res.json({ message: "User Updated", users });
});

// DELETE - Remove User
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(user => user.id !== id);
    res.json({ message: "User Deleted", users });
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
