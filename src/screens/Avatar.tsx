import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { pickPhoto } from '../photo';
import { Bike, Runner } from '../Avatar';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Btn, Card, Hdr, Label, Screen, Txt, ff } from '../ui';

const PIEL = ['#FFDDB5', '#F0C38E', '#E6B08C', '#C68642', '#8D5524', '#5C3A1E'];
const GORRA = ['#E5192B', '#F5F5F5', '#0A0A0A', '#FF4D5E', '#2563EB', '#FACC15'];
const CAM = ['#F5F5F5', '#0A0A0A', '#E5192B', '#555555', '#2563EB', '#FACC15'];
export default function AvatarScreen({ navigation }: any) {
  const { t, s, set } = useApp();
  const Pal = ({ title, list, cur, k }: { title: string; list: string[]; cur: string; k: 'skin' | 'cap' | 'shirt' }) => (
    <View style={{ gap: 8 }}><Label>{title}</Label><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>{list.map((c) => <Pressable key={c} onPress={() => set({ [k]: c } as any)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c, borderWidth: cur === c ? 3 : 1, borderColor: cur === c ? t.accent : t.border, alignItems: 'center', justifyContent: 'center' }}>{cur === c ? <Text style={{ color: c === '#F5F5F5' || c === '#FACC15' || c === '#FFDDB5' ? '#000' : '#fff', fontWeight: '700' }}>✓</Text> : null}</Pressable>)}</View></View>
  );
  const rnd = () => { const r = (a: string[]) => a[Math.floor(Math.random() * a.length)]; set({ skin: r(PIEL), cap: r(GORRA), shirt: r(CAM) }); };
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Hdr nav={navigation} title="Tu avatar" center />
        <Card style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', paddingVertical: 24 }}>
          <View style={{ alignItems: 'center', gap: 8 }}><Runner size={130} /><Txt muted size={12}>Corriendo</Txt></View>
          <View style={{ alignItems: 'center', gap: 8 }}><Bike size={110} /><Txt muted size={12}>En bici</Txt></View>
        </Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 6 }}>
          <View style={{ width: 72, height: 72, borderRadius: 36, overflow: 'hidden', borderWidth: 2, borderColor: t.accent, backgroundColor: t.accentSoft, alignItems: 'center', justifyContent: 'center' }}>{s.photo ? <Image source={{ uri: s.photo }} style={{ width: 72, height: 72 }} /> : <Runner size={60} />}</View>
          <View style={{ flex: 1, gap: 8 }}>
            <Btn kind="ghost" label={s.photo ? 'Cambiar foto de perfil' : 'Subir foto de perfil'} onPress={async () => { const u = await pickPhoto({ square: true }); if (u) set({ photo: u }); }} style={{ height: 42 }} />
            {s.photo ? <Btn kind="ghost" label="Quitar foto (usar avatar)" onPress={() => set({ photo: null })} style={{ height: 42 }} /> : null}
          </View>
        </View>
        <Pal title="Piel" list={PIEL} cur={s.skin} k="skin" />
        <Pal title="Gorra" list={GORRA} cur={s.cap} k="cap" />
        <Pal title="Camiseta" list={CAM} cur={s.shirt} k="shirt" />
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}><Btn kind="ghost" label="Aleatorio" onPress={rnd} style={{ flex: 1 }} /><Btn label="Guardar avatar" onPress={() => navigation.goBack()} style={{ flex: 2 }} /></View>
      </Screen>
    </View>
  );
}
