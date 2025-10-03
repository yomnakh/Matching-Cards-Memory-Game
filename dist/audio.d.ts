export type AudioName = 'flip' | 'fail' | 'good' | 'fulltrack' | 'game_over';
export declare class AudioManager {
    private sounds;
    constructor(paths: Record<AudioName, string>);
    play(name: AudioName): void;
    stop(name: AudioName): void;
    stopAll(): void;
}
//# sourceMappingURL=audio.d.ts.map