async function loadUsers() {
  const res = await fetch("/api/users");
  const users = await res.json();

  const list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach((u) => {
    const li = document.createElement("li");
    li.textContent = `${u.name} — ${u.email}`;
    list.appendChild(li);
  });
}

async function createUser(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  loadUsers();
}

document
  .getElementById("createUserForm")
  .addEventListener("submit", createUser);

loadUsers();
