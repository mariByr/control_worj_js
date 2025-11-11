//7 Вивести всю, без виключення, інформацію про об'єкт post на який клікнули .
// 8 Нижчє інформаці про пост, вивести всі коментарі поточного поста (ендпоінт  - https://jsonplaceholder.typicode.com/posts/POST_ID/comments)
//
const objectPost = JSON.parse(localStorage.getItem('currentPost'));
const postId = + objectPost.id;
console.log(postId);
const divDetails = document.getElementById('page-wrapper');
const h2 = document.createElement('h2');
h2.innerText = `Information about the selected post`;
divDetails.appendChild(h2);
if (objectPost && typeof objectPost === 'object') {
    for (const key in objectPost) {
        const postDiv = document.createElement('div');
        postDiv.classList.add('post');
        const p = document.createElement('p');

        p.innerText = `${key}: ${objectPost[key]}`; // ключ + значення
        postDiv.append( p);
        divDetails.appendChild(postDiv);
    }
}
const commentsDiv= document.createElement('div');
commentsDiv.classList.add('wrapper-coments');
divDetails.appendChild(commentsDiv);
fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
.then(res=>res.json())
.then(comments=> {comments.forEach(comment=>{
    commentsDiv.appendChild(renderObject(comment)); // <- один коментар = один елемент
})

})
