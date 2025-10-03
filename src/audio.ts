export type AudioName = 'flip'|'fail'|'good'|'fulltrack'|'game_over';

export class AudioManager {
  private sounds: Record<AudioName, HTMLAudioElement>;

  constructor(paths: Record<AudioName,string>) {
    this.sounds = {
      flip: new Audio(paths.flip),
      fail: new Audio(paths.fail),
      good: new Audio(paths.good),
      fulltrack: new Audio(paths.fulltrack),
      game_over: new Audio(paths.game_over)
    };
    this.sounds.fulltrack.loop = true;
  }

  play(name: AudioName) {
    const s = this.sounds[name];
    if (!s) return;
    try {
      s.currentTime = 0;
      s.play();
    } catch (e) {
      // autoplay blocked until user gesture; ignore
    }
  }

  stop(name: AudioName) {
    const s = this.sounds[name];
    if (!s) return;
    s.pause();
    s.currentTime = 0;
  }

  stopAll() {
    (Object.keys(this.sounds) as AudioName[]).forEach(k => this.stop(k));
  }
}

