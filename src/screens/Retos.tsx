import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { MISRETOS, RANK_AMIGOS, RANK_CLUB } from '../data';
import { useApp } from '../theme';
import { Bar, Card, Chip, H, Hdr, Screen, SegTabs, Txt, ff } from '../ui';

export default function Retos({ navigation }: any) {
  const { t } = useApp();
  const [tab, setTab] = useState<'Amigos' | 'Club'>('Amigos'); const [f, setF] = useState<'Todos' | 'En curso' | 'Completados'>('Todos');
  const rank = tab === 'Amigos' ? RANK_AMIGOS : RANK_CLUB;
  const list = MISRETOS.filter((r) => f === 'Todos' || (f === 'En curso' ? r.st === 'En curso' : r.st === 'Completado'));
  const cur = MISRETOS.filter((r) => r.st === 'En curso').length, done = MISRETOS.length - cur;
  return (
    <Screen>
      <Hdr nav={navigation} title="Retos" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: t.text, fontSize: 17, ...H }}>Clasificación semanal</Text><View style={{ width: 150 }}><SegTabs options={[['Amigos', 'Amigos'], ['Club', 'Club']]} value={tab} onChange={setTab} /></View></View>
      <Card style={{ paddingVertical: 4 }}>
        {rank.map(([n, ini, sa, km], i) => { const me = n === 'Tú'; return (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: me ? 10 : 0, marginHorizontal: me ? -10 : 0, borderRadius: 12, backgroundColor: me ? t.accentSoft : 'transparent' }}>
            <Txt bold style={{ width: 16 }} color={me ? t.accentText : undefined}>{i + 1}</Txt>
            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: me ? t.accent : t.border, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 11, color: me ? t.onAccent : t.text, fontFamily: ff('700') }}>{ini}</Text></View>
            <View style={{ flex: 1 }}><Txt bold>{n}</Txt><Txt muted size={12}>{sa}</Txt></View><Txt bold>{km}</Txt>
          </View>); })}
      </Card>
      <Card style={{ gap: 8 }}><Txt muted size={12}>Reto de diciembre · 5 días restantes</Txt><Text style={{ color: t.text, fontSize: 22, ...H }}>100 km en diciembre</Text><Bar pct={84.6} h={10} /><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Txt muted size={13}>84,6 de 100 km</Txt><Txt bold size={13} color={t.accent}>Faltan 15,4 km</Txt></View></Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: t.text, fontSize: 17, ...H }}>Mis retos de diciembre</Text><Txt muted size={12}>{done} de {MISRETOS.length} completados</Txt></View>
      <View style={{ flexDirection: 'row', gap: 8 }}>{([['Todos', `Todos ${MISRETOS.length}`], ['En curso', `En curso ${cur}`], ['Completados', `Completados ${done}`]] as const).map(([k, l]) => <Chip key={k} label={l} on={f === k} onPress={() => setF(k)} />)}</View>
      {list.map((r) => (
        <Card key={r.id} style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Txt bold>{r.t}</Txt><View style={{ backgroundColor: r.st === 'Completado' ? t.accentSoft : t.border, borderRadius: 10, paddingHorizontal: 8, height: 20, justifyContent: 'center' }}><Text style={{ fontSize: 11, color: r.st === 'Completado' ? t.accentText : t.muted, fontFamily: ff('600') }}>{r.st === 'Completado' ? 'Completado' : 'En curso'}</Text></View></View>
          <Txt muted size={13}>{r.d}</Txt><Bar pct={(r.done / r.goal) * 100} h={6} /><Txt muted size={12} style={{ textAlign: 'right' }}>{String(r.done).replace('.', ',')} / {r.goal} {r.u}</Txt>
        </Card>
      ))}
    </Screen>
  );
}
