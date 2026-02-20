import { createAction, props } from "@ngrx/store";


export const incrementCounter = createAction('counter incremented');

export const decrementCounter = createAction("counter decremented");

export const login = createAction(
  '[User] Login',
  props<{ name: string; email: string }>()
);

export const logout = createAction('[User] Logout');