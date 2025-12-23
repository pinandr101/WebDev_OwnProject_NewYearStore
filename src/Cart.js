class Cart{
    constructor(){
        this.cartProductsDiv = document.getElementById("cartProductsDiv");
        this.totalPriceDiv = document.getElementById("totalPriceDiv");
        this.initDatabase();
        this.initCart();
        this.renderCart();
    }

    decrease(product){
        this.priceList.find(item => item.id === product.id).left++;
        this.cart.find(item => item.id === product.id).amount--;
        if (this.cart.find(item => item.id === product.id).amount <= 0){
            this.cart = this.cart.filter(item => item.id != product.id);
        }
        localStorage.setItem("cart", JSON.stringify(this.cart));
        localStorage.setItem("database", JSON.stringify(this.priceList));
        this.renderCart();
    }

    increase(product){
        if (this.priceList.find(item => item.id === product.id).left <= 0){
            alert("Извините, данного товара больше не осталось.");
            return;
        }
        this.priceList.find(item => item.id === product.id).left--;
        this.cart.find(item => item.id === product.id).amount++;
        localStorage.setItem("cart", JSON.stringify(this.cart));
        localStorage.setItem("database", JSON.stringify(this.priceList));
        this.renderCart();
    }

    createPriceDiv(total){
        const priceDiv = document.createElement("div");
        priceDiv.className = "priceDiv";

        const totalText = document.createElement("h3");
        totalText.textContent = "Итого:";
        
        const totalSum = document.createElement("h3");
        totalSum.textContent = total;

        priceDiv.appendChild(totalText);
        priceDiv.appendChild(totalSum);
        
        return priceDiv;
    }

    createProductDiv(product){
        const productDiv = document.createElement("div");
        productDiv.className = "productDiv";
        productDiv.dataset.product = product.name;
        
        const title = document.createElement("h3");
        title.textContent = product.userName;

        const decreaseAmountButton = document.createElement("button");
        decreaseAmountButton.textContent = "-";
        decreaseAmountButton.addEventListener("click", () => {
            this.decrease(product);
        })

        const amount = document.createElement("p");
        amount.textContent = product.amount;

        const increaseAmountButton = document.createElement("button");
        increaseAmountButton.textContent = "+";
        increaseAmountButton.addEventListener("click", () =>{
            this.increase(product);
        })

        const diffPrice = document.createElement("span");
        diffPrice.textContent = product.amount * product.price;

        productDiv.appendChild(title);
        productDiv.appendChild(decreaseAmountButton);
        productDiv.appendChild(amount);
        productDiv.appendChild(increaseAmountButton);
        productDiv.appendChild(diffPrice);

        return productDiv;
    }

    renderCart(){
        this.cartProductsDiv.innerHTML = "";
        this.totalPriceDiv.innerHTML = "";

        if (this.cart.length == 0){
            this.cartProductsDiv.innerHTML = "<h3>Корзина пуста</h3>";
            return;
        }
        let total = 0;
        this.cart.forEach(product => {
            total += product.price * product.amount;
            const productDiv = this.createProductDiv(product);
            this.cartProductsDiv.appendChild(productDiv);
        });
        const priceDiv = this.createPriceDiv(total);
        this.totalPriceDiv.appendChild(priceDiv);
    }

    initCart(){
        if (!localStorage.getItem("cart")){
            this.cart = [];
        }
        else{
            this.cart = JSON.parse(localStorage.getItem("cart"));
        }
    }

    initDatabase(){
        if (!localStorage.getItem("database")){
            this.priceList = [];
            this.priceList.push({
                id: "danishSpruce",
                userName: "Датская ёлка в горшке",
                price: 8190,
                left: 3
            })
            this.priceList.push({
                id: "russianSpruce",
                userName: "Ель русская",
                price: 1900,
                left: 5
            })
            this.priceList.push({
                id:"frazersPihta",
                userName: "Пихта Фразера",
                price: 8400,
                left: 1
            })
            this.priceList.push({
                id: "nordmansPihta",
                userName: "Нордманская пихта",
                price: 8400,
                left: 2
            })
            this.priceList.push({
                id: "udmurtsSpruce",
                userName: "Удмуртская ёлка",
                price: 3500,
                left: 5
            })
            this.priceList.push({
                id: "cyanSpruce",
                userName: "Голубая ель",
                price: 10900,
                left: 1
            })

            this.priceList.push({
                id: "bonifacitoStar",
                userName: 'Звезда "Bonifacoto"',
                price: 1200,
                left: 2
            })
            this.priceList.push({
                id: "goldStar",
                userName: "Золотая звезда",
                price: 1500,
                left: 4
            })
            this.priceList.push({
                id: "purpleStar",
                userName: "Фиолетовая звезда",
                price: 729,
                left: 3
            })
            this.priceList.push({
                id: "santaClubStar",
                userName: 'Звезда "Санта-клуб"',
                price: 999,
                left: 2
            })
            this.priceList.push({
                id: "snowyStar",
                userName: "Снежная звезда",
                price: 649,
                left: 4
            })
            this.priceList.push({
                id: "wonderLandStar",
                userName: 'Звезда "Волшебные земли"',
                price: 1099,
                left: 1
            })

            this.priceList.push({
                id: "ballToy",
                userName: "Игрушка Шарик",
                price: 860,
                left: 10
            })
            this.priceList.push({
                id: "bearToy",
                userName: "Игрушка Медведь",
                price: 1400,
                left: 3
            })
            this.priceList.push({
                id: "coneToy",
                userName: "Игрушка Шишка",
                price: 729,
                left: 2
            })
            this.priceList.push({
                id: "dedMorozToy",
                userName: "Игрушка Дед мороз",
                price: 1299,
                left: 8
            })
            this.priceList.push({
                id: "mushroomToy",
                userName: "Игрушка Гриб",
                price: 549,
                left: 1
            })
            this.priceList.push({
                id: "snegovikToy",
                userName: "Игрушка Снеговик",
                price: 1099,
                left: 2
            })
            localStorage.setItem("database", JSON.stringify(this.priceList));
        }
        else{
            this.priceList = JSON.parse(localStorage.getItem("database"));
        }
    }
}

document.addEventListener("DOMContentLoaded", () =>{
    new Cart();
})