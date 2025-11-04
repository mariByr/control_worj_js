const infoDiv= document.getElementById('user-info')
const params = new URLSearchParams(window.location.search);
const userId = params.get('id'); // читаємо id з ?id
fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res => res.json())
    .then(user => {console.log(user)
             const firstData=document.createElement('div')
          firstData.classList.add('basic-date');
          const pId=document.createElement('p')
          pId.innerText=`ID:${user.id}`;
          const pName=document.createElement('p')
          pName.innerText=`Name:${user.name}`;
          const pUsername=document.createElement('p')
          pUsername.innerText=`User name: ${user.username}`;
          const pEmail =document.createElement('p')
          pEmail.innerText=`Email: ${user.email}`;
          firstData.append(pId,pName, pUsername, pEmail);
          const addressDiv = document.createElement('div');
          addressDiv.innerText = 'Address:';
          for (const key in user.address) {
                const p = document.createElement('p');
                p.innerText = `${key}: ${user.address[key]}`;
                addressDiv.append(p);
          }
          infoDiv.append(firstData, addressDiv);


    })
//const infoDiv= document.getElementById('user-info')
// const params = new URLSearchParams(window.location.search);
// const userId = params.get('id'); // читаємо id з ?id
// fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
//     .then(res => res.json())



//// Універсальний рендерер значення (примітив / масив / об'єкт)
// function renderValue(value, label = '') {
//   // Обгортка для поточного вузла
//   const container = document.createElement('div');
//   container.style.marginLeft = '8px';
//
//   // null окремо, бо typeof null === 'object'
//   if (value === null || value === undefined) {
//     const p = document.createElement('p');
//     p.textContent = `${label}: ${value}`;
//     container.append(p);
//     return container;
//   }
//
//   // Примітиви
//   if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
//     const p = document.createElement('p');
//     p.textContent = label ? `${label}: ${value}` : String(value);
//     container.append(p);
//     return container;
//   }
//
//   // Масиви
//   if (Array.isArray(value)) {
//     const wrapper = document.createElement('div');
//     if (label) {
//       const h = document.createElement('h4');
//       h.textContent = label;
//       h.style.margin = '8px 0 4px';
//       wrapper.append(h);
//     }
//     const list = document.createElement('ol');
//     value.forEach((item, idx) => {
//       const li = document.createElement('li');
//       li.append(renderValue(item)); // елемент масиву може бути чим завгодно
//       list.append(li);
//     });
//     wrapper.append(list);
//     container.append(wrapper);
//     return container;
//   }
//
//   // Об'єкти
//   if (typeof value === 'object') {
//     const block = document.createElement('div');
//     if (label) {
//       const h = document.createElement('h4');
//       h.textContent = label;
//       h.style.margin = '8px 0 4px';
//       block.append(h);
//     }
//
//     for (const key in value) {
//       if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
//       const child = renderValue(value[key], key);
//       block.append(child);
//     }
//     container.append(block);
//     return container;
//   }
//
//   // На випадок функцій/символів тощо — показуємо як текст
//   const p = document.createElement('p');
//   p.textContent = `${label}: ${String(value)}`;
//   container.append(p);
//   return container;
// }
//
// // Головна функція: приймає об'єкт і повертає готовий <div>
// function renderObject(obj) {
//   const root = document.createElement('div');
//   root.className = 'rendered-object';
//
//   if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
//     for (const key in obj) {
//       if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
//       const child = renderValue(obj[key], key);
//       root.append(child);
//     }
//   } else {
//     // якщо передали не-об'єкт, теж відрендеримо
//     root.append(renderValue(obj));
//   }
//   return root;
// }
//
// // Приклад використання:
// const userInfoEl = document.querySelector('#user-info'); // <div id="user-info"></div>
// userInfoEl.append(renderObject(user)); // де user — твій об'єкт даних
