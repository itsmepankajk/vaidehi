import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  // Inside your AppComponent class




  stage: '404' | 'invite' | 'accepted' = '404';
  noClickCount = 0;
  noButtonPos = { left: '0px', top: '0px', position: 'relative' };
  bgColor = 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)';
  emoji = '💔';

  // Add your 3 photo paths here.
  // Make sure these files are in your src/assets folder!
  photos = [
    'assets/photo1.jpg',
    'assets/photo2.jpg',
    'assets/photo3.jpg'
  ];

  refreshPage() {
    this.stage = 'invite';
  }

  onYes() {
    this.stage = 'accepted';
    this.triggerConfetti();
  }

  moveNoButton() {
    this.noClickCount++;
    if (this.noClickCount >= 2) this.emoji = '😭';

    const colors = ['#ff8a80', '#ea80fc', '#8c9eff', '#80d8ff', '#a7ffeb'];
    this.bgColor = colors[Math.floor(Math.random() * colors.length)];

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    this.noButtonPos = { left: `${x}px`, top: `${y}px`, position: 'fixed' };
  }

  triggerConfetti() {
    const end = Date.now() + 5 * 1000;
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff4081'] });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff4081'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }
}
