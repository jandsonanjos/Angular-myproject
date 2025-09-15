import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  @Input() title: string = 'About';
  @Input() description: string = 'Minha história';
  @Input() image: string = 'assets/img/tecnojando.png';

}
