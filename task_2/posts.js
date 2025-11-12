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
const btnComments = document.createElement('button');
btnComments.classList.add('btn-comment');
btnComments.innerText = 'Comments for current post';
divDetails.appendChild(btnComments);

btnComments.addEventListener('click', () =>{
    let commentsDiv = document.querySelector('.wrapper-comments');
if(!commentsDiv)
{ commentsDiv = document.createElement('div');
commentsDiv.classList.add('wrapper-comments');
divDetails.appendChild(commentsDiv);
} else {
    commentsDiv.innerText = '';
}
fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
.then(res=>res.json())
.then(comments=> {comments.forEach(comment=> {
    const divComment = document.createElement('div');
    divComment.classList.add('comment'); // клас для стилізації
    divComment.appendChild(renderObject(comment));

    commentsDiv.appendChild(divComment);


})

})
})
