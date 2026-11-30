let serial = 0;
export function watchSVG(product, label = product.name) {
  const id = `watch-${serial++}`;
  const marks = Array.from({ length: 60 }, (_, i) => `<line x1="180" y1="${i % 5 ? 185 : 182}" x2="180" y2="${i % 5 ? 189 : 196}" transform="rotate(${i * 6} 180 280)" stroke="${product.accent}" stroke-width="${i % 5 ? 1 : 3}"/>`).join('');
  return `<svg class="watch-art" viewBox="0 0 360 560" role="img" aria-label="${label}"><defs>
    <linearGradient id="${id}-steel"><stop stop-color="#5e625f"/><stop offset=".18" stop-color="#e1e1d7"/><stop offset=".45" stop-color="#9b9f98"/><stop offset=".72" stop-color="#faf8e9"/><stop offset="1" stop-color="#717671"/></linearGradient>
    <linearGradient id="${id}-strap"><stop stop-color="#171e1a"/><stop offset=".18" stop-color="${product.strap}"/><stop offset=".8" stop-color="${product.strap}"/><stop offset="1" stop-color="#1c2420"/></linearGradient>
    <radialGradient id="${id}-dial" cx="35%" cy="25%"><stop stop-color="${product.dial}"/><stop offset="1" stop-color="${product.dial}" stop-opacity=".72"/></radialGradient>
    <pattern id="${id}-weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5M0 2h5M1 0v5M4 0v5" stroke="#000" stroke-opacity=".18" stroke-width=".7"/></pattern>
    <filter id="${id}-shadow" x="-50%" y="-30%" width="200%" height="180%"><feDropShadow dx="8" dy="18" stdDeviation="13" flood-color="#161d19" flood-opacity=".26"/></filter>
  </defs><g filter="url(#${id}-shadow)">
    <path d="M129 9Q180-2 231 9L237 200H123ZM123 361H237L229 545Q180 563 131 545Z" fill="url(#${id}-strap)"/>
    <path d="M129 9Q180-2 231 9L237 200H123ZM123 361H237L229 545Q180 563 131 545Z" fill="url(#${id}-weave)"/>
    <path d="M137 15l-6 159M223 15l6 159M132 387l8 148M228 387l-8 148" stroke="#fff" stroke-opacity=".22" stroke-dasharray="3 4" fill="none"/>
    <path d="M111 167l7-23h124l7 23v220l-9 27H120l-9-27" fill="url(#${id}-steel)"/>
    <rect x="286" y="265" width="18" height="29" rx="5" fill="url(#${id}-steel)"/>
    <circle cx="180" cy="280" r="115" fill="url(#${id}-steel)"/>
    <circle cx="180" cy="280" r="105" fill="#333d38"/>
    <circle cx="180" cy="280" r="100" fill="url(#${id}-dial)" stroke="${product.accent}" stroke-width="2"/>
    ${marks}<text x="180" y="237" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" letter-spacing="3" fill="${product.accent}">MOMENT</text>
    <text x="180" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" letter-spacing="2" fill="${product.accent}">MAKE IT YOURS</text>
    <rect x="240" y="273" width="17" height="14" rx="1" fill="#e9e4d2"/><text x="248" y="283" font-family="Arial" text-anchor="middle" font-size="9" fill="#293834">24</text>
    <path d="M180 288l-49-49 5-5 50 47zM175 284l62-72 5 4-59 74z" fill="#eee8cf" stroke="#788478" stroke-width=".7"/>
    <path d="M180 299v-94" stroke="#e28d60" stroke-width="1.5" transform="rotate(159 180 280)"/>
    <circle cx="180" cy="280" r="5" fill="#e7e3cd"/><circle cx="180" cy="280" r="2" fill="#646b60"/>
    <path d="M108 217a95 95 0 0 1 126-17" stroke="#fff" opacity=".09" stroke-width="19" fill="none"/>
  </g></svg>`;
}
