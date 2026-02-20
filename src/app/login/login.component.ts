import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../store/app.state';
import { selectCount, selectUser } from '../store/counter.selector';
import { login } from '../store/counter.action';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [FormsModule],
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
 counter$: Observable<number> = new Observable<number>;
 user$: Observable<any> = new Observable<any>;
  constructor(private router: Router, private store: Store<AppState>) {}

  onLogin() {
    if (this.username === 'admin' && this.password === 'password') {
      this.store.dispatch(login({ name: 'Sathish', email: 'sathish@example.com' }));
    
     this.user$ = this.store.select(selectUser);
      this.user$.subscribe((res)=>{
        console.log(res);
         this.router.navigate(['/home'], {queryParams: {count:res}});    
      })   

     
    } else {
      alert('Invalid credentials');
    }
  }
}