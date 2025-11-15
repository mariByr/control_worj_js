const formsPair = document.getElementById("pairForm");
const pairInput = document.getElementById('pair-input');
const list = document.getElementById('list');
const addBtn = document.getElementById('addButton');
const sortName = document.getElementById('sortName');
const sortValue = document.getElementById('sortValue');
let pairs = [];

//create functions
function saveToStorage() {
    localStorage.setItem('pairs', JSON.stringify(pairs));
}

function loadFromStorage() {
    if (localStorage.getItem('pairs')) {
        pairs = JSON.parse(localStorage.getItem('pairs' || []));
    }
}

function renderList() {
    list.innertext = "";
    for (const {name, value} of pairs) {
        const li = document.createElement('li');
        li.innerText = `${name} = ${value}`;
        list.appendChild(li);
    }
}

formsPair.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = formsPair.pairInput.value.trim();
    const validData = text.match(/^\s*([\p{L}\p{M}\p{N}_-]+)\s*=\s*([\p{L}\p{M}\p{N}_-]+)\s*$/u)
    if (!validData) {
        console.log('error');
        return;
    }
    const [, name, value] = validData;
    pairs.push({name, value});
    saveToStorage();
    renderList();
    formsPair.reset;
})

loadFromStorage();

renderList();

sortName.addEventListener('click', () => {

})
