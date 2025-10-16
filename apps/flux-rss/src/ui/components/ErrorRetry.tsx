import React from 'react';
import { t } from '../../val/i18n';

export function ErrorRetry({ onRetry }: { onRetry: () => void }){
  return (
    <div style={{ textAlign:'center', marginTop: 12 }}>
      <div>{t('offline.message')}</div>
      <button className="retry" onClick={onRetry}>{t('actions.retry')}</button>
    </div>
  );
}
