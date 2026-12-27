import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ini, MapCard } from '../Avatar';
import { Icon } from '../icons';
import { FEED, SEMANA } from '../data';
import { useApp } from '../theme';
import { Btn, Card, H, Screen, Sheet, Title, Txt } from '../ui';

const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
export default function Inicio({ navigation }: any) {
  const { t, s } = useApp();
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [bell, setBell] = useState(false); const [unread, setUnread] = useState(true);
  const tot = SEMANA.reduce((a, b) => a + b, 0);
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Title right={<Pressable onPress={() => setBell(true)} style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: t.border, backgroundColor: t.card, alignItems: 'center', justifyContent: 'center' }}><Icon name="bell" size={22} color={t.text} />{unread ? <View style={{ position: 'absolute', top: 10, right: 11, width: 9, height: 9, borderRadius: 5, backgroundColor: t.accent }} /> : null}</Pressable>}>Ritmo</Title>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View><Txt muted size={12}>Esta semana</Txt><Text style={{ color: t.text, fontSize: 28, ...H }}>{tot} km</Text></View>
            <View style={{ flexDirection: 'row', gap: 8 }}>{DIAS.map((d, i) => <View key={i} style={{ alignItems: 'center', gap: 4 }}><View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: SEMANA[i] ? t.accent : t.border }} /><Txt muted size={10}>{d}</Txt></View>)}</View>
          </View>
        </Card>
        {!s.plus ? <Card style={{ backgroundColor: t.accent, borderColor: t.accent }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={{ flex: 1 }}><Text style={{ color: t.onAccent, fontWeight: '700', fontSize: 16 }}>Prueba Plus gratis</Text><Text style={{ color: t.onAccent, opacity: 0.85, fontSize: 13 }}>Planes y análisis avanzado</Text></View><Btn label="Probar" onPress={() => navigation.navigate('Plus')} style={{ height: 40, backgroundColor: '#fff' }} textColor="#0A0A0A" /></View></Card> : null}
        {FEED.map((a) => (
          <Card key={a.id} onPress={() => navigation.navigate('Resumen', { a })} style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Ini text={a.ini} bg={t.accentSoft} color={t.accentText} />
              <View style={{ flex: 1 }}><Txt bold>{a.who}</Txt><Txt muted size={12}>{a.when} · {a.title}</Txt></View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Icon name={a.kind === 'run' ? 'run' : 'bike'} size={14} color={t.muted} /><Txt muted size={12}>{a.kind === 'run' ? 'Carrera' : 'Bici'}</Txt></View>
            </View>
            <MapCard h={170} kind={a.kind} avatarSize={44} radius={14} />
            <View style={{ flexDirection: 'row' }}>
              {[['Distancia', a.km.toString().replace('.', ',') + ' km'], [a.kind === 'run' ? 'Ritmo' : 'Velocidad', a.pace], ['Tiempo', a.time]].map(([l, v]) => <View key={l} style={{ flex: 1 }}><Txt muted size={12}>{l}</Txt><Txt bold size={15}>{v}</Txt></View>)}
              <Pressable onPress={() => setLiked({ ...liked, [a.id]: !liked[a.id] })} style={{ height: 36, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: liked[a.id] ? t.accent : t.border, justifyContent: 'center' }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="heart" size={16} color={liked[a.id] ? t.accent : t.text} fill={liked[a.id] ? t.accent : 'none'} /><Text style={{ color: liked[a.id] ? t.accent : t.text, fontWeight: '600' }}>{a.kudos + (liked[a.id] ? 1 : 0)}</Text></View></Pressable>
            </View>
          </Card>
        ))}
      </Screen>
      <Sheet visible={bell} onClose={() => { setBell(false); setUnread(false); }} title="Notificaciones">
        {['Lucía te dio kudos en "Rodaje suave"', 'Nuevo reto: 100 km en diciembre', 'Diego empezó a seguirte'].map((x) => <Txt key={x}>• {x}</Txt>)}
        <Btn label="Marcar todo como leído" onPress={() => { setBell(false); setUnread(false); }} />
      </Sheet>
    </View>
  );
}
