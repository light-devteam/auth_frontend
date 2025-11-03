import FingerprintJS from '@fingerprintjs/fingerprintjs';

const getFinferprint = async () => {
  const fingerprint = await FingerprintJS.load();
  const result = await fingerprint.get();
  const c = result.components;
  function getFpValue<T>(component: unknown): T | undefined {
    if (
      component &&
      typeof component === "object" &&
      "value" in component
    ) {
      return (component as { value: T }).value;
    }
    return undefined;
  }
  return {
    visitor_id: result.visitorId,
    user_agent: navigator.userAgent,
    platform: getFpValue<string>(c.platform),
    screen_resolution: getFpValue<number[]>(c.screenResolution)?.join("x"),
    timezone: getFpValue<string>(c.timezone),
    vendor: getFpValue<string>(c.vendor),
    webgl_vendor: getFpValue<{ vendor: string; renderer: string }>(c.webGlBasics)?.vendor,
    webgl_renderer: getFpValue<{ vendor: string; renderer: string }>(c.webGlBasics)?.renderer,
    hardware_concurrency: getFpValue<number>(c.hardwareConcurrency),
    device_memory: getFpValue<number>(c.deviceMemory),
    languages: getFpValue<string[]>(c.languages)?.join(","),
  };
};

export default getFinferprint;
