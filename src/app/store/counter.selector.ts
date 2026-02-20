import { createSelector } from "@ngrx/store";
import { AppState } from "./app.state";

export const selectConterState = (state: AppState) => state.counter;

export const selectLoggedinUser = (state: AppState) => state.user;

export const selectCount = createSelector(selectConterState, (state) => state);

export const selectUser = createSelector(selectLoggedinUser, (state) => state);