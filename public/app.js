async function loadUsers() {
  const res = await fetch("/api/users");
  const users = await res.json();

  const list = document.getElementById("userList");
  list.innerHTML = "";

  if (users.length === 0) {
    const emptyMsg = document.createElement("div");
    emptyMsg.className = "empty-message";
    emptyMsg.textContent = "No users yet. Create one above!";
    list.appendChild(emptyMsg);
    return;
  }

  users.forEach((u) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="user-info">
        <span class="user-name">${escapeHtml(u.name)}</span>
        <span class="user-email">${escapeHtml(u.email)}</span>
      </div>
    `;
    list.appendChild(li);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

async function createUser(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("Please fill in all fields");
    return;
  }

  try {
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    document.getElementById("createUserForm").reset();
    await loadUsers();
  } catch (error) {
    console.error("Error creating user:", error);
    alert("Failed to create user");
  }
}

document
  .getElementById("createUserForm")
  .addEventListener("submit", createUser);

loadUsers();
