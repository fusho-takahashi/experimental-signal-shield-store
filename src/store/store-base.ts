import { computed, signal, Signal, WritableSignal } from '@angular/core';

function createReadonlyProxy<T extends object>(obj: T): T {
  return new Proxy(obj, {
    get(target, prop) {
      const value = Reflect.get(target, prop);
      if (typeof value === 'object' && value !== null) {
        return createReadonlyProxy(value);
      }
      return value;
    },
    set(_, prop) {
      throw new Error(
        `Cannot set property '${String(prop)}'. The state is read-only.`
      );
    },
  });
}

export abstract class StoreBase<T extends object, K extends object> {
  protected readonly _state: WritableSignal<T>;

  public readonly state: Signal<K>;

  constructor(initialState: T, stateMapper: (state: T) => K) {
    this._state = signal(initialState);
    this.state = computed(() =>
      createReadonlyProxy(stateMapper(this._state()))
    );
  }
}
