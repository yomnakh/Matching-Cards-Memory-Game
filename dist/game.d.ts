export interface CardData {
    id: string;
    image: string;
    backImage: string;
}
interface GameOptions {
    images: string[];
    backImage: string;
    containerSelector: string;
    progressSelector: string;
    audioPaths: {
        flip: string;
        fail: string;
        good: string;
        full: string;
        gameover: string;
    };
}
export declare class MemoryGame {
    private opts;
    private container;
    private progressEl;
    private audio;
    private cards;
    private first;
    private second;
    private lockBoard;
    private matchedPairs;
    private totalPairs;
    private backgroundStarted;
    constructor(opts: GameOptions);
    init(): void;
    private resetState;
    private pickImages;
    private buildDeck;
    private render;
    private onCardClick;
    private checkForMatch;
    private showWinModal;
    private hideModal;
    private setProgress;
    start(): void;
    stopAudio(): void;
}
export {};
//# sourceMappingURL=game.d.ts.map