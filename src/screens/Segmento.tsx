import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { MapCard } from '../Avatar';
import { SEGMENTO } from '../data';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Card, Circle, H, Hdr, Screen, Txt, ff } from '../ui';

export default function Segmento({ navigation }: any) {
  const { t } = useApp();
  const [fav, setFav] = useState(false);
  return (
    <Screen>
      <Hdr nav={navigation} title="Segmento" center right={<Circle onPress={() => setFav(!fav)}><Text style={{ color: fav ? t.accent : t.text, fontSize: 18 }}>{fav ? '★' : '☆'}</Text></Circle>} />
      <MapCard h={150} kind="run" avatarSize={40} radius={14} />
      <Text style={{ color: t.text, fontSize: 24, ...H }}>Cuesta del Mirador</Text>
      <View style={{ flexDirection: 'row' }}>{[['Distancia', '650 m'], ['Desnivel', '+32 m'], ['Pendiente', '4,9 %'], ['Tu mejor', '2:41']].map(([l, v]) => <View key={l} style={{ flex: 1 }}><Txt muted size={11}>{l}</Txt><Text style={{ color: t.text, fontSize: 17, ...H }}>{v}</Text></View>)}</View>
      <View style={{ backgroundColor: t.accentSoft, borderRadius: 12, padding: 12 }}><Text style={{ color: t.accentText, fontFamily: ff('600') }}>Récord personal: 6 s menos que tu anterior</Text></View>
      <View style={{ flexDirection: 'row', gap: 8 }}>{['Todos', 'Amigos', 'Este año'].map((c, i) => <View key={c} style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, justifyContent: 'center', backgroundColor: i === 0 ? (t.dark ? '#F5F5F5' : '#0A0A0A') : t.card, borderWidth: 1, borderColor: t.border }}><Text style={{ color: i === 0 ? (t.dark ? '#0A0A0A' : '#fff') : t.text, fontSize: 13, fontFamily: ff('600') }}>{c}</Text></View>)}</View>
      {SEGMENTO.map(([n, ini, name, time], i) => { const me = name === 'Tú'; return (
        <View key={name}>
          {i === 3 ? <Txt muted style={{ textAlign: 'center' }}>···</Txt> : null}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 12, backgroundColor: me ? t.accentSoft : 'transparent', borderWidth: me ? 1 : 0, borderColor: t.accent }}>
            <Txt bold style={{ width: 24 }} color={n <= 3 ? t.accent : undefined}>{n}</Txt>
            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: me ? t.accent : t.border, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 10, color: me ? t.onAccent : t.text, fontFamily: ff('700') }}>{ini}</Text></View>
            <Txt bold style={{ flex: 1 }}>{name}</Txt><Txt bold>{time}</Txt>
          </View>
        </View>); })}
      <Txt muted size={12} style={{ textAlign: 'center' }}>Puesto 14 de 312 corredores</Txt>
    </Screen>
  );
}
