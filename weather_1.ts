import { useEffect, useState } from 'react';

export type Wx = { temp: number; hum: number; wind: number; code: number; feels?: number; at: number };
export const wxLabel = (c: number) => (c === 0 ? 'Despejado' : c === 1 ? 'Poco nuboso' : c === 2 ? 'Parcialmente nublado' : c === 3 ? 'Nublado' : c === 45 || c === 48 ? 'Niebla' : c >= 51 && c <= 67 ? 'Lluvia' : c >= 71 && c <= 77 ? 'Nieve' : c >= 80 && c <= 82 ? 'Chubascos' : c >= 95 ? 'Tormenta' : 'Variable');
export const wxIcon = (c: number) => (c <= 1 ? '☀️' : c <= 3 || c === 45 ? '⛅' : c >= 71 && c <= 77 ? '❄️' : '🌧️');

// Tiempo actual real (Open-Meteo) en unas coordenadas. Devuelve null si no hay conexión.
export async function fetchWx(lat: number, lon: number): Promise<Wx | null> {
  try {
    const j = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`)).json();
    const c = j.current; if (!c) return null;
    return { temp: c.temperature_2m, hum: c.relative_humidity_2m, wind: c.wind_speed_10m, code: c.weather_code, feels: c.apparent_temperature, at: Date.now() };
  } catch { return null; }
}
// Se actualiza al conocer la posición y cada 10 minutos.
export function useWeather(pos: { latitude: number; longitude: number } | null) {
  const [wx, setWx] = useState<Wx | null>(null);
  const la = pos ? Math.round(pos.latitude * 50) / 50 : null, lo = pos ? Math.round(pos.longitude * 50) / 50 : null;
  useEffect(() => {
    if (la === null || lo === null) return;
    let off = false; const go = () => fetchWx(la, lo).then((w) => { if (!off && w) setWx(w); });
    go(); const id = setInterval(go, 10 * 60 * 1000);
    return () => { off = true; clearInterval(id); };
  }, [la, lo]);
  return wx;
}
