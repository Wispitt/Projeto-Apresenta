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
            <p class="valor">R$ ${iten.price.toFixed(2)}</p>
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
    const totalSemDesconto = listOption.reduce((acc, item) => acc + item.price, 0);
    const totalComDesconto = totalSemDesconto * 0.9;

    valuePriceAll.innerHTML = `Valor total sem desconto: R$ ${totalSemDesconto.toFixed(2)}`;
    valueProcentageAll.innerHTML = `Valor total com desconto: R$ ${totalComDesconto.toFixed(2)}`;

    setTimeout(() => {
        valuePriceAll.innerHTML = '';
        valueProcentageAll.innerHTML = '';
    }, 4000);
}

function filterVegan() {
    const veganTrue = listOption.filter((item) => {
        return item.vegan === true;
    });
    showAll(veganTrue);


}


buttonScreen.addEventListener('click', () => showAll());
buttonPorcentage.addEventListener('click', mapAll);
buttonTotal.addEventListener('click', valueAll);
buttonFilter.addEventListener('click', filterVegan);












/* 
valuePriceAll.innerHTML = `Valor total sem desconto: R$ ${productAll}`
`Valor total com desconto: R$

*/
