const service = require("../services/userService");

exports.getAllUsers = (req, res) => {
  const users = service.getUsers();
  res.json(users);
};

exports.getUserById = (req, res) => {
  const user = service.getUser(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and email are required" });

  const newUser = service.addUser(name, email);
  res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
  const updated = service.updateUser(req.params.id, req.body);

  if (!updated) return res.status(404).json({ message: "User not found" });
  res.json(updated);
};

exports.deleteUser = (req, res) => {
  const success = service.deleteUser(req.params.id);
  if (!success) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted" });
};
