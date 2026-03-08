export async function poll(config) {
  const res = await fetch(config.url, {
    headers: {
      Authorization: `Bearer ${config.apiKey}`
    }
  });
  return res.json();
}