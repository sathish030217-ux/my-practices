import { createReducer, on } from "@ngrx/store";
import { decrementCounter, incrementCounter, login, logout } from "./counter.action";


export interface CounterState {
    count: number;
}

export interface UserState {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export const initialCount : CounterState = {
    count: 0
}

export const initialUserState: UserState = {
  name: '',
  email: '',
  isLoggedIn: false
};

export const reducer1 = createReducer(
    initialCount, 
    on(incrementCounter, state => ({...state, count: state.count + 1})),
    on(decrementCounter, state => ({...state, count: state.count -1}))
)

export const userReducer = createReducer(
  initialUserState,
  on(login, (state, { name, email }) => ({
    ...state,
    name,
    email,
    isLoggedIn: true
  })),
  on(logout, () => initialUserState)
);