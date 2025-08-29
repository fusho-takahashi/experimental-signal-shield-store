import { Injectable } from '@angular/core';
import { StoreBase } from './store-base';

export interface SessionStateInternal {
  user: { name: string } | null;
  authToken: string | null;
}

export interface SessionStatePublic {
  user: { name: string } | null;
  isLoggedIn: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class SessionService extends StoreBase<
  SessionStateInternal,
  SessionStatePublic
> {
  constructor() {
    const initialState: SessionStateInternal = {
      user: null,
      authToken: null,
    };

    const stateMapper = (
      internalState: SessionStateInternal
    ): SessionStatePublic => {
      return {
        user: internalState.user,
        isLoggedIn: internalState.authToken !== null,
      };
    };

    super(initialState, stateMapper);
  }

  public login(name: string, token: string) {
    this._state.update((currentState) => ({
      ...currentState,
      user: { name },
      authToken: token,
    }));
  }

  public logout() {
    this._state.update((currentState) => ({
      ...currentState,
      user: null,
      authToken: null,
    }));
  }
}
