import React from 'react';
import { Text, View } from 'react-native';
import { DEVICES, DEVICES_ADD } from '../data';
import { useApp } from '../theme';
import { Btn, Card, Hdr, Label, Row, Screen, Switch, Txt, ff } from '../ui';
import { Icon } from '../icons';

export default function Dispositivos({ navigation }: any) {
  const { t, s, set } = useApp();
  const conn = DEVICES.filter((d) => s.devices.includes(d[0]));
  const add = DEVICES_ADD;
  const hr = s.devices.length > 0;
  const [hrOn, setHrOn] = React.useState(true);
  return (
    <Screen>
      <Hdr nav={navigation} title="Dispositivos" center />
      <Label>Conectados</Label>
      <Card style={{ paddingVertical: 4 }}>
        {conn.length === 0 ? <Txt muted style={{ padding: 12 }}>No hay dispositivos conectados.</Txt> : null}
        {conn.map((d, i) => <Row key={d[0]} title={d[0]} sub={d[1]} last={i === conn.length - 1} right={<Btn label="Conectado" kind="ghost" onPress={() => set({ devices: s.devices.filter((x) => x !== d[0]) })} style={{ height: 30, paddingHorizontal: 10 }} />} />)}
      </Card>
      <Label>Al grabar</Label>
      <Card style={{ paddingVertical: 2 }}><Row title="Frecuencia cardíaca al grabar" sub="Pulsaciones y zona en la pantalla" right={<Switch on={hrOn && hr} onChange={setHrOn} />} last /></Card>
      <Label>Añadir dispositivo</Label>
      <Card style={{ paddingVertical: 4 }}>
        {add.map((d, i) => { const on = s.devices.includes(d[0]); return <Row key={d[0]} title={d[0]} sub={d[1]} last={i === add.length - 1} right={<Btn label={on ? 'Conectado' : 'Conectar'} kind={on ? 'ghost' : 'primary'} onPress={() => set({ devices: on ? s.devices.filter((x) => x !== d[0]) : [...s.devices, d[0]] })} style={{ height: 36, paddingHorizontal: 14 }} />} />; })}
      </Card>
    </Screen>
  );
}
