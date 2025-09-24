(function() {
let awardList = document.getElementById("award-list");
let chosenList = document.getElementById("chosen-list");
let startPointsObj = document.getElementById("start-points");
let currPointsObj = document.getElementById("current-points");

let points = parseInt(startPointsObj.innerText);

currPointsObj.innerText = points;

fetch("awards.json")
.then(response => response.json())
.then(awards => {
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
});

})();
