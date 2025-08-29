type THttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type TMockService<T> = {
  method: THttpMethod;
  data: T;
  delay?: number;
  shouldFail?: boolean;
};

export async function mockFetch<T>({
  method,
  data,
  delay = 500,
  shouldFail = false,
}: TMockService<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // fail
      if (shouldFail) return reject(new Error(`Mock ${method} failed`));

      // resolve process
      resolve(data);
    }, delay);
  });
}
