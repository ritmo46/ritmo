import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import { MapCard } from '../Avatar';
import { Pt, RealMap } from '../RealMap';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Btn, Card, Chip, H, Screen, Sheet, Stat, Txt } from '../ui';

const rad = (x: number) => (x * Math.PI) / 180;
function hav(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }) {
  const R = 6371000, dLat = rad(b.latitude - a.latitude), dLon = rad(b.longitude - a.longitude);
  const q = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(q));
}
const p2 = (n: number) => String(n).padStart(2, '0');
const fmt = (t: number) => `${p2(Math.floor(t / 3600))}:${p2(Math.floor((t % 3600) / 60))}:${p2(t % 60)}`;
const pace = (sec: number, km: number) => (km < 0.02 ? '--' : `${Math.floor(sec / km / 60)}:${p2(Math.round((sec / km) % 60))} /km`);

export default function Grabar({ navigation }: any) {
  const { t, s, set } = useApp();
  const [route, setRoute] = useState<Pt[]>([]); const [here, setHere] = useState<Pt | null>(null);
  const [kind, setKind] = useState<'run' | 'bike'>('run');
  const [state, setState] = useState<'idle' | 'run' | 'pause'>('idle');
  const [secs, setSecs] = useState(0); const [meters, setMeters] = useState(0); const [gps, setGps] = useState<'on' | 'demo' | 'off'>('off');
  const [laps, setLaps] = useState(0); const [banner, setBanner] = useState(''); const [music, setMusic] = useState(false); const [track, setTrack] = useState(0); const [playing, setPlaying] = useState(false);
  const last = useRef<any>(null); const sub = useRef<Location.LocationSubscription | null>(null); const lastKm = useRef(0);
  const stateRef = useRef(state); stateRef.current = state;

  useEffect(() => { const id = setInterval(() => { if (stateRef.current === 'run') setSecs((x) => x + 1); }, 1000); return () => clearInterval(id); }, []);
  useEffect(() => () => { sub.current?.remove(); }, []);
  useEffect(() => { (async () => { try { const p = await Location.requestForegroundPermissionsAsync(); if (p.status !== 'granted') return; const l = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }); setHere({ latitude: l.coords.latitude, longitude: l.coords.longitude }); } catch {} })(); }, []);

  // modo demo si no hay GPS: simula ~11 km/h
  useEffect(() => { if (state === 'run' && gps === 'demo') setMeters((m) => m + 3.1); }, [secs]);

  const km = meters / 1000;
  useEffect(() => {
    const whole = Math.floor(km);
    if (whole > lastKm.current) {
      lastKm.current = whole;
      const txt = kind === 'run' ? `Llevas ${whole === 1 ? '1 kilómetro' : whole + ' kilómetros'} a ritmo de ${pace(secs, km).replace(' /km', '')} por kilómetro.` : `Llevas ${whole} kilómetros.`;
      const full = s.plus ? txt + ` Tiempo total, ${Math.floor(secs / 60)} minutos ${secs % 60} segundos.` : txt;
      setBanner(txt); setTimeout(() => setBanner(''), 5000);
      if (s.voice) Speech.speak(full, { language: 'es-ES', pitch: s.gender === 'f' ? 1.15 : 0.75 });
    }
  }, [Math.floor(km)]);

  const start = async () => {
    setState('run');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') { setGps('demo'); return; }
      setGps('on');
      sub.current = await Location.watchPositionAsync({ accuracy: Location.Accuracy.BestForNavigation, distanceInterval: 5 }, (loc) => {
        if (stateRef.current !== 'run') { last.current = null; return; }
        const c = loc.coords; if (c.accuracy && c.accuracy > 30) return;
        if (last.current) { const d = hav(last.current, c); if (d < 100) setMeters((m) => m + d); }
        last.current = c;
        const pt = { latitude: c.latitude, longitude: c.longitude }; setHere(pt); setRoute((r) => [...r, pt]);
      });
    } catch { setGps('demo'); }
  };
  const finish = () => {
    sub.current?.remove(); sub.current = null;
    const now = new Date(); const when = `Hoy, ${p2(now.getHours())}:${p2(now.getMinutes())}`;
    const step = Math.max(1, Math.ceil(route.length / 400)); const rt = route.filter((_, i) => i % step === 0 || i === route.length - 1).map((q) => ({ latitude: +q.latitude.toFixed(6), longitude: +q.longitude.toFixed(6) }));
    const a: any = { id: 'r' + Date.now(), who: 'Tú', ini: 'AN', when, title: kind === 'run' ? 'Carrera' : 'Salida en bici', km: Math.round(km * 100) / 100, pace: pace(secs, km), time: secs >= 3600 ? fmt(secs) : fmt(secs).slice(3), kind, kudos: 0, route: rt.length > 1 ? rt : undefined, real: gps === 'on' };
    if (secs >= 5) set({ uploads: [{ ...a, t: a.title, d: `${when} · ${String(a.km).replace('.', ',')} km · ${a.pace}` }, ...s.uploads] });
    setRoute([]);
    setState('idle'); setSecs(0); setMeters(0); setGps('off'); lastKm.current = 0; last.current = null;
    navigation.navigate('Resumen', { a });
  };
  const TR = ['Cadencia · Luna Norte', 'Kilómetro Cero · Los Valientes', 'Pulso · Aurora Sur'];
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}><Chip label="Correr" on={kind === 'run'} onPress={() => setKind('run')} /><Chip label="Bici" on={kind === 'bike'} onPress={() => setKind('bike')} /><Chip label={gps === 'on' ? '● GPS' : gps === 'demo' ? '● Demo' : '○ GPS'} /></View>
        <View>
          {gps === 'demo' || !here ? <MapCard h={260} kind={kind} avatarSize={56} /> : <RealMap points={route} center={here} h={260} kind={kind} avatarSize={56} follow />}
          <Pressable onPress={() => setMusic(true)} style={{ position: 'absolute', left: 12, bottom: 12, width: 44, height: 44, borderRadius: 22, backgroundColor: playing ? t.accent : t.bg, alignItems: 'center', justifyContent: 'center' }}><Icon name="music" size={20} color={playing ? t.onAccent : t.text} /></Pressable>
        </View>
        {banner ? <Card style={{ backgroundColor: t.text }}><Text style={{ color: t.bg, fontWeight: '600' }}>🔊 {banner}</Text></Card> : null}
        <View><Txt muted size={13}>{state === 'pause' ? 'Tiempo · en pausa' : 'Tiempo'}</Txt><Text style={{ color: t.text, fontSize: 60, ...H, fontVariant: ['tabular-nums'] }}>{fmt(secs)}</Text></View>
        <View style={{ flexDirection: 'row' }}>
          <Stat label="Distancia" value={km.toFixed(2).replace('.', ',') + ' km'} />
          <Stat label={kind === 'run' ? 'Ritmo' : 'Velocidad'} value={kind === 'run' ? pace(secs, km) : secs < 10 ? '--' : (km / (secs / 3600)).toFixed(1).replace('.', ',') + ' km/h'} />
          <Stat label="Vueltas" value={String(laps)} />
        </View>
        {state === 'idle' ? <><Btn label="Empezar" onPress={start} /><Btn kind="ghost" label="Series guiadas · 6 × 800 m" onPress={() => navigation.navigate('Series')} /></> : (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Btn kind="ghost" label={`Vuelta ${laps + 1}`} onPress={() => setLaps(laps + 1)} style={{ flex: 1 }} />
            <Btn label={state === 'run' ? 'Pausar' : 'Reanudar'} onPress={() => setState(state === 'run' ? 'pause' : 'run')} style={{ flex: 1 }} />
            <Btn kind="ghost" label="Terminar" onPress={finish} style={{ flex: 1 }} />
          </View>
        )}
        {gps === 'demo' ? <Txt muted size={12}>No se pudo usar tu ubicación (permiso denegado o GPS bloqueado en este navegador): se simula la distancia. Abre la app instalada o la web en el navegador del móvil para usar el GPS real.</Txt> : null}
      </Screen>
      <Sheet visible={music} onClose={() => setMusic(false)} title="Música">
        <Card style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}><View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: t.accent }} /><View style={{ flex: 1 }}><Txt bold>{TR[track].split(' · ')[0]}</Txt><Txt muted size={13}>{TR[track].split(' · ')[1]} · Correr 170 BPM</Txt></View></Card>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Btn kind="ghost" label="⏮" onPress={() => setTrack((track + 2) % 3)} style={{ flex: 1 }} />
          <Btn label={playing ? '⏸' : '▶'} onPress={() => setPlaying(!playing)} style={{ flex: 1 }} />
          <Btn kind="ghost" label="⏭" onPress={() => setTrack((track + 1) % 3)} style={{ flex: 1 }} />
        </View>
        <Txt muted size={12}>Aquí se conectará Spotify / Apple Music y los comandos de voz.</Txt>
      </Sheet>
    </View>
  );
}
