let config = {};

export async function loadConfig() {
  const res = await fetch('/runtime-config.json');
  if (!res.ok) {
    console.error('Failed to load runtime config');
    return;
  }
  config = await res.json();
  
}

export function getConfig(key) {
  return config[key];
}