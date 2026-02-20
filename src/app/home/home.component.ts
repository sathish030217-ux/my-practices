import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AppState } from '../store/app.state';
import { Store } from '@ngrx/store';
import { selectCount, selectLoggedinUser, selectUser } from '../store/counter.selector';
import { decrementCounter, incrementCounter } from '../store/counter.action';
import { CounterState, UserState } from '../store/counter.reducer';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  cityArray$ = of([{ id: 1, name: 'Tokyo' }, { id: 2, name: 'Delhi' }, { id: 3, name: 'Paris' }]);
  strArray = [];
  counter$: Observable<CounterState> = new Observable<CounterState>();
  user$: Observable<UserState> = new Observable<UserState>;
  constructor(private store: Store<AppState>) {
    this.counter$ = this.store.select(selectCount);
    this.user$ = this.store.select(selectUser);
  }
  getIncrement() {
    this.store.dispatch(incrementCounter());
     this.counter$ = this.store.select(selectCount);
  }
  getDecrement() {
    this.store.dispatch(decrementCounter());
    this.counter$ = this.store.select(selectCount);
  }

}
