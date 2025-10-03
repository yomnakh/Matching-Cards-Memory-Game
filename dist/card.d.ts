import type { CardData } from './game.js';
export declare class Card {
    data: CardData;
    el: HTMLElement;
    constructor(data: CardData);
    private createElement;
    flipOn(): void;
    flipOff(): void;
    markMatched(): void;
}
//# sourceMappingURL=card.d.ts.map