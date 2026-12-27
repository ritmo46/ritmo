import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SText } from 'react-native-svg';
import { MapCard } from '../Avatar';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Card, H, PlusChip, Screen, SegTabs, Txt, ff, Section } from '../ui';

const DATA = {
  Semana: { x: ['L', 'M', 'X', 'J', 'V', 'S'], forma: [52, 54, 53, 57, 56, 59], fatiga: [60, 66, 58, 70, 62, 68], msg: 'Esta semana tu forma sube. Mantén dos salidas suaves antes de la tirada larga.', ind: [['Forma', '59', '+3 esta sem.'], ['Fatiga', '68', 'Algo alta'], ['Carga 7 días', '28,9 km', '+8 %']], badge: 'Óptima' },
  Mes: { x: ['16 nov', '23', '30', '7 dic', '14', '21'], forma: [52, 55, 56, 58, 60, 62], fatiga: [60, 63, 58, 64, 66, 71], msg: 'Tu forma sube desde hace cinco semanas. Mantén tres salidas suaves esta semana para llegar fresco al domingo.', ind: [['Forma', '62', '+4 esta sem.'], ['Fatiga', '71', 'Algo alta'], ['Carga 7 días', '38 km', '+6 %']], badge: 'Óptima' },
  Año: { x: ['E', 'M', 'M', 'J', 'S', 'N'], forma: [40, 46, 51, 55, 58, 62], fatiga: [48, 55, 58, 62, 66, 71], msg: 'Tu forma sube desde marzo. Vas por buen camino hacia tu media maratón.', ind: [['Forma', '62', '+22 en el año'], ['Fatiga', '71', 'Estable'], ['Carga 7 días', '38 km', '+6 %']], badge: 'En ascenso' },
};
export default function Analisis({ navigation }: any) {
  const { t, s } = useApp();
  const [p, setP] = useState<'Semana' | 'Mes' | 'Año'>('Mes');
  const d = DATA[p]; const W = 320, Ht = 130; const n = d.x.length;
  const X = (i: number) => 24 + (i * (W - 40)) / (n - 1); const Y = (v: number) => 120 - (v - 40) * 2.5;
  const path = (a: number[]) => a.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v)).join(' ');
  if (!s.plus) return (<Screen><Text style={{ color: t.text, fontSize: 28, ...H }}>Análisis</Text><Card style={{ gap: 10 }}><Txt>El análisis de carga es parte de Ritmo Plus.</Txt><Pressable onPress={() => navigation.navigate('Plus')}><Txt color={t.accent} bold>Ver Ritmo Plus</Txt></Pressable></Card></Screen>);
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ color: t.text, fontSize: 26, ...H }}>Análisis</Text><PlusChip />
        <Pressable onPress={() => navigation.navigate('Plan')} style={{ height: 32, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: t.border, backgroundColor: t.card, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="flag" size={14} color={t.text} /><Text style={{ color: t.text, fontSize: 13, fontFamily: ff('600') }}>Plan</Text></Pressable>
      </View>
      <SegTabs options={[['Semana', 'Semana'], ['Mes', 'Mes'], ['Año', 'Año']]} value={p} onChange={setP} />
      <Card style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: t.text, fontSize: 17, ...H }}>Carga de entrenamiento</Text><View style={{ backgroundColor: t.dark ? '#F5F5F5' : '#0A0A0A', borderRadius: 12, paddingHorizontal: 10, height: 24, justifyContent: 'center' }}><Text style={{ color: t.dark ? '#0A0A0A' : '#fff', fontSize: 12, fontFamily: ff('700') }}>{d.badge}</Text></View></View>
        <View style={{ flexDirection: 'row', gap: 14 }}><Txt size={12}>● Forma</Txt><Txt size={12} color={t.accent}>● Fatiga</Txt></View>
        <Svg width="100%" height={Ht + 24} viewBox={`0 0 ${W} ${Ht + 24}`}>
          {[40, 60, 80].map((v) => <React.Fragment key={v}><Line x1={24} x2={W - 16} y1={Y(v)} y2={Y(v)} stroke={t.border} strokeWidth="1" /><SText x={0} y={Y(v) + 3} fontSize="9" fill={t.muted}>{v}</SText></React.Fragment>)}
          <Path d={path(d.forma)} stroke={t.text} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Path d={path(d.fatiga)} stroke={t.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx={X(n - 1)} cy={Y(d.forma[n - 1])} r="4" fill={t.text} /><Circle cx={X(n - 1)} cy={Y(d.fatiga[n - 1])} r="4" fill={t.accent} />
          {d.x.map((l, i) => <SText key={i} x={X(i)} y={Ht + 14} fontSize="9" fill={t.muted} textAnchor="middle">{l}</SText>)}
        </Svg>
        <Txt muted size={13}>{d.msg}</Txt>
      </Card>
      <View style={{ flexDirection: 'row', gap: 10 }}>{d.ind.map(([l, v, sub]) => <Card key={l} style={{ flex: 1, padding: 12 }}><Txt muted size={12}>{l}</Txt><Text style={{ color: t.text, fontSize: 20, ...H }}>{v}</Text><Txt muted size={11}>{sub}</Txt></Card>)}</View>
      <Section>Esfuerzo reciente</Section>
      {[['Carrera matinal', 'Hoy · 9,62 km · 5:25 /km', 3], ['Series en pista', 'Mié 16 dic · 8,70 km · 5:12 /km', 5], ['Rodaje suave', 'Lun 14 dic · 6,30 km · 5:48 /km', 2]].map(([a, b, e]) => <Card key={a as string} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}><View style={{ flex: 1 }}><Txt bold>{a}</Txt><Txt muted size={12}>{b}</Txt></View><View style={{ flexDirection: 'row', gap: 3, alignItems: 'flex-end' }}>{[0, 1, 2, 3, 4].map((k) => <View key={k} style={{ width: 5, height: 6 + k * 3, borderRadius: 2, backgroundColor: k < (e as number) ? t.accent : t.border }} />)}</View></Card>)}
    </Screen>
  );
}
