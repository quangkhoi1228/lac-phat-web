const anyApi = new Proxy(
  {},
  {
    get(_target, prop) {
      if (prop === "then") return undefined;
      return new Proxy(
        {},
        {
          get() {
            return undefined;
          },
        },
      );
    },
  },
);

export const api = anyApi;
export const internal = anyApi;
