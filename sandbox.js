const getText = document.getElementById('getText');
const getUsers = document.getElementById('getUsers');
const getPosts = document.getElementById('getPosts');
const output = document.getElementById('output');

getText.addEventListener('click', function() {
    fetch('sample.txt') // returns a promise
    .then((res) => {
        return res.text();
    })
    .then((data) => {
        output.innerHTML = data;
    })
    .catch((err) => console.log(err))
})

getUsers.addEventListener('click', function() {
    fetch('users.json')
    .then((res) => res.json())
    .then((data) => {
        let displayData = '<h2>Users</h2>';
        data.forEach((user) => {
            displayData += `<ul>
            <li>Id: ${user.id}</li>
            <li>Name: ${user.name}</li>
            <li>Email: ${user.email}</li>
            </ul>`
        })
        output.innerHTML = displayData;
    })
})

getPosts.addEventListener('click', function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res) => res.json())
    .then((data) => {
        let displayData = '<h2>Posts</h2>';
        data.forEach((post) => {
            displayData += `
            <div>
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>`
        })
        output.innerHTML = displayData;
    })
})