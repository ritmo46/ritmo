import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { MapCard } from '../Avatar';
import { RealMap } from '../RealMap';
import { PARCIALES } from '../data';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Image, ScrollView } from 'react-native';
import { pickPhoto } from '../photo';
import { Bar, Btn, Chip, Circle, H, Hdr, Input, Screen, Sheet, Txt, ff } from '../ui';

export default function Resumen({ navigation, route }: any) {
  const { t, s: st, set } = useApp();
  const a = route.params.a;
  const [title, setTitle] = useState(a.title); const [eff, setEff] = useState(a.eff || 'Normal');
  const [edit, setEdit] = useState(false); const [share, setShare] = useState(false); const [msg, setMsg] = useState(''); const [saved, setSaved] = useState(false);
  const key = a.title + '|' + a.when; const photos: string[] = st.runPhotos[key] || [];
  const addPhoto = async () => { const u = await pickPhoto(); if (u) set({ runPhotos: { ...st.runPhotos, [key]: [...photos, u] } }); };
  const delPhoto = (i: number) => set({ runPhotos: { ...st.runPhotos, [key]: photos.filter((_, j) => j !== i) } });
  const km = String(a.km).replace('.', ',');
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <Hdr nav={navigation} title="Resumen" center right={<Circle onPress={() => setShare(true)}><Icon name="chevron" size={18} color={t.text} /></Circle>} />
        <Txt muted size={13}>{a.when} · {title} · Esfuerzo: {eff}</Txt>
        {a.route ? <RealMap points={a.route} h={230} kind={a.kind} avatarSize={50} /> : <MapCard h={190} kind={a.kind} avatarSize={50} />}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: t.text, fontSize: 18, ...H }}>Fotos</Text><Pressable onPress={addPhoto}><Text style={{ color: t.accentText, fontSize: 13, fontFamily: ff('600') }}>+ Añadir foto</Text></Pressable></View>
        {photos.length ? <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>{photos.map((u, i) => <Pressable key={u + i} onLongPress={() => delPhoto(i)} onPress={() => delPhoto(i)}><Image source={{ uri: u }} style={{ width: 120, height: 120, borderRadius: 14 }} /><View style={{ position: 'absolute', top: 6, right: 6, backgroundColor: '#000A', borderRadius: 10, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 12 }}>✕</Text></View></Pressable>)}</ScrollView> : <Pressable onPress={addPhoto} style={{ height: 80, borderRadius: 14, borderWidth: 1, borderStyle: 'dashed', borderColor: t.border, alignItems: 'center', justifyContent: 'center' }}><Txt muted size={13}>Toca para subir una foto de tu carrera</Txt></Pressable>}
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1 }}><Txt muted size={12}>Distancia</Txt><Text style={{ color: t.text, fontSize: 32, ...H }}>{km}<Text style={{ fontSize: 14 }}> km</Text></Text></View>
          <View style={{ flex: 1 }}><Txt muted size={12}>Tiempo</Txt><Text style={{ color: t.text, fontSize: 32, ...H }}>{a.time}</Text></View>
          <View style={{ flex: 1 }}><Txt muted size={12}>Ritmo</Txt><Text style={{ color: t.text, fontSize: 32, ...H }}>{String(a.pace).replace(' /km', '')}</Text></View>
        </View>
        <View style={{ height: 1, backgroundColor: t.border }} />
        <View style={{ flexDirection: 'row' }}>{[['Desnivel', (a.uploaded || a.route) ? '—' : '+48', (a.uploaded || a.route) ? '' : 'm'], ['FC media', (a.uploaded || a.route) ? '—' : '152', (a.uploaded || a.route) ? '' : 'ppm'], ['Cadencia', (a.uploaded || a.route) ? '—' : '172', (a.uploaded || a.route) ? '' : 'ppm']].map(([l, v, u]) => <View key={l} style={{ flex: 1 }}><Txt muted size={12}>{l}</Txt><Text style={{ color: t.text, fontSize: 18, ...H }}>{v} <Text style={{ fontSize: 11, color: t.muted }}>{u}</Text></Text></View>)}</View>
        <View style={{ height: 1, backgroundColor: t.border }} />
        {(a.uploaded || a.route) ? null : <>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: t.text, fontSize: 18, ...H }}>Parciales</Text><Txt muted size={11}>min/km · más rápido en rojo</Txt></View>
        {PARCIALES.map(([n, p, w], i) => <View key={String(n)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Txt muted size={12} style={{ width: 28 }}>{n}</Txt><View style={{ flex: 1 }}><Bar pct={w} h={9} color={i === PARCIALES.length - 1 ? t.accent : t.dark ? '#F5F5F5' : '#0A0A0A'} /></View><Txt bold size={13} color={i === PARCIALES.length - 1 ? t.accent : undefined}>{p}</Txt></View>)}
        <Txt muted size={12}>Segunda mitad más rápida: salida controlada y final fuerte.</Txt>
        <Pressable onPress={() => navigation.navigate('Segmento')} style={{ backgroundColor: t.accentSoft, borderRadius: 14, padding: 14, flexDirection: 'row', justifyContent: 'space-between' }}><Text style={{ color: t.accentText, fontFamily: ff('600') }}>1 récord en segmentos: Cuesta del Mirador</Text><Icon name="chevron" size={16} color={t.accentText} /></Pressable>
        </>}
        {msg ? <Txt color="#22C55E">{msg}</Txt> : null}
        <View style={{ flexDirection: 'row', gap: 10 }}><Btn kind="ghost" label="Editar" onPress={() => setEdit(true)} style={{ flex: 1 }} /><Btn label={saved ? 'Guardada ✓' : 'Guardar carrera'} onPress={() => { setSaved(true); setMsg('Carrera guardada en tu historial'); }} style={{ flex: 2 }} /></View>
      </Screen>
      <Sheet visible={edit} onClose={() => setEdit(false)} title="Editar actividad">
        <Input label="Título" value={title} onChangeText={setTitle} />
        <View style={{ flexDirection: 'row', gap: 8 }}>{['Fácil', 'Normal', 'Duro'].map((e) => <Chip key={e} label={e} on={eff === e} onPress={() => setEff(e)} />)}</View>
        <Btn label="Guardar" onPress={() => setEdit(false)} />
      </Sheet>
      <Sheet visible={share} onClose={() => setShare(false)} title="Compartir">
        {['Copiar enlace', 'Instagram', 'WhatsApp', 'Guardar imagen'].map((x) => <Btn key={x} kind="ghost" label={x} onPress={() => { setShare(false); setMsg(x === 'Copiar enlace' ? 'Enlace copiado' : 'Listo: ' + x); }} />)}
      </Sheet>
    </View>
  );
}
