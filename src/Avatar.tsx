import React from 'react';
import { Text, View } from 'react-native';
import { BikeArt, MapArt, RunnerArt } from './art';
import { mix, useApp } from './theme';

export function Runner({ size = 80, skin, cap, shirt }: { size?: number; skin?: string; cap?: string; shirt?: string }) {
  const { s } = useApp();
  return <RunnerArt size={size} skin={skin ?? s.skin} cap={cap ?? s.cap} shirt={shirt ?? s.shirt} />;
}
export function Bike({ size = 80, skin, cap, shirt }: { size?: number; skin?: string; cap?: string; shirt?: string }) {
  const { s } = useApp();
  return <BikeArt size={size} skin={skin ?? s.skin} cap={cap ?? s.cap} shirt={shirt ?? s.shirt} />;
}
export function Ini({ text, size = 40, bg, color }: { text: string; size?: number; bg: string; color: string }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color, fontWeight: '700', fontSize: size * 0.36 }}>{text}</Text></View>;
}
// Mapa realista del diseño con la ruta y el avatar en la posición actual (final de la ruta: 328,62 sobre 350x340).
export function MapCard({ h = 220, kind = 'run', avatarSize = 52, radius = 20 }: { h?: number; kind?: 'run' | 'bike'; avatarSize?: number; radius?: number }) {
  const { t } = useApp();
  const route = t.dark ? mix(t.accent, '#FFFFFF', 0.2) : t.accent;
  return (
    <View style={{ height: h, borderRadius: radius, overflow: 'hidden' }}>
      <MapArt dark={t.dark} route={route} />
      <View style={{ position: 'absolute', right: '4%', top: h * 0.02, alignItems: 'center' }} pointerEvents="none">
        {kind === 'run' ? <Runner size={avatarSize} /> : <Bike size={avatarSize} />}
      </View>
    </View>
  );
}
export { RouteSketch } from './sketch';

export function MapThumb({ w = 84, h = 70 }: { w?: number; h?: number }) {
  const { t } = useApp();
  return <View style={{ width: w, height: h, borderRadius: 10, overflow: 'hidden' }}><MapArt dark={t.dark} route={t.dark ? mix(t.accent, '#FFFFFF', 0.2) : t.accent} /></View>;
}
