import { CounterState, UserState } from "./counter.reducer";

export interface AppState {
    counter: CounterState,
    user: UserState
}

