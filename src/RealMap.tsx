import React, { useMemo, useState } from 'react';
import { Image, Text, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';
import { Bike, Runner } from './Avatar';
import { useApp } from './theme';

export type Pt = { latitude: number; longitude: number };
const TS = 256;
const worldPx = (lat: number, lon: number, z: number) => {
  const n = TS * 2 ** z, s = Math.sin((lat * Math.PI) / 180);
  return { x: ((lon + 180) / 360) * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n };
};
// Mapa real con teselas de OpenStreetMap (estilo CARTO), la ruta dibujada encima y el avatar en la última posición.
export function RealMap({ points, h = 260, kind = 'run', avatarSize = 52, radius = 20, follow = false, center }: { points: Pt[]; h?: number; kind?: 'run' | 'bike'; avatarSize?: number; radius?: number; follow?: boolean; center?: Pt | null }) {
  const { t } = useApp();
  const [w, setW] = useState(0);
  const pts = points.length ? points : center ? [center] : [];
  const v = useMemo(() => {
    if (!w || !pts.length) return null;
    const last = pts[pts.length - 1];
    let z = 17, cLat = last.latitude, cLon = last.longitude;
    if (!follow && pts.length > 1) {
      const la = pts.map((p) => p.latitude), lo = pts.map((p) => p.longitude);
      const minLa = Math.min(...la), maxLa = Math.max(...la), minLo = Math.min(...lo), maxLo = Math.max(...lo);
      cLat = (minLa + maxLa) / 2; cLon = (minLo + maxLo) / 2;
      for (z = 18; z > 3; z--) {
        const a = worldPx(maxLa, minLo, z), b = worldPx(minLa, maxLo, z);
        if (b.x - a.x < w * 0.78 && b.y - a.y < h * 0.7) break;
      }
    }
    const c = worldPx(cLat, cLon, z), x0 = c.x - w / 2, y0 = c.y - h / 2, n = 2 ** z;
    const tiles: { k: string; u: string; l: number; tp: number }[] = [];
    for (let ty = Math.floor(y0 / TS); ty <= Math.floor((y0 + h) / TS); ty++) for (let tx = Math.floor(x0 / TS); tx <= Math.floor((x0 + w) / TS); tx++) {
      if (ty < 0 || ty >= n) continue;
      const xx = ((tx % n) + n) % n;
      tiles.push({ k: `${z}/${xx}/${ty}`, u: `https://${'abc'[(xx + ty) % 3]}.basemaps.cartocdn.com/${t.dark ? 'dark_all' : 'rastertiles/voyager'}/${z}/${xx}/${ty}${'@2x'}.png`, l: tx * TS - x0, tp: ty * TS - y0 });
    }
    const xy = pts.map((p) => { const q = worldPx(p.latitude, p.longitude, z); return { x: q.x - x0, y: q.y - y0 }; });
    return { tiles, xy };
  }, [w, h, pts.length, pts[pts.length - 1]?.latitude, pts[pts.length - 1]?.longitude, t.dark, follow]);
  const line = v ? v.xy.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ') : '';
  const end = v?.xy[v.xy.length - 1];
  return (
    <View style={{ height: h, borderRadius: radius, overflow: 'hidden', backgroundColor: t.dark ? '#16181B' : '#E8EAED' }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      {v?.tiles.map((k) => <Image key={k.k} source={{ uri: k.u }} style={{ position: 'absolute', left: k.l, top: k.tp, width: TS, height: TS }} />)}
      {v ? <Svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
        {v.xy.length > 1 ? <><Polyline points={line} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" /><Polyline points={line} fill="none" stroke={t.accent} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /></> : null}
        {v.xy.length > 1 ? <Circle cx={v.xy[0].x} cy={v.xy[0].y} r={6} fill="#fff" stroke={t.accent} strokeWidth={3} /> : null}
      </Svg> : null}
      {end ? <View pointerEvents="none" style={{ position: 'absolute', left: end.x - avatarSize / 2, top: end.y - avatarSize + 6, width: avatarSize, height: avatarSize }}>{kind === 'run' ? <Runner size={avatarSize} /> : <Bike size={avatarSize} />}</View> : null}
      <Text style={{ position: 'absolute', right: 6, bottom: 4, fontSize: 9, color: t.dark ? '#ccc' : '#444', backgroundColor: t.dark ? '#0008' : '#FFF8', paddingHorizontal: 4, borderRadius: 4 }}>© OpenStreetMap · © CARTO</Text>
    </View>
  );
}
