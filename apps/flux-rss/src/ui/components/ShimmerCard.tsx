import React from 'react';

export function ShimmerCard(){
  return (
    <div className="skeleton">
      <div className="shimmer" />
      <div className="shimmer-line" style={{ width: '80%' }} />
      <div className="shimmer-line" style={{ width: '95%' }} />
      <div className="shimmer-line" style={{ width: '60%' }} />
    </div>
  );
}
