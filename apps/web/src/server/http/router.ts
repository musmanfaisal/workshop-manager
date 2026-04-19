import type { ApiHandler, ApiMiddleware } from "./types";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;
type Method = (typeof METHODS)[number];

function compose<P extends Record<string, string | string[]>>(
  middlewares: ApiMiddleware<P>[],
  handler: ApiHandler<P>
): ApiHandler<P> {
  return async (req, ctx) => {
    const dispatch = async (layer: number): Promise<Response> => {
      if (layer >= middlewares.length) return handler(req, ctx);
      return middlewares[layer]!(req, ctx, () => dispatch(layer + 1));
    };
    return dispatch(0);
  };
}

export function createRouter<P extends Record<string, string | string[]> = Record<string, never>>() {
  const middlewares: ApiMiddleware<P>[] = [];
  const handlers: Partial<Record<Method, ApiHandler<P>>> = {};

  function use(mw: ApiMiddleware<P>) {
    middlewares.push(mw);
    return chain;
  }

  function get(h: ApiHandler<P>) {
    handlers.GET = h;
    return chain;
  }

  function post(h: ApiHandler<P>) {
    handlers.POST = h;
    return chain;
  }

  function put(h: ApiHandler<P>) {
    handlers.PUT = h;
    return chain;
  }

  function patch(h: ApiHandler<P>) {
    handlers.PATCH = h;
    return chain;
  }

  function del(h: ApiHandler<P>) {
    handlers.DELETE = h;
    return chain;
  }

  function build(): Partial<Record<Method, ApiHandler<P>>> {
    const out: Partial<Record<Method, ApiHandler<P>>> = {};
    for (const m of METHODS) {
      const h = handlers[m];
      if (h) out[m] = compose(middlewares, h);
    }
    return out;
  }

  const chain = { use, get, post, put, patch, delete: del, build };
  return chain;
}
