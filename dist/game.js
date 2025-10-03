import { shuffle } from './utils/shuffle.js';
import { AudioManager } from './audio.js';
import { Card } from './card.js';
export class MemoryGame {
    constructor(opts) {
        this.cards = [];
        this.first = null;
        this.second = null;
        this.lockBoard = false;
        this.matchedPairs = 0;
        this.totalPairs = 8;
        this.backgroundStarted = false; // Flag to track if fulltrack has started
        this.opts = opts;
        const c = document.querySelector(opts.containerSelector);
        const p = document.querySelector(opts.progressSelector);
        if (!c || !p)
            throw new Error('Missing DOM selectors');
        this.container = c;
        this.progressEl = p;
        this.audio = new AudioManager({
            flip: opts.audioPaths.flip,
            fail: opts.audioPaths.fail,
            good: opts.audioPaths.good,
            fulltrack: opts.audioPaths.full,
            game_over: opts.audioPaths.gameover
        });
        //modal play again button
        const playAgainBtn = document.getElementById('playAgainBtn');
        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => {
                this.hideModal();
                this.start();
            });
        }
    }
    init() {
        this.resetState();
        this.buildDeck();
        this.render();
    }
    resetState() {
        this.cards = [];
        this.first = this.second = null;
        this.lockBoard = false;
        this.matchedPairs = 0;
        this.setProgress(0);
        this.audio.stopAll();
        this.hideModal(); // to modal hidden on reset
        // Note: We don't reset backgroundStarted here; it's handled in start() or on first click
    }
    pickImages() {
        const imgs = shuffle(this.opts.images).slice(0, this.totalPairs);
        return imgs;
    }
    buildDeck() {
        const pick = this.pickImages();
        const pairData = [];
        pick.forEach((img, idx) => {
            const id = `img-${idx}`;
            pairData.push({ id, image: img, backImage: this.opts.backImage });
            pairData.push({ id, image: img, backImage: this.opts.backImage });
        });
        const shuffled = shuffle(pairData);
        this.cards = shuffled.map(cd => new Card(cd));
    }
    render() {
        this.container.innerHTML = '';
        this.cards.forEach(card => {
            card.el.addEventListener('click', () => this.onCardClick(card));
            this.container.appendChild(card.el);
        });
    }
    // FIXED: Added check for matched cards at the top
    onCardClick(card) {
        // NEW: Ignore clicks on already matched cards
        if (card.el.classList.contains('matched'))
            return;
        if (this.lockBoard)
            return;
        if (card === this.first)
            return; // clicked same card
        card.flipOn();
        this.audio.play('flip');
        if (!this.first) {
            this.first = card;
            // Start background music on the very first card flip (if not already started)
            if (!this.backgroundStarted) {
                this.audio.play('fulltrack');
                this.backgroundStarted = true;
            }
            return;
        }
        this.second = card;
        this.checkForMatch();
    }
    // FIXED: Added safeguard to prevent over-incrementing matchedPairs
    checkForMatch() {
        if (!this.first || !this.second)
            return;
        const matched = (this.first.data.id === this.second.data.id);
        if (matched) {
            this.first.markMatched();
            this.second.markMatched();
            this.audio.play('good');
            // NEW: Only increment if not already at max (prevents over-counting)
            if (this.matchedPairs < this.totalPairs) {
                this.matchedPairs += 1;
            }
            this.setProgress((this.matchedPairs / this.totalPairs) * 100);
            this.first = this.second = null;
            if (this.matchedPairs === this.totalPairs) {
                this.audio.play('game_over');
                this.showWinModal(); //show the modal on winnihg
            }
        }
        else {
            this.lockBoard = true;
            this.audio.play('fail');
            setTimeout(() => {
                var _a, _b;
                (_a = this.first) === null || _a === void 0 ? void 0 : _a.flipOff();
                (_b = this.second) === null || _b === void 0 ? void 0 : _b.flipOff();
                this.first = this.second = null;
                this.lockBoard = false;
            }, 800);
        }
    }
    showWinModal() {
        const modal = document.getElementById('winModal');
        if (modal)
            modal.style.display = 'block';
    }
    hideModal() {
        const modal = document.getElementById('winModal');
        if (modal)
            modal.style.display = 'none';
    }
    // FIXED: Clamp progress to 100% max (optional safeguard)
    setProgress(percent) {
        const bar = this.progressEl;
        const p = Math.min(Math.round(percent), 100); // NEW: Cap at 100%
        bar.style.width = `${p}%`;
        bar.textContent = `${p}%`;
    }
    // call this on a UI reset/start
    start() {
        this.init();
        this.audio.play('fulltrack'); //audio play after 
        this.backgroundStarted = true;
    }
    stopAudio() {
        this.audio.stopAll();
    }
}
//# sourceMappingURL=game.js.map