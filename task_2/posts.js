const objectPost = JSON.parse(localStorage.getItem('currentPost'));
const divDetails = document.getElementById('wrapper-posts');
for (const value of objectPost) {
    const div = document.createElement('div');
    const p = document.createElement('p');
    p.innerTextContent = value;
    div.appendChild(p);
    divDetails.appendChild(div);


}
