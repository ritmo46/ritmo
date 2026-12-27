import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { MapCard } from '../Avatar';
import { PLAN_DIAS } from '../data';
import { useApp } from '../theme';
import { Bar, Btn, Card, H, Hdr, PlusChip, Screen, Txt, ff } from '../ui';

export default function Plan({ navigation }: any) {
  const { t, s } = useApp();
  const [sel, setSel] = useState(1); const [chosen, setChosen] = useState(false);
  const day = PLAN_DIAS[sel];
  return (
    <Screen>
      <Hdr nav={navigation} title="Plan de entrenamiento" right={<PlusChip />} />
      <Card style={{ gap: 8 }}><Text style={{ color: t.text, fontSize: 20, ...H }}>Media maratón · 10 semanas</Text><Txt muted size={13}>Objetivo 1:55:00 · carrera el 14 de marzo</Txt><Bar pct={30} h={8} /><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Txt bold size={12}>Semana 3 de 10</Txt><Txt muted size={12}>Vas al día</Txt></View></Card>
      <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {PLAN_DIAS.map(([l, n, k, st], i) => <Pressable key={l} onPress={() => setSel(i)} style={{ alignItems: 'center', gap: 6 }}><Txt muted size={11}>{l}</Txt><View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: i === sel ? t.accent : st === 'ok' ? (t.dark ? '#F5F5F5' : '#0A0A0A') : 'transparent', borderWidth: i === sel || st === 'ok' ? 0 : 1, borderColor: n === 'Libre' ? t.border : t.accent }}><Text style={{ fontSize: 12, fontFamily: ff('700'), color: i === sel ? t.onAccent : st === 'ok' ? (t.dark ? '#0A0A0A' : '#fff') : t.text }}>{st === 'ok' ? '✓' : k}</Text></View><Txt muted size={10}>{i === sel ? 'Hoy' : n === 'Libre' ? 'Libre' : n}</Txt></Pressable>)}
      </Card>
      <Card style={{ gap: 8 }}>
        <Txt muted size={12}>{day[0] === 'M' ? 'Hoy · martes' : 'Día seleccionado'}</Txt>
        <Text style={{ color: t.text, fontSize: 24, ...H }}>{day[1] === 'Libre' ? 'Descanso' : `${day[1]} · ${day[2] || '—'}`}</Text>
        {day[1] !== 'Libre' ? <><View style={{ flexDirection: 'row', gap: 24 }}><View><Txt muted size={12}>Duración</Txt><Txt bold>≈ 50 min</Txt></View><View><Txt muted size={12}>Ritmo</Txt><Txt bold>5:40 → 5:05 /km</Txt></View></View><Bar pct={85} h={8} /><Btn label="Empezar con entrenador de voz" onPress={() => { if (s.voice) Speech.speak('Empezamos el entrenamiento. Calienta durante diez minutos.', { language: 'es-ES', pitch: s.gender === 'f' ? 1.15 : 0.75 }); navigation.navigate('Main', { screen: 'Grabar' }); }} /></> : <Txt muted>Hoy toca descansar y recuperar.</Txt>}
      </Card>
      <Card style={{ gap: 10 }}><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: t.text, fontSize: 17, ...H }}>Rutas sugeridas</Text><Txt muted size={12}>Cerca de ti</Txt></View><MapCard h={130} kind="run" avatarSize={36} radius={14} /><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><View><Txt bold>Ruta del Río</Txt><Txt muted size={12}>9,2 km · +35 m · asfalto y tierra</Txt></View><Btn label={chosen ? 'Elegida ✓' : 'Elegir'} kind={chosen ? 'ghost' : 'primary'} onPress={() => setChosen(!chosen)} style={{ height: 40 }} /></View></Card>
    </Screen>
  );
}
