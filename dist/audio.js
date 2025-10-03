export class AudioManager {
    constructor(paths) {
        this.sounds = {
            flip: new Audio(paths.flip),
            fail: new Audio(paths.fail),
            good: new Audio(paths.good),
            fulltrack: new Audio(paths.fulltrack),
            game_over: new Audio(paths.game_over)
        };
        this.sounds.fulltrack.loop = true;
    }
    play(name) {
        const s = this.sounds[name];
        if (!s)
            return;
        try {
            s.currentTime = 0;
            s.play();
        }
        catch (e) {
            // autoplay blocked until user gesture; ignore
        }
    }
    stop(name) {
        const s = this.sounds[name];
        if (!s)
            return;
        s.pause();
        s.currentTime = 0;
    }
    stopAll() {
        Object.keys(this.sounds).forEach(k => this.stop(k));
    }
}
//# sourceMappingURL=audio.js.map