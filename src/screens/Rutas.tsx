import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { MapThumb } from '../Avatar';
import { RUTAS2 } from '../data';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Btn, Card, H, Input, Screen, SegTabs, Sheet, Txt, ff } from '../ui';

export default function Rutas() {
  const { t, s, set } = useApp();
  const [tab, setTab] = useState<'Guardadas' | 'Cerca de ti' | 'Creadas'>('Guardadas');
  const [mine, setMine] = useState<any[]>([]); const [open, setOpen] = useState(false); const [name, setName] = useState(''); const [km, setKm] = useState('6');
  const all = [...RUTAS2, ...mine];
  const list = all.filter((r) => r.tab === tab);
  const off = (n: string) => s.offline.includes(n);
  const toggle = (n: string) => set({ offline: off(n) ? s.offline.filter((x) => x !== n) : [...s.offline, n] });
  const mbOff = all.filter((r) => off(r.n)).reduce((a, r) => a + r.mb, 0);
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: t.text, fontSize: 28, ...H }}>Rutas</Text>
          <Pressable onPress={() => setOpen(true)} style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: t.accent, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Text style={{ color: t.onAccent, fontSize: 18, lineHeight: 20 }}>+</Text><Text style={{ color: t.onAccent, fontFamily: ff('700') }}>Crear ruta</Text></Pressable>
        </View>
        <SegTabs options={[['Guardadas', 'Guardadas'], ['Cerca de ti', 'Cerca de ti'], ['Creadas', 'Creadas']]} value={tab} onChange={setTab} />
        <Card style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 }}><Txt muted size={13}>{s.offline.length} rutas listas sin cobertura</Txt><Txt muted size={13}>{mbOff} MB de 2 GB</Txt></Card>
        {list.length === 0 ? <Txt muted>Aún no hay rutas aquí.</Txt> : null}
        {list.map((r) => (
          <Card key={r.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
            <MapThumb w={96} h={86} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt bold size={16}>{r.n}</Txt><Txt muted size={13}>{r.d}</Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                <Txt muted size={12}>{r.mb} MB</Txt>
                <Pressable onPress={() => toggle(r.n)} style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: off(r.n) ? (t.dark ? '#F5F5F5' : '#0A0A0A') : 'transparent', borderWidth: 1, borderColor: t.border }}>
                  <Icon name={off(r.n) ? 'chevron' : 'routes'} size={14} color={off(r.n) ? (t.dark ? '#0A0A0A' : '#fff') : t.text} />
                  <Text style={{ fontSize: 13, fontFamily: ff('600'), color: off(r.n) ? (t.dark ? '#0A0A0A' : '#fff') : t.text }}>{off(r.n) ? 'Sin conexión' : 'Descargar'}</Text>
                </Pressable>
              </View>
            </View>
          </Card>
        ))}
      </Screen>
      <Sheet visible={open} onClose={() => setOpen(false)} title="Crear ruta">
        <Input label="Nombre" value={name} onChangeText={setName} autoCapitalize="sentences" />
        <Input label="Distancia (km)" value={km} onChangeText={setKm} keyboardType="numeric" />
        <Btn label="Guardar ruta" onPress={() => { setMine([...mine, { id: 'm' + mine.length, n: name || 'Mi ruta', d: km + ' km · +0 m · asfalto', mb: 9, tab: 'Creadas' }]); setName(''); setOpen(false); setTab('Creadas'); }} />
      </Sheet>
    </View>
  );
}
