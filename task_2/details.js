// На странице user-details.html:
// 4 Вивести всю, без виключення, інформацію про об'єкт user на який клікнули
// 5 Додати кнопку "post of current user", при кліку на яку, з'являються title всіх постів поточного юзера
// (для получения постов используйте эндпоинт c
// 6 Каждому посту додати кнопку/посилання, при кліку на яку відбувається перехід на сторінку post-details.html, котра має детальну інфу про поточний пост.
//
// user-details.html - блок з інфою про user зверху сторінки. Кнопка нижчє, на 90% ширини сторінки, по центру.
// блоки з короткою іфною про post - в ряд по 5 .
const infoDiv= document.getElementById('page-wrapper')
const url=new URL(location.href);
const id=url.searchParams.get('id');
const userId = +id
const users = JSON.parse(localStorage.getItem('users'))
const foundUser = users.find(user=>{
    return user.id===userId;
})
infoDiv.append(renderObject(foundUser));

const btnPosts = document.createElement('button');
btnPosts.className = 'btnPosts';
btnPosts.innerText = 'posts of current user';
infoDiv.append(btnPosts);
    btnPosts.addEventListener('click', async () => {
        // знайти або створити контейнер одразу ПІСЛЯ кнопки
        let divPosts = document.querySelector('#posts-container');
        if (!divPosts) {
            divPosts = document.createElement('div');
            divPosts.id = 'posts-container';
            divPosts.className = 'posts';
            infoDiv.appendChild(divPosts);
        } else {
            // очистити попередній вміст, щоб не дублювати
            divPosts.innerText = '';
        }
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${foundUser.id}`)
            .then(response => response.json())
            .then(postObjects => {
                // рендеримо заголовки
                for (const postObject of postObjects) {
                    const divtitlePost = document.createElement('div');
                    divtitlePost.classList.add('titlePost');
                    const pTitle = document.createElement('p');
                    pTitle.innerText = postObject.title;
                    const detailPost = document.createElement('button');
                    detailPost.classList.add('btn-detail');
                    detailPost.innerText = 'detailPost';
                    detailPost.innerText = 'detailPost';
                    detailPost.addEventListener('click', () => {
                        localStorage.setItem('currentPost', JSON.stringify(postObject));
                        location.href = 'post-details.html';
                    });
                    divtitlePost.append(pTitle, detailPost);
                    divPosts.appendChild(divtitlePost);
                }


            })
    })
