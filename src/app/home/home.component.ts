import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  cityArray$ = of([{id: 1, name: 'Tokyo'}, {id: 2, name: 'Delhi'}, {id: 3, name: 'Paris'}]);
  strArray = [];

}
