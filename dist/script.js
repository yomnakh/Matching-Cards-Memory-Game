import { MemoryGame } from './game.js';
const images = [
    'assets/images/0.jpg', 'assets/images/1.jpg', 'assets/images/2.jpg', 'assets/images/4.jpg', 'assets/images/5.jpg',
    'assets/images/6.jpg', 'assets/images/7.jpg', 'assets/images/8.jpg',
    'assets/images/9.jpg', 'assets/images/10.jpg'
];
const audio = {
    flip: 'assets/audio/flip.mp3',
    fail: 'assets/audio/fail.mp3',
    good: 'assets/audio/good.mp3',
    full: 'assets/audio/fulltrack.mp3',
    gameover: 'assets/audio/game_over.mp3'
};
document.addEventListener('DOMContentLoaded', () => {
    const game = new MemoryGame({
        images,
        backImage: 'assets/images/backkk.png',
        containerSelector: '#board',
        progressSelector: '#progressBar',
        audioPaths: audio
    });
    game.init();
    const startBtn = document.getElementById('startBtn');
    startBtn.addEventListener('click', () => {
        game.start();
    });
});
//# sourceMappingURL=script.js.map