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
        container.style.marginLeft = '8px';

        if (value === null || value === undefined) {
            const p = document.createElement('p');
            p.textContent = `${label}: ${value}`;
            container.append(p);
            return container;
        }

        if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
            const p = document.createElement('p');
            p.textContent = label ? `${label}: ${value}` : String(value);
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
                if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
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

    const root = document.createElement('div');
    root.className = 'rendered-object';

    if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        for (const key in obj) {
            if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
            const child = renderValue(obj[key], key);
            root.append(child);
        }
    } else {
        root.append(renderValue(obj));
    }

    return root;
}

infoDiv.append(renderObject(founduser));


const btnPosts = document.createElement('button');
btnPosts.className = 'btnPosts';
btnPosts.innerText = 'posts of current user';

btnPosts.addEventListener('click', () => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${founduser.id}`)
        .then(res => res.json())
        .then(postObjects => {
            console.log(postObjects); // перевірка
            for (const postObject of postObjects) { const titlePost = document.createElement('p');
                titlePost.textContent = postObject.title;
                infoDiv.append( titlePost);
            }
        })
        .catch(err => console.error(err));
});

infoDiv.appendChild(btnPosts);
