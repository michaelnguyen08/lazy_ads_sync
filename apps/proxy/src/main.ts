import { expose, windowEndpoint } from 'comlink';
import type * as API from 'server-scripts';

type APIType = typeof API;
type Func = (...args: any[]) => any;

export const bridge = <
  T extends {
    [K in keyof APIType]: APIType[K] extends Func ? K : never;
  }[keyof APIType],
  Args extends Parameters<APIType[T]>,
  Result extends ReturnType<APIType[T]>,
>(
  functionName: T,
): ((...args: Args) => Promise<Result>) => {
  return async (...args: Args): Promise<Result> => {
    return await new Promise((resolve, reject) => {
      // @ts-expect-error type of google.script.run is not known
      google.script.run
        .withSuccessHandler((result: Result) => resolve(result))
        .withFailureHandler((error: Error) => reject(error))
        [functionName](...args);
    });
  };
};

const main = async () => {
  const iframe = document.getElementById('iframe') as HTMLIFrameElement;
  await new Promise((resolve) => (iframe.onload = resolve));
  const apiProxy = new Proxy({} as APIType, {
    get(_, prop: keyof APIType) {
      return bridge(prop);
    },
  });
  expose(apiProxy, windowEndpoint(iframe.contentWindow!, self));
};

main();
