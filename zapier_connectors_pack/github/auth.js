export async function authenticate(config) {
  return {
    headers: {
      Authorization: `Bearer ${config.apiKey}`
    }
  };
}