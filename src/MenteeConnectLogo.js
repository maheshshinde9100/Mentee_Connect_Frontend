import React from 'react';
export default function MenteeConnectLogo({size='md',showText=true,className=''}) {
  const n={xs:22,sm:29,md:37,lg:52,xl:64}[size]||37;
  return <span className={'inline-flex items-center gap-2 font-semibold tracking-tight '+className}>
    <svg width={n} height={n} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M2 35 17 9l6 11 5-8 14 23h-9L22 16 11 35z" fill="currentColor"/>
      <path d="m15 35 7-12 7 12z" fill="#ffad67"/>
    </svg>
    {showText && <span style={{fontSize:Math.max(16,n*.5)}}>MenteeConnect</span>}
  </span>;
}
