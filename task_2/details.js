const infoDiv= document.getElementById('user-info')
// const params = new URLSearchParams(window.location.search);
// const userId = params.get('id'); // читаємо id з ?id
// fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//     .then(res => res.json())
//     .then(user => {console.log(user)
//              const firstData=document.createElement('div')
//           firstData.classList.add('basic-date');
//           const pId=document.createElement('p')
//           pId.innerText=`ID:${user.id}`;
//           const pName=document.createElement('p')
//           pName.innerText=`Name:${user.name}`;
//           const pUsername=document.createElement('p')
//           pUsername.innerText=`User name: ${user.username}`;
//           const pEmail =document.createElement('p')
//           pEmail.innerText=`Email: ${user.email}`;
//           firstData.append(pId,pName, pUsername, pEmail);
//           const addressDiv = document.createElement('div');
//           addressDiv.innerText = 'Address:';
//           for (const key in user.address) {
//                 const p = document.createElement('p');
//                 p.innerText = `${key}: ${user.address[key]}`;
//                 addressDiv.append(p);
//           }
//           infoDiv.append(firstData, addressDiv);
//
//
//     })
// //const infoDiv= document.getElementById('user-info')
// const params = new URLSearchParams(window.location.search);
// const userId = params.get('id'); // читаємо id з ?id
// fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//     .then(res => res.json())
const url=new URL(location.href);
const id=url.searchParams.get('id');
const users = JSON.parse(localStorage.getItem('users'))
const founduser = users.find(user=>{
    return user.id==id;
})
function renderObject(obj) {
    function renderValue(value, label = '') {
        const container = document.createElement('div');
        container.classList.add('for-block');
        // container.style.marginLeft = '8px';
        if (value === null || value === undefined) {
            const p = document.createElement('p');
            p.classList.add('user-p');
            p.innerText = `${label}: ${value}`;
            container.append(p);
            return container;
        }
        if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
            const p = document.createElement('p');
            p.innerText= label ? `${label}: ${value}` : String(value);
            p.classList.add('user-p');
            container.append(p);
            return container;
        }
        if (Array.isArray(value)) {
            const wrapper = document.createElement('div');
            if (label) {
                const h = document.createElement('h4');
                h.textContent = label;
                h.style.margin = '8px 0 4px';
                wrapper.append(h);
            }
            const list = document.createElement('ol');
            value.forEach(item => {
                const li = document.createElement('li');
                li.append(renderValue(item));
                list.append(li);
            });
            wrapper.append(list);
            container.append(wrapper);
            return container;
        }
        if (typeof value === 'object') {
            const block = document.createElement('div');
            if (label) {
                const h = document.createElement('h4');
                h.textContent = label;
                h.style.margin = '8px 0 4px';
                block.append(h);
            }
            for (const key in value) {
                // if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
                const child = renderValue(value[key], key);
                block.append(child);
            }
            container.append(block);
            return container;
        }
        const p = document.createElement('p');
        p.textContent = `${label}: ${String(value)}`;
        container.append(p);
        return container;
    }
    const createdObject = document.createElement('div');
    createdObject.className = 'rendered-object';
    if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        for (const key in obj) {
            if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
            const child = renderValue(obj[key], key);
            createdObject.append(child);
        }
    } else {
        createdObject.append(renderValue(obj));
    }
    return createdObject;
}
infoDiv.append(renderObject(founduser));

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
            divPosts.innerHTML = '';
        }
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${founduser.id}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const postObjects = await res.json();

            // рендеримо заголовки
            for (const postObject of postObjects) {
                const divtitlePost = document.createElement('div');
                // або div
                const pTitle = document.createElement('p');
                // titlePost.className = 'post-title';
                pTitle.innerText = postObject.title;
                const detailPost = document.createElement('button');
                detailPost.innerText = 'detailPost';
                detailPost.addEventListener('click', () => {
                    localStorage.setItem('currentPost', JSON.stringify(postObject));
                    location.href = 'post-details.html';
                });
                divtitlePost.append(pTitle,detailPost);
                divPosts.appendChild(divtitlePost);
            }
        } catch (err) {
            console.error('Failed to load posts:', err);
        }

    });
