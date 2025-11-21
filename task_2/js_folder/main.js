//В index.html
// 1 отримати масив об'єктів з endpoint`а https://jsonplaceholder.typicode.com/users
// 2 Вивести id,name всіх user в index.html. Окремий блок для кожного user.
// 3 Додати кожному блоку кнопку/посилання , при кліку на яку відбувається перехід  на сторінку user-details.html, котра має детальну інфорацію про об'єкт на який клікнули

/// Стилизація проєкта -
// index.html - всі блоки з user - по 2 в рядок. кнопки/аосилвння розташувати під інформацією про user.

const divKontainer = document.querySelector('.users-container');
fetch('https://jsonplaceholder.typicode.com/users')
    .then(value => value.json())
    .then(usersObject => {
        for (const user of usersObject) {
            const divUser = document.createElement('div');
            divUser.classList.add('user-block');
            const idDate = document.createElement('p');
            idDate.classList.add('user-id');
            idDate.innerText = `ID: ${user.id}`
            const nameDate = document.createElement('p');
            nameDate.classList.add('user-name');
            nameDate.innerText = `Name: ${user.name}`
            divUser.append(idDate, nameDate);
            const btnDetail = document.createElement('btn');
            btnDetail.classList.add('btnDetail');
            btnDetail.innerText = `detail`
            divUser.append(idDate, nameDate, btnDetail);
            divKontainer.appendChild(divUser)
            localStorage.setItem('users', JSON.stringify(usersObject));

            btnDetail.addEventListener('click', () => {
                window.location.href = `./pages/user-details.html?id=${user.id}`;
            });
        }
    })
//<a href="./pages/posts.html">Posts</a>
//btnDetail.addEventListener('click', () => {
//   window.location.href = `./pages/user-details.html?id=${user.id}`;
// });
