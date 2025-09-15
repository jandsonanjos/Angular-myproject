import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  @Input() title: string = 'IMG';
  @Input() description: string = '';
  @Input() image: string = 'assets/img/jandao.png';

}
