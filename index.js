const express = require('express');
require('dotenv').config();
const app = express();
const jwt = require('jsonwebtoken');


const authorizeUsers = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};


const users = [
    { "id": 1, "name": "Rahul", "role": "admin" },
    { "id": 2, "name": "Neha", "role": "admin" },
    { "id": 3, "name": "Shashank", "role": "user" },
    { "id": 4, "name": "Shekhar", "role": "customer" },
    { "id": 5, "name": "Neha", "role": "customer" },
    { "id": 6, "name": "Neha", "role": "customer" },
];

app.get('/users', authorizeUsers, (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const role = req.query.role;

  let filteredUsers = users;

  if (role) {
    filteredUsers = users.filter(user => user.role === role);
  }

  const total = filteredUsers.length;
  const startIndex = (page - 1) * limit;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + limit);

  res.status(200).json({
    total,
    page,
    data: paginatedUsers
  });
});


app.listen(process.env.PORT, () => {
    console.log(`Server started on PORT: ${process.env.PORT}`);
})

