interface Award {
  name: string;
  text: string;
  img: string;
  cost: number;
}

class AwardManager {
  private points: number;
  private awards: Award[] = [];

  constructor(
    private awardList: HTMLFieldSetElement,
    private chosenList: HTMLDivElement,
    private startPointsObj: HTMLSpanElement,
    private currPointsObj: HTMLSpanElement
  ) {
    this.points = parseInt(startPointsObj.innerText);
    this.currPointsObj.innerText = this.points.toString();
  }

  async initialize() {
    await this.loadAwards();
    this.renderAwards();
  }

  private async loadAwards() {
    const response = await fetch('/awards.json');
    this.awards = await response.json();
  }

  private renderAwards() {
    this.awards.forEach(award => {
      const awardElement = this.createAwardElement(award);
      this.awardList.appendChild(awardElement);
    });
  }

  private createAwardElement(award: Award): HTMLDivElement {
    const container = document.createElement('div');
    container.classList.add('check-item');

    const input = this.createCheckbox(award);
    const label = this.createLabel(award);

    container.appendChild(input);
    container.appendChild(label);

    return container;
  }

  private createCheckbox(award: Award): HTMLInputElement {
    const input = document.createElement('input');
    input.name = award.name;
    input.type = 'checkbox';
    input.addEventListener('click', (event) => this.handleAwardSelection(event, award));
    return input;
  }

  private createLabel(award: Award): HTMLLabelElement {
    const label = document.createElement('label');
    label.htmlFor = award.name;
    label.innerText = `${award.text} : ${award.cost} баллов`;
    return label;
  }

  private handleAwardSelection(event: Event, award: Award) {
    const target = event.currentTarget as HTMLInputElement;
    
    if (target.checked) {
      if (this.points < award.cost) {
        event.preventDefault();
        return;
      }

      this.updatePoints(this.points - award.cost);
      this.addToChosenList(award);
    } else {
      this.updatePoints(this.points + award.cost);
      this.removeFromChosenList(award);
    }
  }

  private updatePoints(newPoints: number) {
    this.points = newPoints;
    this.currPointsObj.innerText = this.points.toString();
  }

  private addToChosenList(award: Award) {
    const item = document.createElement('div');
    item.classList.add('item');
    item.id = `item-${award.name}`;

    const img = document.createElement('img');
    img.src = award.img;
    item.appendChild(img);

    this.chosenList.appendChild(item);
  }

  private removeFromChosenList(award: Award) {
    const item = document.getElementById(`item-${award.name}`);
    item?.remove();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const awardManager = new AwardManager(
    document.getElementById('award-list') as HTMLFieldSetElement,
    document.getElementById('chosen-list') as HTMLDivElement,
    document.getElementById('start-points') as HTMLSpanElement,
    document.getElementById('current-points') as HTMLSpanElement
  );

  awardManager.initialize();
});
