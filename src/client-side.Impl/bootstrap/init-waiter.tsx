import type { ReactNode } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { InitAppBackground } from './init-app-background';


export type InitWaiterProps = {
  children?: ReactNode;
  loadingLabel?: string;
};

export function InitWaiter(props: InitWaiterProps) {
  return (
    <InitAppBackground
      slot={
        <>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>
            {props.loadingLabel ?? 'Loading...'}
          </Text>
        </>
      }
    />
  );
}
