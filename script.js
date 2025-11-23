let users = [];

const userList = document.getElementById('userList');

fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(data => {
    users = data;
    renderUsers(users);
});

function renderUsers(list){
    userList.innerHTML = list.map(user => `

    <li> 
        <strong>${user.name}</strong><br>
        <small>${user.email}</small>
    </li>
    `).join(``);
}

document.getElementById("filterBtn").addEventListener("click", () => {
    const keyword = document.getElementById("filterInput").value.toLowerCase();

    const filtered = users.filter(u => u.name.toLowerCase() .includes (keyword))
    renderUsers (filtered);
});

// Sort functions (A-Z)

document.getElementById("sortAsc").addEventListener("click", () => {

    const sorted = [...users].sort((a,b) => a.name.localeCompare(b.name));

    renderusers(sorted);
})


// Sort functionality (Z-A)
// When clicked should display data in descending order
document.getElementById("sortDesc").addEventListener("click", () => {
    const sorted = [...users].sort((a,b) => b.name.localeCompare(a.name));

    renderusers(sorted);
    })