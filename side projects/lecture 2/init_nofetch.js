(function() {
let awardList = document.getElementById("award-list");
let chosenList = document.getElementById("chosen-list");
let startPointsObj = document.getElementById("start-points");
let currPointsObj = document.getElementById("current-points");

let points = parseInt(startPointsObj.innerText);

currPointsObj.innerText = points;

awardsRaw = `[
    {
        "name": "air_conditioner",
        "text": "Кондиционер",
        "img": "img/air_conditioner.png",
        "cost": 600
    },
    {
        "name": "refrigerator",
        "text": "Холодильник",
        "img": "img/refrigerator.png",
        "cost": 500
    },
    {
        "name": "dishwasher",
        "text": "Посудомоечная машина",
        "img": "img/dishwasher.png",
        "cost": 450
    },
    {
        "name": "washing_machine",
        "text": "Стиральная машина",
        "img": "img/washing_machine.png",
        "cost": 400
    },
    {
        "name": "electric_stove",
        "text": "Электрическая плита",
        "img": "img/electric_stove.png",
        "cost": 350
    },
    {
        "name": "food_processor",
        "text": "Кухонный комбайн",
        "img": "img/food_processor.png",
        "cost": 200
    },
    {
        "name": "vacuum_cleaner",
        "text": "Пылесос",
        "img": "img/vacuum_cleaner.png",
        "cost": 150
    },
    {
        "name": "microwave",
        "text": "Микроволновая печь",
        "img": "img/microwave.png",
        "cost": 120
    },
    {
        "name": "coffee_maker",
        "text": "Кофеварка",
        "img": "img/coffee_maker.png",
        "cost": 90
    },
    {
        "name": "blender",
        "text": "Блендер",
        "img": "img/blender.png",
        "cost": 80
    },
    {
        "name": "hair_dryer",
        "text": "Фен",
        "img": "img/hair_dryer.png",
        "cost": 70
    },
    {
        "name": "iron",
        "text": "Утюг",
        "img": "img/iron.png",
        "cost": 60
    },
    {
        "name": "electric_kettle",
        "text": "Электрический чайник",
        "img": "img/electric_kettle.png",
        "cost": 50
    },
    {
        "name": "toaster",
        "text": "Тостер",
        "img": "img/toaster.png",
        "cost": 40
    }
]`;

awards = JSON.parse(awardsRaw);

awards.forEach(award => {
    container = document.createElement("div");
    container.classList = "check-item";

    input = document.createElement("input");
    input.name = award.name;
    input.type = "checkbox";

    input.onclick = event => {
        value = event.currentTarget.checked;

        if (value) {
            if (points >= award.cost) {
                points -= award.cost;
                currPointsObj.innerText = points;
            } else {
                event.preventDefault();
                return;
            };

            item = document.createElement("div");
            item.classList = "item";
            item.id = "item-" + award.name;
            
            img = document.createElement("img");
            img.src = award.img;
            item.appendChild(img);

            chosenList.appendChild(item);
        } else {
            points += award.cost;
            currPointsObj.innerText = points;
            item = document.getElementById("item-" + award.name);
            item.remove();
        };
    };

    label = document.createElement("label");
    label.htmlFor = award.name;
    label.innerText = award.text + " : " + award.cost + " баллов";

    container.appendChild(input);
    container.appendChild(label);

    awardList.appendChild(container);
});

})();
