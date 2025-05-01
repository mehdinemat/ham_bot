let config = {};

export async function loadConfig() {
  const res = await fetch('/config.json');
  config = await res.json();
}

export function getConfig() {
  return config;
}