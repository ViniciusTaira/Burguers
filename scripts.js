const menuList = document.querySelector(".menu-list")
const showMenuButton = document.querySelector(".show-menu")
const descontButton = document.querySelector(".descont-button")
const sumButton = document.querySelector(".sum-button")
const showVeganButton = document.querySelector(".show-vegan")

function formatCurrency(value) {
    const newValue = value.toLocaleString("pt-br", {
        style: "currency",
        currency: "BRL"
    })

    return newValue
}


function showMenu(arrayProducts) {

    let myLi = "" //foi colocada dentro da função para sempre ficar vazio e não duplicar sempre que clicar no botão
    arrayProducts.forEach((product) => {

        myLi += `
            <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p class="price-products">${formatCurrency(product.price)}</p>
            </li>
    `
    })
    menuList.innerHTML = myLi
}

function descontFunction() {
    const newPrices = menuOptions.map((product) => ({
        ...product, //copia todo o array
        price: product.price * 0.9 //altera somente o que estiver abaixo
    }))

    showMenu(newPrices)
}

function sumAllitens() {
    const totals = menuOptions.reduce((acc, curr) => {
        return {
            total: acc.total + curr.price,
            totalWithDiscount: acc.totalWithDiscount + (curr.price * 0.9)
        }
    }, { total: 0, totalWithDiscount: 0 })

    menuList.innerHTML = `
        <li>
            <p style="font-weight: bold; font-size: 20px;">
                Valor total dos produtos: <br> <span>${formatCurrency(totals.total)}</span>
            </p>
            <p style="font-weight: bold; font-size: 20px;">
                Valor total dos produtos com desconto: <br> <span>${formatCurrency(totals.totalWithDiscount)}</span>
            </p>
        </li>
    `
}

function showVegan(){
    const showVeganBurguers = menuOptions.filter(product => product.vegan === true)

    showMenu(showVeganBurguers)
}


showMenuButton.addEventListener("click",() => showMenu(menuOptions))
descontButton.addEventListener("click", descontFunction)
sumButton.addEventListener("click", sumAllitens)
showVeganButton.addEventListener("click", showVegan)

