type Listener<T> = (data: T) => void;

export const createObserver = <T>() => {
  const listeners = new Set<Listener<T>>();

  return {
    subscribe(listener: Listener<T>) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },

    notify(data: T) {
      listeners.forEach((listener) => listener(data));
    }
  };
};