interface Award {
  name: string;
  text: string;
  img: string;
  cost: number;
}

document.addEventListener('DOMContentLoaded', () => {
  const awardList = document.getElementById('award-list') as HTMLFieldSetElement;
  const chosenList = document.getElementById('chosen-list') as HTMLDivElement;
  const startPointsObj = document.getElementById('start-points') as HTMLSpanElement;
  const currPointsObj = document.getElementById('current-points') as HTMLSpanElement;

  let points = parseInt(startPointsObj.innerText);

  currPointsObj.innerText = points.toString();

  fetch('/awards.json')
    .then((response) => response.json())
    .then((awards: Award[]) => {
      awards.forEach((award) => {
        const container = document.createElement('div');
        container.classList.add('check-item');

        const input = document.createElement('input');
        input.name = award.name;
        input.type = 'checkbox';

        input.addEventListener('click', (event: Event) => {
          const target = event.currentTarget as HTMLInputElement;
          const value = target.checked;

          if (value) {
            if (points >= award.cost) {
              points -= award.cost;
              currPointsObj.innerText = points.toString();
            } else {
              event.preventDefault();
              return;
            }

            const item = document.createElement('div');
            item.classList.add('item');
            item.id = `item-${award.name}`;

            const img = document.createElement('img');
            img.src = award.img;
            item.appendChild(img);

            chosenList.appendChild(item);
          } else {
            points += award.cost;
            currPointsObj.innerText = points.toString();
            const item = document.getElementById(`item-${award.name}`);
            item?.remove();
          }
        });

        const label = document.createElement('label');
        label.htmlFor = award.name;
        label.innerText = `${award.text} : ${award.cost} баллов`;

        container.appendChild(input);
        container.appendChild(label);

        awardList.appendChild(container);
      });
    });
});