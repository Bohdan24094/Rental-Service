const base_url = "http://localhost:5054/";

export default async function useFetch<Type>(
  url: URL,
  method: "POST" | "GET" | "DELETE" | "PUT" | "PATCH",
  body: Record<string, any>,
): Promise<Type> {
  try {
    const result = await fetch(`${base_url}${url}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const data = await result.json();
    return data as Type;
  } catch (error) {
    return error as any;
  }
}
