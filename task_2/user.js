const infoDiv= document.getElementById('user-info')
const infoUl = document.createElement('ul');
const user= JSON.parse(localStorage.getItem('selectedUser'));
infoDiv.innerText= `"id": $ {user.id}
    "name": $ {user.name}
    "username": $ {user.username}
    "email": $ {user.email}
      `;
