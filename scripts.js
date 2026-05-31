const buttonPorcentage = document.querySelector('.button-1');
const buttonFilter = document.querySelector('.button-2');
const buttonTotal = document.querySelector('.button-3');
const buttonScreen = document.querySelector('.button-4');
const valorPrice = document.querySelectorAll('.valor');
const allList = document.querySelector('ul');
const valuePriceAll = document.querySelector('.h3-price');
const valueProcentageAll = document.querySelector('.h3-discount')

function showAll(arrayDiscount = listOption) {
    let myLi = '';

    arrayDiscount.forEach((iten) => {
        myLi += `
        <li>
            <img src="${iten.src}">
            <h4>${iten.name}</h4>
            <p class="valor">R$ ${iten.price}</p>
        </li>
    `;
    });

    allList.innerHTML = myLi;
}


function mapAll() {
    const porcentage = listOption.map((item) => ({
        ...item,
        price: item.price * 0.9,
    }));
    showAll(porcentage);
}
function valueAll() {
    const productAll = listOption.reduce((acc, value) => {
    return acc += value.price;
    }, 0);
    valuePriceAll.innerHTML = `Valor total sem desconto: R$ ${productAll}`;
    const procuctAllDiscount = listOption.reduce((acc, value) => {
        return acc += value.price * 0.9
    }, 0);
    valueProcentageAll.innerHTML = `Valor total com desconto: R$ ${procuctAllDiscount}`;
    setTimeout(() => {
        valuePriceAll.innerHTML = '';
        valueProcentageAll.innerHTML = '';
    }, 4000);
}



buttonScreen.addEventListener('click', () => showAll());
buttonPorcentage.addEventListener('click', mapAll);
buttonTotal.addEventListener('click', valueAll);












/* buttonPorcentage.onclick = () => {
    const porcentage = listOption.map((item) => {
        return item.price * 0.1 + item.price;
    });
}

buttonFilter.onclick = () => {
    const filterVegan = listOption.filter((item) => {
        return item.vegan === true;
    });
}

buttonTotal.onclick = () => {
    const totalPrice = listOption.reduce((acc, item) => {
        
    });
}

buttonScreen.onclick = () => {
    document.querySelectorAll('#all-products').forEach((div) => {
        div.style.opacity = 1;
    });
}
*/
