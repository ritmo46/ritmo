import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ZAPAS0 } from '../data';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Bar, Btn, Card, Chip, Circle, H, Hdr, Input, Screen, Sheet, Txt, ff } from '../ui';

type Z = { id: string; n: string; km: number; life: number; surface: string; def: boolean; runs: number };
const SEED: Z[] = [{ id: 'z1', n: 'Entrenos diarios', km: 412, life: 700, surface: 'Asfalto', def: true, runs: 38 }, { id: 'z2', n: 'Series y competición', km: 598, life: 700, surface: 'Pista y asfalto', def: false, runs: 21 }, { id: 'z3', n: 'Montaña', km: 128, life: 600, surface: 'Tierra', def: false, runs: 9 }];
export default function Zapatillas({ navigation }: any) {
  const { t } = useApp();
  const [z, setZ] = useState<Z[]>(SEED); const [open, setOpen] = useState(false); const [n, setN] = useState(''); const [surf, setSurf] = useState('Asfalto'); const [life, setLife] = useState(700); const [retired, setRetired] = useState(2);
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Hdr nav={navigation} title="Zapatillas" center right={<Pressable onPress={() => setOpen(true)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: t.onAccent, fontSize: 24 }}>+</Text></Pressable>} />
        <Txt muted size={14}>Cada carrera suma kilómetros a las zapatillas elegidas. Te avisamos al llegar al 80 % de su vida útil.</Txt>
        {z.map((x) => { const w = (x.km / x.life) * 100; const hi = w >= 80; return (
          <Card key={x.id} style={{ gap: 10, borderColor: hi ? t.accent : t.border }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 52, height: 52, borderRadius: 12, backgroundColor: t.dark ? '#000' : '#E5E5E5', alignItems: 'center', justifyContent: 'center' }}><Icon name="run" size={26} color={hi ? t.accent : t.text} /></View>
              <View style={{ flex: 1 }}><Txt bold size={16}>{x.n}</Txt><Txt muted size={13}>{x.surface} · {x.runs} salidas</Txt></View>
              {x.def ? <View style={{ backgroundColor: t.dark ? '#F5F5F5' : '#0A0A0A', borderRadius: 12, paddingHorizontal: 10, height: 24, justifyContent: 'center' }}><Text style={{ color: t.dark ? '#0A0A0A' : '#fff', fontSize: 11, fontFamily: ff('700') }}>Por defecto</Text></View> : <Chip label="Usar" onPress={() => setZ(z.map((q) => ({ ...q, def: q.id === x.id })))} />}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}><Text style={{ color: t.text, fontSize: 28, ...H }}>{x.km} km</Text><Txt muted size={13}>de {x.life} km · {Math.round(w)} %</Txt></View>
            <Bar pct={w} h={9} color={hi ? t.accent : t.dark ? '#F5F5F5' : '#0A0A0A'} />
            {hi ? <View style={{ backgroundColor: t.accentSoft, borderRadius: 10, padding: 10 }}><Text style={{ color: t.accentText, fontSize: 13, fontFamily: ff('600') }}>Quedan {x.life - x.km} km: cámbialas pronto</Text></View> : null}
            <Pressable onPress={() => { setZ(z.filter((q) => q.id !== x.id)); setRetired(retired + 1); }}><Txt muted size={12} style={{ textDecorationLine: 'underline' }}>Retirar zapatillas</Txt></Pressable>
          </Card>); })}
        <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Txt bold>Zapatillas retiradas</Txt><Txt muted>{retired}</Txt></Card>
      </Screen>
      <Sheet visible={open} onClose={() => setOpen(false)} title="Nuevas zapatillas">
        <Input label="Nombre" value={n} onChangeText={setN} autoCapitalize="words" />
        <View style={{ flexDirection: 'row', gap: 8 }}>{['Asfalto', 'Tierra', 'Pista'].map((s) => <Chip key={s} label={s} on={surf === s} onPress={() => setSurf(s)} />)}</View>
        <View style={{ flexDirection: 'row', gap: 8 }}>{[600, 700, 800].map((l) => <Chip key={l} label={`${l} km`} on={life === l} onPress={() => setLife(l)} />)}</View>
        <Btn label="Guardar" onPress={() => { setZ([...z, { id: 'n' + z.length + n, n: n || 'Zapatillas nuevas', km: 0, life, surface: surf, def: false, runs: 0 }]); setN(''); setOpen(false); }} />
      </Sheet>
    </View>
  );
}
