let config = {};
let configLoaded = false;

export async function loadConfig() {
  console.log('test')
  try {
    const res = await fetch('/config.json');
    if (!res.ok) {
      throw new Error(`Failed to load config: ${res.statusText}`);
    }

    config = await res.json();
    configLoaded = true;
    console.log('✅ Config loaded:', config);
  } catch (err) {
    console.error('❌ Error loading config.json:', err);
  }
}

export function getConfig() {
  console.log('get')
  return config;
}

export function isConfigLoaded() {
  return configLoaded;
}
