import React from 'react';
import { FixedSizeList as List } from 'react-window';

export function VirtualizedList<T>({ items, itemHeight, height, render }: { items: T[]; itemHeight: number; height: number; render: (item: T, index: number) => React.ReactNode }){
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      {render(items[index], index)}
    </div>
  );
  const itemCount = Math.min(items.length, 50);
  return (
    <List height={height} itemCount={itemCount} itemSize={itemHeight} width={'100%'}>
      {Row as any}
    </List>
  );
}
