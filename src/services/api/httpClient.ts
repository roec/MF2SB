export const httpClient = {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP GET failed for ${url}`);
    }
    return (await response.json()) as T;
  },
};
