import type { CardData } from './game.js';

export class Card {
  data: CardData;
  el: HTMLElement;
  constructor(data: CardData) {
    this.data = data;
    this.el = this.createElement();
  }

  private createElement(): HTMLElement {
    const wrapper = document.createElement('div');
    wrapper.className = 'memory-card';
    wrapper.dataset.cardId = this.data.id;

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    const front = document.createElement('div');
    front.className = 'card-face card-front';
    const imgFront = document.createElement('img');
    imgFront.src = this.data.image;
    front.appendChild(imgFront);

    const back = document.createElement('div');
    back.className = 'card-face card-back';
    const imgBack = document.createElement('img');
    imgBack.src = this.data.backImage;
    back.appendChild(imgBack);

    inner.appendChild(front);
    inner.appendChild(back);
    wrapper.appendChild(inner);
    return wrapper;
  }

  flipOn() { this.el.classList.add('flipped'); }
  flipOff() { this.el.classList.remove('flipped'); }
  markMatched() { this.el.classList.add('matched'); }
}
