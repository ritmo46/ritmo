import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Runner } from '../Avatar';
import { Image } from 'react-native';
import { CLUBES } from '../data';
import { Icon } from '../icons';
import { useApp } from '../theme';
import { Btn, Card, Circle, H, PlusChip, Row, Screen, Sheet, Switch, Txt, ff, Section } from '../ui';

export default function Perfil({ navigation }: any) {
  const { t, s, set } = useApp();
  const [explore, setExplore] = useState(false); const [priv, setPriv] = useState(false); const [club, setClub] = useState<string | null>(null);
  const mine = CLUBES.filter((c) => s.clubs.includes(c.n));
  const pv = s.priv;
  return (
    <View style={{ flex: 1 }}>
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Circle onPress={() => navigation.navigate('Ajustes')}><Icon name="gear" size={20} color={t.text} /></Circle>
          <Circle onPress={() => navigation.navigate('Retos')}><Icon name="flag" size={20} color={t.text} /></Circle>
          <Circle onPress={() => navigation.navigate('Tiempo')}><Icon name="run" size={20} color={t.text} /></Circle>
          <Text style={{ color: t.text, fontSize: 28, ...H }}>Perfil</Text>
        </View>
        <Card style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: t.accent, backgroundColor: t.accentSoft, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>{s.photo ? <Image source={{ uri: s.photo }} style={{ width: 80, height: 80 }} /> : <Runner size={66} />}</View>
            <View style={{ flex: 1, gap: 2 }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Text style={{ color: t.text, fontSize: 22, ...H }}>{s.name} Rivera</Text>{s.plus ? <PlusChip /> : null}</View><Txt muted size={13}>@{s.name.toLowerCase()}rivera · Madrid</Txt></View>
          </View>
          <Btn kind="ghost" label="Editar avatar y perfil" onPress={() => navigation.navigate('Avatar')} style={{ height: 44 }} />
        </Card>
        <View style={{ flexDirection: 'row' }}>{[['128', 'carreras'], ['1.204', 'km totales'], ['86', 'seguidores'], ['74', 'siguiendo']].map(([v, l]) => <View key={l} style={{ flex: 1, alignItems: 'center' }}><Text style={{ color: t.text, fontSize: 18, ...H }}>{v}</Text><Txt muted size={11}>{l}</Txt></View>)}</View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Section>Mis clubes</Section><Pressable onPress={() => setExplore(true)}><Text style={{ color: t.accentText, fontSize: 13, fontFamily: ff('600') }}>Explorar clubes</Text></Pressable></View>
        <Card style={{ paddingVertical: 4 }}>
          {mine.length === 0 ? <Txt muted style={{ padding: 12 }}>No estás en ningún club.</Txt> : null}
          {mine.map((c, i) => <Pressable key={c.n} onPress={() => setClub(c.n)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: i < mine.length - 1 ? 1 : 0, borderBottomColor: t.border }}><View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: i ? t.card : t.accent, borderWidth: i ? 1 : 0, borderColor: t.border, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: i ? t.text : t.onAccent, fontFamily: ff('700') }}>{c.ini}</Text></View><View style={{ flex: 1 }}><Txt bold>{c.n}</Txt><Txt muted size={12}>{c.info}</Txt></View><Icon name="chevron" size={18} color={t.muted} /></Pressable>)}
        </Card>
        <Card style={{ paddingVertical: 2 }}>
          <Row title="Subir actividad" right={<><Txt color={t.accentText} size={13}>{s.uploads.length ? s.uploads.length + ' subidas' : 'GPX o manual'}</Txt><Icon name="chevron" size={18} color={t.muted} /></>} onPress={() => navigation.navigate('Subir')} />
          <Row title="Dispositivos" right={<><Txt color={t.accentText} size={13}>{s.devices.length} conectados</Txt><Icon name="chevron" size={18} color={t.muted} /></>} onPress={() => navigation.navigate('Dispositivos')} />
          <Row title="Zapatillas" right={<><Txt color={t.accentText} size={13}>1 por cambiar</Txt><Icon name="chevron" size={18} color={t.muted} /></>} onPress={() => navigation.navigate('Zapatillas')} />
          <Row title="Privacidad y unidades" right={<><Txt muted size={13}>{s.units}</Txt><Icon name="chevron" size={18} color={t.muted} /></>} onPress={() => setPriv(true)} last />
        </Card>
      </Screen>
      <Sheet visible={explore} onClose={() => setExplore(false)} title="Clubes">
        {CLUBES.map((c) => { const j = s.clubs.includes(c.n); return <Row key={c.n} title={c.n} sub={c.info} right={<Btn label={j ? 'Unido' : 'Unirme'} kind={j ? 'ghost' : 'primary'} onPress={() => set({ clubs: j ? s.clubs.filter((x) => x !== c.n) : [...s.clubs, c.n] })} style={{ height: 36, paddingHorizontal: 14 }} />} />; })}
      </Sheet>
      <Sheet visible={!!club} onClose={() => setClub(null)} title={club ?? ''}>
        <Txt muted>Club de corredores. Entrenamientos grupales los sábados a las 9:00 en el parque.</Txt>
        <Btn kind="ghost" label="Salir del club" onPress={() => { set({ clubs: s.clubs.filter((x) => x !== club) }); setClub(null); }} />
      </Sheet>
      <Sheet visible={priv} onClose={() => setPriv(false)} title="Privacidad">
        <Row title="Perfil privado" right={<Switch on={pv.profile} onChange={(v) => set({ priv: { ...pv, profile: v } })} />} />
        <Row title="Ocultar inicio y final" sub="Protege tu casa en el mapa" right={<Switch on={pv.hide} onChange={(v) => set({ priv: { ...pv, hide: v } })} />} />
        <Row title="Aparecer en rankings" right={<Switch on={pv.rank} onChange={(v) => set({ priv: { ...pv, rank: v } })} />} last />
      </Sheet>
    </View>
  );
}
