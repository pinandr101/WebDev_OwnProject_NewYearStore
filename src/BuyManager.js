class BuyManager{
    constructor(){
        this.initDatabase();
        this.initCart();
        this.initListeners();
    }

    addProduct(product){
        if (this.priceList.find(item => item.id === product).left <= 0){
            alert("Извините, товар закончился");
            return;
        }
        this.priceList.find(item => item.id === product).left--;
        if (this.cart.find(item => item.id === product)){
            this.cart.find(item => item.id === product).amount++;
        }
        else{
            this.cart.push({
                id: product,
                userName: this.priceList.find(item => item.id == product).userName,
                price: this.priceList.find(item => item.id == product).price,
                amount: 1
            })
        }
        localStorage.setItem("database", JSON.stringify(this.priceList));
        localStorage.setItem("cart", JSON.stringify(this.cart));
    }

    initListeners(){
        const buttons = document.querySelectorAll(".productBuyInfo button");
        buttons.forEach(button => {
            const product = button.dataset.product;
            button.addEventListener("click", () => this.addProduct(product));
        });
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
            localStorage.setItem("database", JSON.stringify(this.priceList))
        }
        else{
            this.priceList = JSON.parse(localStorage.getItem("database"));
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new BuyManager();
})