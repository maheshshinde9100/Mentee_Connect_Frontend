import React from 'react';
export default function MenteeConnectLogo({size='md',showText=true,className=''}) {
  const n={xs:22,sm:29,md:37,lg:52,xl:64}[size]||37;
  return <span className={'inline-flex items-center gap-2 font-semibold tracking-tight '+className}>
    <svg width={n} height={n} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M4 36V8L22 26L40 8V36" stroke="currentColor" strokeWidth="6"/>
      <circle cx="22" cy="9" r="5" fill="#df6b38"/>
    </svg>
    {showText && <span style={{fontSize:Math.max(16,n*.5)}}>MenteeConnect</span>}
  </span>;
}
