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
