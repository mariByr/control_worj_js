const pairInput = document.getElementById('pairInput');
const addBtn = document.getElementById('addButton');
const sortName = document.getElementById('sortName');
const sortValue = document.getElementById('sortValue');
const errorMsg = document.getElementById('errorMsg');
const deleteButton = document.getElementById('deleteBtn');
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

const list = document.getElementById('list');

function renderList() {
    list.innerHTML = '';

    pairs.forEach(pair => {
        const li = document.createElement('li');
        li.innerText = `${pair.name}=${pair.value}`;

        // клік по пункту → виділення / зняття виділення
        li.addEventListener('click', () => {
            li.classList.toggle('selected');
        });

        list.appendChild(li);
    });
}

addBtn.addEventListener('click', (e) => {
    const text = pairInput.value.trim();
    const validData = text.match(
        /^\s*([A-Za-zА-Яа-яЁёЇїІіЄєҐґ][A-Za-zА-Яа-яЁёЇїІіЄєҐґ0-9]*)\s*=\s*([A-Za-zА-Яа-яЁёЇїІіЄєҐґ0-9]+)\s*$/u
    );

    if (!validData) {
        pairInput.classList.add('invalid')
        errorMsg.style.display = "block";
        console.log('error');
        return;
    }
    pairInput.classList.remove("invalid");
    errorMsg.style.display = "none";
    pairInput.value = "";

    const [, name, value] = validData;
    pairs.push({name, value});
    saveToStorage();
    renderList();
    pairInput.value = "";

})

loadFromStorage();

renderList();

sortName.addEventListener("click", () => {
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
    saveToStorage();
});

sortValue.addEventListener("click", () => {
    function sortByValueSmart(a, b) {
        const aIsNum = !Number.isNaN(Number(a.value));
        const bIsNum = !Number.isNaN(Number(b.value));
        if (aIsNum && bIsNum) {
            return Number(a.value) - Number(b.value);
        }
        return a.value.localeCompare(b.value);
    }

    pairs.sort(sortByValueSmart);
    renderList();
    saveToStorage();
});

deleteButton.addEventListener('click', () => {
    // усі <li> в списку
    const items = Array.from(list.children);

    // залишаємо тільки ті пари, чиї <li> НЕ мають клас selected
    pairs = pairs.filter((pair, index) => {
        return !items[index].classList.contains('selected');
    });
    saveToStorage();
    renderList();
});
