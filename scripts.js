const buttonPorcentage = document.querySelector('.button-1');
const buttonFilter = document.querySelector('.button-2');
const buttonTotal = document.querySelector('.button-3');
const buttonScreen = document.querySelector('.button-4');
const valorPrice = document.querySelectorAll('.valor');


const listOption = [
{ name: 'X-Salada', price: 30, vegan: false, src: './img/xsalada.jpeg' },
{ name: 'X-Bacon', price: 34, vegan: false, src: './img/xbacon.png' },
{ name: 'X-Bacon Egg', price: 39, vegan: false, src: './img/bacon-egg.png' },
{ name: 'Monstruoso', price: 50, vegan: false, src: './img/monstruoso.png' },
{ name: 'Big Vegano', price: 55, vegan: true, src: './img/monstruoso-vegan.png' },
{ name: 'X-Vegan', price: 45, vegan: true, src: './img/xvegan.png' },
]

buttonPorcentage.onclick = () => {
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
