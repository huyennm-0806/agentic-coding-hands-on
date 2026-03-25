import React from 'react';
import Image from 'next/image';

export default function KeyVisualBackground(): React.ReactElement {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
      {/* Key visual background — C_Keyvisual artwork (1441×1022 Figma render) */}
      <Image
        src="/assets/login/images/keyvisual-bg.jpg"
        alt=""
        fill
        priority
        style={{ objectFit: 'cover', objectPosition: 'center top' }}
      />

      {/* Rectangle 57 — left horizontal gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)',
        }}
      />

      {/* Cover — bottom vertical gradient overlay (starts 138px from top per Figma) */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: '138px',
          background:
            'linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)',
        }}
      />
    </div>
  );
}
