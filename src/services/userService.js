const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "../data/users.json");

function loadUsers() {
  try {
    const data = fs.readFileSync(dataPath);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  fs.writeFileSync(dataPath, JSON.stringify(users, null, 2));
}

exports.getUsers = () => loadUsers();

exports.getUser = (id) => {
  const users = loadUsers();
  return users.find((u) => u.id === parseInt(id));
};

exports.addUser = (name, email) => {
  const users = loadUsers();
  const newUser = {
    id: users.length + 1,
    name,
    email,
  };
  users.push(newUser);
  saveUsers(users);
  return newUser;
};

exports.updateUser = (id, data) => {
  const users = loadUsers();
  const index = users.findIndex((u) => u.id === parseInt(id));
  if (index === -1) return null;

  users[index] = { ...users[index], ...data };
  saveUsers(users);

  return users[index];
};

exports.deleteUser = (id) => {
  const users = loadUsers();
  const filtered = users.filter((u) => u.id !== parseInt(id));
  if (filtered.length === users.length) return false;

  saveUsers(filtered);
  return true;
};
