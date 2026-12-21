// cards.js — Creepy Tarot de Marseille Major Arcana (0 – III)
window.TAROT_CARDS = [
  {
    numeral: '0',
    title: 'LE MAT',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 32, boundY: 36 },
      { accel:  0.56, drag: 0.86, boundX: 46, boundY: 44 }
    ],
    layers: [
      // Layer 1: Weeping Eclipse & Horizon
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <g stroke="#14110e" stroke-width="1.2" opacity="0.35">
          <line x1="20" y1="45" x2="115" y2="45"/><line x1="35" y1="53" x2="95" y2="53"/>
          <line x1="15" y1="125" x2="105" y2="125"/><line x1="40" y1="133" x2="120" y2="133"/>
        </g>
        <g transform="translate(218, 94)">
          <g stroke="#14110e" stroke-width="2" fill="#9e3329">
            <polygon points="0,-58 6,-34 -6,-34"/><polygon points="0,58 6,34 -6,34"/>
            <polygon points="-58,0 -34,6 -34,-6"/><polygon points="58,0 34,6 34,-6"/>
            <polygon points="-41,-41 -20,-28 -28,-20"/><polygon points="41,-41 20,-28 28,-20"/>
            <polygon points="-41,41 -20,28 -28,20"/><polygon points="41,41 20,28 28,20"/>
          </g>
          <g stroke="#14110e" stroke-width="1.8" fill="#d99b38">
            <polygon points="-22,-50 -10,-32 -18,-29"/><polygon points="22,-50 18,-29 10,-32"/>
            <polygon points="50,-22 29,-18 32,-10"/><polygon points="50,22 32,10 29,18"/>
            <polygon points="-50,-22 -32,-10 -29,-18"/><polygon points="-50,22 -29,18 -32,10"/>
          </g>
          <circle cx="0" cy="0" r="30" fill="#d99b38" stroke="#14110e" stroke-width="3"/>
          <circle cx="-2" cy="0" r="21" fill="#14110e"/>
          <path d="M-15,0 Q-2,-11 11,0 Q-2,11 -15,0 Z" fill="#e8dcc4" stroke="#14110e" stroke-width="1.5"/>
          <circle cx="-2" cy="0" r="4.5" fill="#9e3329"/>
          <circle cx="-2" cy="0" r="1.8" fill="#14110e"/>
          <path d="M-11,22 L-11,54 M-3,24 L-3,68 M5,22 L5,46 M12,18 L12,36" stroke="#14110e" stroke-width="2.1" stroke-linecap="round"/>
        </g>
        <path d="M-60,312 L22,252 L74,288 L134,232 L196,284 L256,246 L360,298 L360,500 L-60,500 Z" fill="#677064" stroke="#14110e" stroke-width="3"/>
        <path d="M22,252 L42,290 L74,288 L74,340 L22,340 Z" fill="url(#crossHatch)"/>
        <path d="M134,232 L156,285 L196,284 L196,340 L134,340 Z" fill="url(#crossHatch)"/>
        <path d="M44,274 L41,234 L26,216 M41,244 L56,226 M42,254 L28,244" fill="none" stroke="#14110e" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

      // Layer 2: Jagged Cliff
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M-60,348 L122,342 L188,354 L214,376 L198,414 L220,454 L204,520 L-60,520 Z" fill="#8c734b" stroke="#14110e" stroke-width="3.5"/>
        <path d="M188,354 L170,396 L184,438 L166,515 L204,520 L220,454 L198,414 L214,376 Z" fill="#362c20" stroke="#14110e" stroke-width="2.5"/>
        <path d="M188,354 L170,396 L184,438 L166,515 L204,520 L220,454 L198,414 L214,376 Z" fill="url(#crossHatch)"/>
        <path d="M-10,368 L78,365 M32,392 L128,388 M142,374 L178,382 M126,418 L175,425 M15,432 L95,428" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="164" cy="362" r="5" fill="#d9cbb2" stroke="#14110e" stroke-width="2"/>
        <circle cx="162" cy="361" r="1.2" fill="#14110e"/><circle cx="166" cy="361" r="1.2" fill="#14110e"/>
        <path d="M24,347 L18,328 M28,347 L31,326 M33,347 L40,332 M148,349 L144,332 M153,350 L161,333" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

      // Layer 3: The Fool
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(8, 6)">
          <line x1="175" y1="142" x2="152" y2="366" stroke="#14110e" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="175" y1="142" x2="152" y2="366" stroke="#a67c46" stroke-width="2.2"/>
          <line x1="58" y1="214" x2="188" y2="154" stroke="#14110e" stroke-width="4.8" stroke-linecap="round"/>
          <path d="M64,210 C38,206 32,240 54,250 C76,258 86,230 64,210 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M64,210 C38,206 32,240 54,250 C76,258 86,230 64,210 Z" fill="url(#crossHatch)"/>
          <path d="M126,272 L96,322 L84,358 L104,362 L114,326 L138,282 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <path d="M142,272 L166,318 L184,352 L198,348 L180,310 L156,268 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M84,358 L68,365 L88,368 L104,362 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <path d="M184,352 L204,357 L198,348 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <path d="M114,178 L156,178 L166,268 L152,284 L142,266 L132,286 L120,266 L108,280 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <polygon points="135,202 142,212 135,222 128,212" fill="#d49b35" stroke="#14110e" stroke-width="1.8"/>
          <polygon points="135,226 142,236 135,246 128,236" fill="#9e3329" stroke="#14110e" stroke-width="1.8"/>
          <path d="M116,182 L92,206 L126,204" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M154,182 L177,196 L158,214" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M106,176 L118,195 L134,182 L149,196 L163,176 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="118" cy="199" r="4" fill="#e8dcc4" stroke="#14110e" stroke-width="1.8"/>
          <circle cx="149" cy="200" r="4" fill="#e8dcc4" stroke="#14110e" stroke-width="1.8"/>
          <path d="M119,148 C117,130 149,130 149,150 C149,167 143,177 134,177 C124,177 119,164 119,148 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M120,146 C104,130 94,141 90,154 C103,148 111,150 119,154 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
          <path d="M146,144 C160,122 174,129 180,142 C166,138 157,144 149,150 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="131" cy="152" r="4" fill="#14110e"/><circle cx="131" cy="152" r="1.2" fill="#e8dcc4"/>
          <circle cx="143" cy="152" r="4" fill="#14110e"/><circle cx="143" cy="152" r="1.2" fill="#e8dcc4"/>
          <path d="M138,152 L143,160 L136,161" fill="none" stroke="#14110e" stroke-width="2"/>
          <path d="M126,165 Q137,175 147,164" fill="none" stroke="#14110e" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="131" y1="167" x2="131" y2="171" stroke="#14110e" stroke-width="1.4"/>
          <line x1="136" y1="168" x2="136" y2="172" stroke="#14110e" stroke-width="1.4"/>
          <line x1="141" y1="167" x2="141" y2="171" stroke="#14110e" stroke-width="1.4"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Gaunt Hound
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(-6, 14)">
          <path d="M44,322 C22,308 16,286 29,274" fill="none" stroke="#14110e" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M52,324 L36,367 L47,369 L62,332" fill="#c9b693" stroke="#14110e" stroke-width="3"/>
          <path d="M46,316 C65,306 92,304 112,294 L118,314 C96,326 68,330 48,326 Z" fill="#d6c5a5" stroke="#14110e" stroke-width="3"/>
          <path d="M70,312 L68,325 M78,310 L76,323 M86,308 L84,321 M94,306 L92,318" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M104,308 L129,280 L135,287 L112,316" fill="#c9b693" stroke="#14110e" stroke-width="3"/>
          <path d="M108,316 L124,355 L133,353 L116,314" fill="#c9b693" stroke="#14110e" stroke-width="3"/>
          <path d="M105,294 L122,267 L143,271 L130,282 L141,289 L116,299 Z" fill="#d6c5a5" stroke="#14110e" stroke-width="3"/>
          <polygon points="116,274 109,254 123,270" fill="#14110e"/>
          <polygon points="122,272 121,252 129,270" fill="#14110e"/>
          <circle cx="125" cy="275" r="2.8" fill="#9e3329"/>
          <path d="M132,273 L132,278 M137,273 L137,278 M133,287 L133,282 M138,287 L138,283" stroke="#14110e" stroke-width="1.6"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'I',
    title: 'LE BATELEUR',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 30, boundY: 34 },
      { accel:  0.54, drag: 0.86, boundX: 44, boundY: 42 }
    ],
    layers: [
      // Layer 1: Woodcut Sky & Infinity-Eye Halo
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#c7b086"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <g stroke="#14110e" stroke-width="1.4" opacity="0.35">
          <line x1="150" y1="68" x2="10" y2="10"/>
          <line x1="150" y1="68" x2="290" y2="10"/>
          <line x1="150" y1="68" x2="20" y2="140"/>
          <line x1="150" y1="68" x2="280" y2="140"/>
          <path d="M 20,85 Q 55,65 85,85 T 140,80" fill="none" stroke-width="2"/>
          <path d="M 185,95 Q 220,75 255,95 T 295,88" fill="none" stroke-width="2"/>
        </g>
        <g transform="translate(150, 52)">
          <path d="M -44,0 C -44,-20 -14,-20 0,0 C 14,20 44,20 44,0 C 44,-20 14,-20 0,0 C -14,20 -44,20 -44,0 Z"
                fill="none" stroke="#14110e" stroke-width="5"/>
          <path d="M -44,0 C -44,-20 -14,-20 0,0 C 14,20 44,20 44,0 C 44,-20 14,-20 0,0 C -14,20 -44,20 -44,0 Z"
                fill="none" stroke="#d49b35" stroke-width="2.2"/>
          <circle cx="-24" cy="0" r="4.5" fill="#9e3329" stroke="#14110e" stroke-width="1.5"/>
          <circle cx="24" cy="0" r="4.5" fill="#9e3329" stroke="#14110e" stroke-width="1.5"/>
        </g>
        <rect x="-60" y="295" width="420" height="220" fill="#5e5749" stroke="#14110e" stroke-width="3"/>
        <rect x="-60" y="295" width="420" height="220" fill="url(#crossHatch)"/>
      </svg>`,

      // Layer 2: Cracked Flagstone Courtyard
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <polygon points="-60,320 360,320 390,520 -90,520" fill="#8a7452" stroke="#14110e" stroke-width="3.5"/>
        <g stroke="#14110e" stroke-width="2.2">
          <line x1="150" y1="320" x2="150" y2="520"/>
          <line x1="95" y1="320" x2="35" y2="520"/>
          <line x1="205" y1="320" x2="265" y2="520"/>
          <line x1="40" y1="320" x2="-60" y2="480"/>
          <line x1="260" y1="320" x2="360" y2="480"/>
          <line x1="-60" y1="360" x2="360" y2="360"/>
          <line x1="-70" y1="415" x2="370" y2="415"/>
        </g>
        <path d="M 65,360 L 82,382 L 74,405 L 92,415" fill="none" stroke="#14110e" stroke-width="2.5"/>
        <path d="M 225,375 L 245,382 M 238,372 L 232,386" stroke="#dfd2bc" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

      // Layer 3: Six-Fingered Creepy Conjurer
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <path d="M 118,285 L 106,365 L 124,365 L 134,285 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <path d="M 164,285 L 174,365 L 192,365 L 180,285 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M 112,175 L 188,175 L 196,292 L 104,292 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M 150,175 L 188,175 L 196,292 L 150,292 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <path d="M 114,176 L 150,235 L 186,176" fill="none" stroke="#d49b35" stroke-width="8"/>
          <path d="M 114,176 L 150,235 L 186,176" fill="none" stroke="#14110e" stroke-width="2.5"/>
          <rect x="106" y="242" width="88" height="12" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <path d="M 112,180 L 76,216 L 88,162 L 104,166 L 94,202 L 116,196 Z" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <circle cx="94" cy="156" r="8" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <line x1="74" y1="112" x2="114" y2="196" stroke="#14110e" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="74" y1="112" x2="114" y2="196" stroke="#e8dcc4" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M 188,180 L 222,224 L 208,266 L 194,262 L 204,226 L 182,198 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <path d="M 196,262 L 192,282 M 200,263 L 198,284 M 204,263 L 204,284 M 208,262 L 210,282 M 212,260 L 216,278"
                stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 131,132 C 131,114 169,114 169,134 C 169,156 161,170 150,170 C 139,170 131,156 131,132 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 131,126 C 118,132 116,152 128,158 M 169,126 C 182,132 184,152 172,158"
                fill="none" stroke="#14110e" stroke-width="4" stroke-linecap="round"/>
          <path d="M 96,118 C 96,104 128,104 150,114 C 172,104 204,104 204,118 C 204,132 172,132 150,122 C 128,132 96,132 96,118 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M 128,112 C 132,96 168,96 172,112 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="142" cy="138" r="4.2" fill="#14110e"/><circle cx="142" cy="138" r="1.3" fill="#e8dcc4"/>
          <circle cx="158" cy="138" r="4.2" fill="#14110e"/><circle cx="158" cy="138" r="1.3" fill="#e8dcc4"/>
          <path d="M 150,138 L 147,149 L 153,149" fill="none" stroke="#14110e" stroke-width="2"/>
          <path d="M 138,155 Q 150,166 162,155" fill="none" stroke="#14110e" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="144" y1="157" x2="144" y2="161" stroke="#14110e" stroke-width="1.4"/>
          <line x1="150" y1="158" x2="150" y2="162" stroke="#14110e" stroke-width="1.4"/>
          <line x1="156" y1="157" x2="156" y2="161" stroke="#14110e" stroke-width="1.4"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Three-Legged Conjurer's Table & Occult Props
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 12)">
          <polygon points="74,312 88,312 78,430 64,430" fill="#7a5832" stroke="#14110e" stroke-width="3"/>
          <polygon points="144,312 158,312 154,435 140,435" fill="#5e4122" stroke="#14110e" stroke-width="3"/>
          <polygon points="214,312 228,312 236,430 222,430" fill="#7a5832" stroke="#14110e" stroke-width="3"/>
          <polygon points="56,296 244,296 254,316 46,316" fill="#a67c46" stroke="#14110e" stroke-width="3.2"/>
          <line x1="60" y1="306" x2="240" y2="306" stroke="#14110e" stroke-width="1.6"/>
          <path d="M 86,266 C 84,252 108,252 106,266 L 102,276 L 90,276 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="92" cy="264" r="2.2" fill="#14110e"/><circle cx="100" cy="264" r="2.2" fill="#14110e"/>
          <path d="M 96,276 L 96,290 M 86,292 L 106,292" stroke="#d49b35" stroke-width="3.5" stroke-linecap="round"/>
          <polygon points="146,288 154,288 150,248" fill="#8b9499" stroke="#14110e" stroke-width="2.2"/>
          <line x1="138" y1="288" x2="162" y2="288" stroke="#14110e" stroke-width="3.5"/>
          <rect x="147" y="288" width="6" height="8" fill="#9e3329" stroke="#14110e" stroke-width="1.8"/>
          <circle cx="196" cy="288" r="9" fill="#d49b35" stroke="#14110e" stroke-width="2.2"/>
          <circle cx="196" cy="288" r="3" fill="#9e3329"/>
          <circle cx="216" cy="290" r="8" fill="#d49b35" stroke="#14110e" stroke-width="2.2"/>
          <rect x="174" y="283" width="11" height="11" fill="#e8dcc4" stroke="#14110e" stroke-width="2"/>
          <circle cx="179.5" cy="288.5" r="1.5" fill="#9e3329"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'II',
    title: 'LA PAPESSE',
    physics: [
      { accel: -0.12, drag: 0.90, boundX: 15, boundY: 18 },
      { accel:  0.15, drag: 0.89, boundX: 18, boundY: 22 },
      { accel:  0.30, drag: 0.88, boundX: 28, boundY: 32 },
      { accel:  0.52, drag: 0.86, boundX: 42, boundY: 38 }
    ],
    layers: [
      // Layer 1: Inner Temple Void & Twin Pillars (B & J)
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#211d18"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Blood-Moon Crescent Sigil in Shadow -->
        <circle cx="150" cy="78" r="32" fill="#9e3329" opacity="0.45"/>
        <circle cx="162" cy="70" r="28" fill="#211d18"/>
        <!-- Left Dark Pillar -->
        <rect x="24" y="-20" width="38" height="480" fill="#3a332a" stroke="#14110e" stroke-width="3"/>
        <rect x="24" y="-20" width="38" height="480" fill="url(#woodHatch)"/>
        <text x="43" y="135" fill="#cbb68e" font-family="serif" font-weight="bold" font-size="22" text-anchor="middle">B</text>
        <!-- Right Bone Pillar -->
        <rect x="238" y="-20" width="38" height="480" fill="#cbb68e" stroke="#14110e" stroke-width="3"/>
        <rect x="238" y="-20" width="38" height="480" fill="url(#woodHatch)"/>
        <text x="257" y="135" fill="#14110e" font-family="serif" font-weight="bold" font-size="22" text-anchor="middle">J</text>
      </svg>`,

      // Layer 2: Tattered Occult Veil Stretched Between Pillars
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M 48,32 Q 150,74 252,32 L 252,360 Q 200,340 150,365 Q 100,340 48,360 Z"
              fill="#9e3329" stroke="#14110e" stroke-width="3"/>
        <path d="M 48,32 Q 150,74 252,32 L 252,360 Q 200,340 150,365 Q 100,340 48,360 Z"
              fill="url(#woodHatch)"/>
        <!-- Embroidered Alchemical Pomegranates / Eyes on Veil -->
        <g fill="#d49b35" stroke="#14110e" stroke-width="1.8">
          <circle cx="96" cy="115" r="8"/><circle cx="96" cy="115" r="2.5" fill="#14110e"/>
          <circle cx="204" cy="115" r="8"/><circle cx="204" cy="115" r="2.5" fill="#14110e"/>
          <circle cx="88" cy="195" r="8"/><circle cx="88" cy="195" r="2.5" fill="#14110e"/>
          <circle cx="212" cy="195" r="8"/><circle cx="212" cy="195" r="2.5" fill="#14110e"/>
        </g>
        <!-- Stone Dais Floor -->
        <rect x="-60" y="348" width="420" height="170" fill="#7c6848" stroke="#14110e" stroke-width="3"/>
      </svg>`,

      // Layer 3: The Veiled High Priestess & Triple Papal Tiara
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 8)">
          <!-- Heavy Prussian Blue & Ochre Robes -->
          <path d="M 102,168 L 198,168 L 222,368 L 78,368 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 102,168 L 198,168 L 222,368 L 78,368 Z" fill="url(#woodHatch)"/>
          <!-- Crimson Mantle & Crossed Stoles -->
          <path d="M 108,168 L 150,248 L 192,168 L 204,225 L 150,285 L 96,225 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 134,172 L 166,366 M 166,172 L 134,366" stroke="#d49b35" stroke-width="7"/>
          <path d="M 134,172 L 166,366 M 166,172 L 134,366" stroke="#14110e" stroke-width="2"/>

          <!-- Pale Stitched Face & White Nun's Wimple -->
          <path d="M 122,118 C 120,96 180,96 178,118 L 184,174 L 116,174 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 133,124 C 133,108 167,108 167,126 C 167,146 160,158 150,158 C 140,158 133,146 133,126 Z"
                fill="#cbb898" stroke="#14110e" stroke-width="2.5"/>

          <!-- Triple Papal Crown -->
          <path d="M 126,106 L 134,54 L 166,54 L 174,106 Z" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <line x1="128" y1="88" x2="172" y2="88" stroke="#14110e" stroke-width="3"/>
          <line x1="131" y1="71" x2="169" y2="71" stroke="#14110e" stroke-width="3"/>
          <path d="M 150,36 L 150,54 M 143,43 L 157,43" stroke="#d49b35" stroke-width="3.5" stroke-linecap="round"/>

          <!-- Sewn-Shut Eyes & Weeping Ink Tears -->
          <path d="M 138,128 L 147,128 M 140,125 L 140,131 M 145,125 L 145,131" stroke="#14110e" stroke-width="2"/>
          <path d="M 153,128 L 162,128 M 155,125 L 155,131 M 160,125 L 160,131" stroke="#14110e" stroke-width="2"/>
          <path d="M 142,131 L 142,146 M 158,131 L 158,144" stroke="#9e3329" stroke-width="2" stroke-linecap="round"/>
          <line x1="144" y1="147" x2="156" y2="147" stroke="#14110e" stroke-width="2.2"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Open Grimoire & Skeletal Hands
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 14)">
          <!-- Open Leather & Bone Grimoire -->
          <path d="M 86,262 L 150,274 L 214,262 L 222,334 L 150,348 L 78,334 Z" fill="#5e3a1e" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 94,268 L 150,279 L 150,340 L 87,328 Z" fill="#e8dcc4" stroke="#14110e" stroke-width="2.2"/>
          <path d="M 206,268 L 150,279 L 150,340 L 213,328 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.2"/>
          <!-- Occult Sigils on Pages -->
          <circle cx="120" cy="302" r="12" fill="none" stroke="#9e3329" stroke-width="2"/>
          <polygon points="120,290 130,308 110,308" fill="none" stroke="#14110e" stroke-width="1.6"/>
          <g stroke="#14110e" stroke-width="1.8">
            <line x1="162" y1="292" x2="198" y2="288"/>
            <line x1="162" y1="304" x2="196" y2="300"/>
            <line x1="162" y1="316" x2="194" y2="312"/>
          </g>
          <!-- Skeletal Fingers Gripping the Book -->
          <g fill="#dfd2bc" stroke="#14110e" stroke-width="2">
            <rect x="74" y="284" width="18" height="6" rx="2"/>
            <rect x="72" y="294" width="20" height="6" rx="2"/>
            <rect x="74" y="304" width="18" height="6" rx="2"/>
            <rect x="208" y="284" width="18" height="6" rx="2"/>
            <rect x="208" y="294" width="20" height="6" rx="2"/>
            <rect x="208" y="304" width="18" height="6" rx="2"/>
          </g>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'III',
    title: "L'IMPÉRATRICE",
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 30, boundY: 34 },
      { accel:  0.56, drag: 0.86, boundX: 45, boundY: 42 }
    ],
    layers: [
      // Layer 1: Ochre Sunburst & Bone-Winged Throne Back
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#c7b086"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Radiant Crimson & Gold Halo Behind Throne -->
        <g transform="translate(150, 145)">
          <circle cx="0" cy="0" r="88" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <circle cx="0" cy="0" r="72" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="72" fill="url(#crossHatch)"/>
        </g>
        <!-- Carved Throne Back -->
        <path d="M 88,125 L 212,125 L 224,360 L 76,360 Z" fill="#6b4c2a" stroke="#14110e" stroke-width="3.5"/>
      </svg>`,

      // Layer 2: Thorny Brambles & Barren Garden Ground
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M -60,335 Q 150,315 360,335 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
        <path d="M -60,335 Q 150,315 360,335 L 360,520 L -60,520 Z" fill="url(#crossHatch)"/>
        <!-- Tangled Thorns -->
        <path d="M 10,348 Q 55,310 85,342 M 215,342 Q 245,305 290,348" fill="none" stroke="#14110e" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="42,324 38,312 48,321" fill="#14110e"/>
        <polygon points="254,322 258,310 248,320" fill="#14110e"/>
      </svg>`,

      // Layer 3: The Spiked-Crowned Empress & Orb Scepter
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 8)">
          <!-- Wide Crimson & Prussian Blue Imperial Gown -->
          <path d="M 110,165 L 190,165 L 228,365 L 72,365 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 132,165 L 168,165 L 182,365 L 118,365 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 132,165 L 168,165 L 182,365 L 118,365 Z" fill="url(#woodHatch)"/>

          <!-- Left Hand Holding Skull-Topped Imperial Scepter -->
          <path d="M 110,172 L 82,226 L 106,244 L 122,204" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <line x1="88" y1="128" x2="88" y2="335" stroke="#14110e" stroke-width="5.5"/>
          <line x1="88" y1="128" x2="88" y2="335" stroke="#d49b35" stroke-width="2.5"/>
          <circle cx="88" cy="122" r="10" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <path d="M 88,102 L 88,112 M 82,107 L 94,107" stroke="#d49b35" stroke-width="3"/>

          <!-- Pale Gaunt Face & Jagged Thorn-Spike Crown -->
          <path d="M 130,122 C 128,104 172,104 170,124 C 170,146 161,160 150,160 C 139,160 130,146 130,122 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Spiked Crown -->
          <polygon points="124,108 122,74 136,96 150,66 164,96 178,74 176,108"
                   fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>

          <!-- Three-Eyed Gaze & Cold Smirk -->
          <circle cx="150" cy="115" r="3.2" fill="#9e3329" stroke="#14110e" stroke-width="1.2"/>
          <circle cx="141" cy="128" r="4" fill="#14110e"/><circle cx="141" cy="128" r="1.2" fill="#e8dcc4"/>
          <circle cx="159" cy="128" r="4" fill="#14110e"/><circle cx="159" cy="128" r="1.2" fill="#e8dcc4"/>
          <path d="M 150,129 L 147,139 L 153,139" fill="none" stroke="#14110e" stroke-width="2"/>
          <path d="M 140,147 Q 150,154 160,146" fill="none" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two-Headed Plague Eagle Shield
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(36, 16)">
          <!-- Heraldic Shield -->
          <path d="M 146,248 L 222,248 L 216,322 Q 184,358 184,358 Q 184,358 152,322 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3.5"/>
          <!-- Creepy Two-Headed Black Eagle Emblem -->
          <path d="M 162,276 L 184,290 L 206,276 L 212,302 L 192,306 L 198,332 L 184,322 L 170,332 L 176,306 L 156,302 Z"
                fill="#14110e"/>
          <!-- Two Eagle Heads with Red Eyes -->
          <circle cx="176" cy="272" r="5.5" fill="#14110e"/>
          <circle cx="192" cy="272" r="5.5" fill="#14110e"/>
          <circle cx="175" cy="271" r="1.5" fill="#9e3329"/>
          <circle cx="193" cy="271" r="1.5" fill="#9e3329"/>
          <!-- Claws Gripping Shield Rim -->
          <path d="M 164,244 L 164,256 M 170,244 L 170,256 M 176,244 L 176,256" stroke="#dfd2bc" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`
    ]
  }
    ,
  {
    numeral: 'IV',
    title: "L'EMPEREUR",
    physics: [
      { accel: -0.13, drag: 0.90, boundX: 15, boundY: 18 },
      { accel:  0.15, drag: 0.89, boundX: 19, boundY: 22 },
      { accel:  0.32, drag: 0.88, boundX: 28, boundY: 32 },
      { accel:  0.54, drag: 0.86, boundX: 44, boundY: 40 }
    ],
    layers: [
      // Layer 1: Smoldering Ochre Sky & Iron Siege Ramparts
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#c7b086"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Red Smoke Plumes -->
        <g stroke="#14110e" stroke-width="1.4" opacity="0.35">
          <path d="M 15,75 Q 65,45 110,78 T 195,62" fill="none"/>
          <path d="M 145,112 Q 205,82 255,115 T 315,98" fill="none"/>
        </g>
        <!-- Fortress Battlements -->
        <path d="M -60,265 L 25,265 L 25,245 L 55,245 L 55,265 L 85,265 L 85,245 L 115,245 L 115,265 L 185,265 L 185,245 L 215,245 L 215,265 L 245,265 L 245,245 L 275,245 L 275,265 L 360,265 L 360,500 L -60,500 Z"
              fill="#5e5749" stroke="#14110e" stroke-width="3"/>
        <rect x="-60" y="265" width="420" height="235" fill="url(#crossHatch)"/>
      </svg>`,

      // Layer 2: Heavy Stone Throne & Scorched Floor
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="340" width="420" height="180" fill="#7c6848" stroke="#14110e" stroke-width="3.2"/>
        <!-- Blocky Cube Throne in Profile -->
        <polygon points="62,210 155,210 155,355 62,355" fill="#8c734b" stroke="#14110e" stroke-width="3.5"/>
        <polygon points="62,210 155,210 155,355 62,355" fill="url(#woodHatch)"/>
        <!-- Carved Alchemical Sulphur & Ram Sigils on Throne -->
        <g stroke="#14110e" stroke-width="2.2" fill="none">
          <polygon points="108,242 124,268 92,268"/>
          <line x1="108" y1="268" x2="108" y2="294"/>
          <line x1="96" y1="282" x2="120" y2="282"/>
        </g>
      </svg>`,

      // Layer 3: The Iron-Masked Emperor in Profile (Crossed Legs)
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(8, 8)">
          <!-- Crossed Armored Legs (Classic Marseille IV Pose) -->
          <path d="M 134,268 L 198,274 L 188,365 L 168,365 L 176,292 L 130,288 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <path d="M 142,272 L 184,312 L 146,356 L 132,344 L 160,312 L 134,288 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>

          <!-- Crimson & Prussian Blue Imperial Tunic -->
          <path d="M 112,166 L 166,166 L 176,276 L 106,276 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 112,166 L 138,166 L 138,276 L 106,276 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <rect x="108" y="232" width="66" height="12" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>

          <!-- Gauntlet Holding Cruel Bone-Orb Scepter -->
          <path d="M 142,178 L 184,212 L 164,232 L 136,204" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <line x1="184" y1="126" x2="174" y2="338" stroke="#14110e" stroke-width="5.5"/>
          <line x1="184" y1="126" x2="174" y2="338" stroke="#d49b35" stroke-width="2.5"/>
          <circle cx="185" cy="118" r="10" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="188" cy="116" r="2" fill="#9e3329"/>

          <!-- Stern Profile Head, Hooked Nose & Forked Beard -->
          <path d="M 122,118 C 124,102 158,102 162,120 L 168,134 L 160,138 L 162,152 L 148,176 L 132,162 L 122,144 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Forked Iron-Grey Beard -->
          <path d="M 142,146 L 162,146 L 166,178 L 154,166 L 144,180 Z" fill="#5e5749" stroke="#14110e" stroke-width="2.5"/>
          <!-- Heavy Stepped Crown & Helmet -->
          <path d="M 116,116 L 120,82 L 134,96 L 146,76 L 158,96 L 166,84 L 164,116 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <!-- Single Piercing Side-Eye -->
          <circle cx="152" cy="124" r="4.2" fill="#14110e"/><circle cx="153" cy="124" r="1.4" fill="#9e3329"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Chained Black Eagle & Iron Chains
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(-12, 16)">
          <!-- Heavy Iron Chain Links -->
          <path d="M 38,318 Q 78,348 112,324" fill="none" stroke="#14110e" stroke-width="5" stroke-dasharray="10 4"/>
          <!-- Crouching Black Eagle at Throne Base -->
          <path d="M 64,344 L 84,302 L 106,314 L 126,294 L 132,332 L 114,352 L 88,358 Z"
                fill="#181410" stroke="#14110e" stroke-width="3"/>
          <path d="M 122,298 L 138,292 L 128,308 Z" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <circle cx="122" cy="300" r="2.2" fill="#9e3329"/>
          <!-- Talons -->
          <path d="M 88,356 L 82,368 M 94,356 L 92,368 M 112,352 L 110,366" stroke="#dfd2bc" stroke-width="2.5" stroke-linecap="round"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'V',
    title: 'LE PAPE',
    physics: [
      { accel: -0.12, drag: 0.90, boundX: 15, boundY: 18 },
      { accel:  0.15, drag: 0.89, boundX: 19, boundY: 22 },
      { accel:  0.32, drag: 0.88, boundX: 29, boundY: 32 },
      { accel:  0.55, drag: 0.86, boundX: 44, boundY: 40 }
    ],
    layers: [
      // Layer 1: Dark Cathedral Vault & Twin Pillars
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#231e19"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Gothic Archway Glow -->
        <path d="M 55,360 L 55,140 Q 150,25 245,140 L 245,360 Z" fill="#8c734b" stroke="#14110e" stroke-width="3.5"/>
        <path d="M 55,360 L 55,140 Q 150,25 245,140 L 245,360 Z" fill="url(#woodHatch)"/>
        <!-- Twin Carved Pillars -->
        <rect x="28" y="-20" width="34" height="480" fill="#cbb68e" stroke="#14110e" stroke-width="3"/>
        <rect x="238" y="-20" width="34" height="480" fill="#cbb68e" stroke="#14110e" stroke-width="3"/>
      </svg>`,

      // Layer 2: Stepped Altar Dais & Crossed Keys Sigil
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="330" width="420" height="40" fill="#677064" stroke="#14110e" stroke-width="3"/>
        <rect x="-60" y="365" width="420" height="150" fill="#474137" stroke="#14110e" stroke-width="3"/>
        <!-- Crossed Keys of Heaven & Hell -->
        <g transform="translate(150, 128)" stroke="#14110e" stroke-width="2.5">
          <line x1="-38" y1="-28" x2="38" y2="28" stroke="#d49b35" stroke-width="6"/>
          <line x1="38" y1="-28" x2="-38" y2="28" stroke="#dfd2bc" stroke-width="6"/>
          <circle cx="-38" cy="-28" r="9" fill="none" stroke="#d49b35" stroke-width="4"/>
          <circle cx="38" cy="-28" r="9" fill="none" stroke="#dfd2bc" stroke-width="4"/>
        </g>
      </svg>`,

      // Layer 3: The Hollow-Eyed Hierophant & Triple Cross Staff
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Heavy Crimson & Gold Papal Cope -->
          <path d="M 96,162 L 204,162 L 228,342 L 72,342 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 124,162 L 176,162 L 188,342 L 112,342 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <rect x="142" y="162" width="16" height="180" fill="#d49b35" stroke="#14110e" stroke-width="2.2"/>

          <!-- Left Hand Holding Triple Papal Cross -->
          <line x1="88" y1="68" x2="88" y2="338" stroke="#14110e" stroke-width="5.5"/>
          <line x1="88" y1="68" x2="88" y2="338" stroke="#d49b35" stroke-width="2.5"/>
          <line x1="74" y1="86" x2="102" y2="86" stroke="#d49b35" stroke-width="4"/>
          <line x1="70" y1="104" x2="106" y2="104" stroke="#d49b35" stroke-width="4"/>
          <line x1="74" y1="122" x2="102" y2="122" stroke="#d49b35" stroke-width="4"/>

          <!-- Right Hand Raised in Twisted Two-Finger Blessing -->
          <path d="M 184,185 L 214,205 L 206,168" fill="none" stroke="#dfd2bc" stroke-width="9" stroke-linecap="round"/>
          <path d="M 203,168 L 201,148 M 209,168 L 211,148" stroke="#dfd2bc" stroke-width="3.2" stroke-linecap="round"/>

          <!-- Gaunt Skull-Like Face & White Beard -->
          <path d="M 130,118 C 130,100 170,100 170,118 C 170,144 162,162 150,162 C 138,162 130,144 130,118 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 132,140 L 150,174 L 168,140 L 150,148 Z" fill="#e8dcc4" stroke="#14110e" stroke-width="2.2"/>

          <!-- Tall Triple Tiara -->
          <path d="M 126,104 L 135,44 L 165,44 L 174,104 Z" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <line x1="128" y1="84" x2="172" y2="84" stroke="#14110e" stroke-width="3"/>
          <line x1="131" y1="64" x2="169" y2="64" stroke="#14110e" stroke-width="3"/>

          <!-- Pitch-Black Hollow Eye Sockets -->
          <circle cx="141" cy="122" r="5" fill="#14110e"/><circle cx="141" cy="122" r="1.4" fill="#9e3329"/>
          <circle cx="159" cy="122" r="5" fill="#14110e"/><circle cx="159" cy="122" r="1.4" fill="#9e3329"/>
          <line x1="143" y1="142" x2="157" y2="142" stroke="#14110e" stroke-width="2.4"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two Kneeling Tonsured Acolytes (Seen From Behind)
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 18)">
          <!-- Left Acolyte -->
          <path d="M 48,430 L 62,332 L 114,332 L 126,430 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <circle cx="88" cy="312" r="18" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Tonsure Bald Spot with Stitched Ring -->
          <circle cx="88" cy="308" r="10" fill="#cbb898" stroke="#14110e" stroke-width="1.6" stroke-dasharray="3 2"/>

          <!-- Right Acolyte -->
          <path d="M 174,430 L 186,332 L 238,332 L 252,430 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <circle cx="212" cy="312" r="18" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="212" cy="308" r="10" fill="#cbb898" stroke="#14110e" stroke-width="1.6" stroke-dasharray="3 2"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'VI',
    title: "L'AMOUREUX",
    physics: [
      { accel: -0.15, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.56, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Radiant Crimson Sun & Blindfolded Cupid Aiming Down
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Sunburst Rays -->
        <g transform="translate(150, 82)">
          <circle cx="0" cy="0" r="64" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <g stroke="#9e3329" stroke-width="3">
            <line x1="0" y1="-82" x2="0" y2="82"/>
            <line x1="-82" y1="0" x2="82" y2="0"/>
            <line x1="-58" y1="-58" x2="58" y2="58"/>
            <line x1="58" y1="-58" x2="-58" y2="58"/>
          </g>
          <!-- Winged Skeletal Cupid -->
          <path d="M -48,-10 Q -20,-35 0,-8 Q 20,-35 48,-10 Q 25,10 0,2 Q -25,10 -48,-10 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="0" cy="-14" r="11" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <!-- Crimson Blindfold -->
          <rect x="-11" y="-17" width="22" height="6" fill="#9e3329" stroke="#14110e" stroke-width="1.5"/>
          <!-- Drawn Bow & Aimed Arrow -->
          <path d="M -28,16 Q 0,36 28,16" fill="none" stroke="#14110e" stroke-width="3"/>
          <line x1="0" y1="-2" x2="0" y2="48" stroke="#14110e" stroke-width="3"/>
          <polygon points="0,54 -5,44 5,44" fill="#9e3329" stroke="#14110e" stroke-width="1.5"/>
        </g>
      </svg>`,

      // Layer 2: Forked Crossroads & Withered Trees
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M -60,320 L 360,320 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
        <!-- Forking Dirt Path -->
        <path d="M 120,520 L 142,355 L 70,320 L 110,320 L 150,342 L 190,320 L 230,320 L 158,355 L 180,520 Z"
              fill="#a88f64" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 3: The Torn Youth Between Virtue & Vice
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 12)">
          <!-- Left Woman (Virtue - Crowned & Severe) -->
          <path d="M 46,188 L 96,188 L 106,356 L 38,356 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <circle cx="72" cy="162" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <polygon points="58,148 72,134 86,148" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <!-- Clawed Hand Gripping Youth's Shoulder -->
          <path d="M 94,196 L 128,198" stroke="#dfd2bc" stroke-width="7" stroke-linecap="round"/>

          <!-- Right Woman (Vice - Horned Headdress & Crimson Gown) -->
          <path d="M 204,188 L 254,188 L 262,356 L 194,356 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <circle cx="228" cy="162" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 212,152 Q 204,132 220,144 M 244,152 Q 252,132 236,144" fill="none" stroke="#14110e" stroke-width="3.5"/>
          <!-- Hand Pulling Youth's Arm -->
          <path d="M 206,204 L 172,216" stroke="#dfd2bc" stroke-width="7" stroke-linecap="round"/>

          <!-- Central Youth (Split Tunic, Torn Between Both) -->
          <path d="M 126,186 L 174,186 L 180,285 L 120,285 Z" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M 150,186 L 174,186 L 180,285 L 150,285 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
          <!-- Legs -->
          <path d="M 128,285 L 122,362 L 138,362 L 144,285 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 156,285 L 162,362 L 178,362 L 172,285 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <!-- Pale Staring Head -->
          <circle cx="150" cy="160" r="17" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="144" cy="158" r="3.2" fill="#14110e"/><circle cx="156" cy="158" r="3.2" fill="#14110e"/>
          <ellipse cx="150" cy="168" rx="4" ry="5" fill="#14110e"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Thorny Briar & Pierced Bleeding Heart
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 18)">
          <path d="M -20,395 Q 150,355 320,395" fill="none" stroke="#14110e" stroke-width="4.5"/>
          <!-- Anatomic Woodcut Heart Pierced by Arrow -->
          <path d="M 150,392 C 122,368 124,344 150,358 C 176,344 178,368 150,392 Z"
                fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <line x1="118" y1="342" x2="182" y2="394" stroke="#14110e" stroke-width="3.5"/>
          <polygon points="186,397 174,394 180,386" fill="#dfd2bc" stroke="#14110e" stroke-width="1.5"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'VII',
    title: 'LE CHARIOT',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.17, drag: 0.89, boundX: 21, boundY: 25 },
      { accel:  0.35, drag: 0.88, boundX: 32, boundY: 35 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Star-Spangled Crimson Canopy & Walled City Behind
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#c7b086"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Distant Spired Citadel -->
        <path d="M -40,260 L 20,260 L 35,195 L 50,260 L 245,260 L 260,185 L 275,260 L 340,260 L 340,360 L -40,360 Z"
              fill="#677064" stroke="#14110e" stroke-width="2.8"/>
        <!-- Starry Canopy Roof -->
        <path d="M 56,58 L 244,58 L 258,92 L 42,92 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
        <g fill="#d49b35">
          <circle cx="95" cy="75" r="3"/><circle cx="132" cy="75" r="3"/>
          <circle cx="168" cy="75" r="3"/><circle cx="205" cy="75" r="3"/>
        </g>
        <!-- Four Canopy Pillars -->
        <rect x="64" y="92" width="10" height="175" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
        <rect x="226" y="92" width="10" height="175" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 2: Chariot Box, Spoked Wheels & Winged Sun Emblem
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Trampled Earth -->
        <rect x="-60" y="335" width="420" height="180" fill="#7c6848" stroke="#14110e" stroke-width="3"/>
        <!-- Wooden & Gold Chariot Front -->
        <rect x="74" y="218" width="152" height="118" fill="#d49b35" stroke="#14110e" stroke-width="3.5"/>
        <rect x="74" y="218" width="152" height="118" fill="url(#woodHatch)"/>
        <!-- Alchemical Shield on Chariot Front -->
        <path d="M 122,238 L 178,238 L 172,292 L 150,312 L 128,292 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
        <circle cx="150" cy="268" r="14" fill="none" stroke="#d49b35" stroke-width="2.5"/>
        <!-- Side Spoked Wheels -->
        <circle cx="64" cy="312" r="34" fill="#5e3a1e" stroke="#14110e" stroke-width="3.5"/>
        <circle cx="64" cy="312" r="10" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
        <circle cx="236" cy="312" r="34" fill="#5e3a1e" stroke="#14110e" stroke-width="3.5"/>
        <circle cx="236" cy="312" r="10" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 3: The Skull-Armored Conqueror with Lunar Pauldrons
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Breastplate -->
          <path d="M 110,148 L 190,148 L 198,222 L 102,222 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 126,148 L 150,192 L 174,148" fill="none" stroke="#d49b35" stroke-width="6"/>
          <!-- Creepy Grimacing Moon Faces on Shoulders (Classic Marseille Detail) -->
          <circle cx="104" cy="154" r="16" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
          <circle cx="100" cy="151" r="2.2" fill="#14110e"/><circle cx="108" cy="151" r="2.2" fill="#14110e"/>
          <path d="M 98,159 Q 104,164 110,159" fill="none" stroke="#14110e" stroke-width="2"/>

          <circle cx="196" cy="154" r="16" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
          <circle cx="192" cy="151" r="2.2" fill="#14110e"/><circle cx="200" cy="151" r="2.2" fill="#14110e"/>
          <path d="M 190,159 Q 196,164 202,159" fill="none" stroke="#14110e" stroke-width="2"/>

          <!-- Right Hand Holding Sword/Scepter -->
          <line x1="208" y1="114" x2="196" y2="218" stroke="#14110e" stroke-width="5"/>
          <line x1="208" y1="114" x2="196" y2="218" stroke="#e8dcc4" stroke-width="2.2"/>

          <!-- Crowned Conqueror Head -->
          <path d="M 131,116 C 131,98 169,98 169,116 C 169,138 160,150 150,150 C 140,150 131,138 131,116 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <polygon points="126,104 134,82 150,94 166,82 174,104" fill="#d49b35" stroke="#14110e" stroke-width="2.6"/>
          <circle cx="142" cy="120" r="4" fill="#14110e"/><circle cx="142" cy="120" r="1.2" fill="#9e3329"/>
          <circle cx="158" cy="120" r="4" fill="#14110e"/><circle cx="158" cy="120" r="1.2" fill="#9e3329"/>
          <line x1="142" y1="136" x2="158" y2="136" stroke="#14110e" stroke-width="2.5"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two Opposing War-Steeds (Blue & Crimson) Pulling Opposite Ways
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 16)">
          <!-- Left Steed (Prussian Blue, Facing Left) -->
          <path d="M 48,342 L 64,296 L 92,282 L 128,312 L 136,385 L 116,385 L 112,344 L 82,344 L 74,388 L 56,388 L 66,344 Z"
                fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <circle cx="66" cy="296" r="3" fill="#9e3329"/>
          <path d="M 52,306 L 64,310" stroke="#dfd2bc" stroke-width="2"/>

          <!-- Right Steed (Crimson, Facing Right) -->
          <path d="M 252,342 L 236,296 L 208,282 L 172,312 L 164,385 L 184,385 L 188,344 L 218,344 L 226,388 L 244,388 L 234,344 Z"
                fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <circle cx="234" cy="296" r="3" fill="#e8dcc4"/>
          <path d="M 248,306 L 236,310" stroke="#dfd2bc" stroke-width="2"/>
        </g>
      </svg>`
    ]
  }
  ,
  {
    numeral: 'VIII',
    title: 'LA JUSTICE',
    physics: [
      { accel: -0.12, drag: 0.90, boundX: 15, boundY: 18 },
      { accel:  0.15, drag: 0.89, boundX: 19, boundY: 22 },
      { accel:  0.32, drag: 0.88, boundX: 29, boundY: 32 },
      { accel:  0.56, drag: 0.86, boundX: 45, boundY: 40 }
    ],
    layers: [
      // Layer 1: Dark Tribunal Wall & All-Seeing Scales Halo
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#2b241d"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Ochre Arch & Radiating Guillotine Lines -->
        <path d="M 45,365 L 45,130 Q 150,20 255,130 L 255,365 Z" fill="#c7b086" stroke="#14110e" stroke-width="3.5"/>
        <path d="M 45,365 L 45,130 Q 150,20 255,130 L 255,365 Z" fill="url(#woodHatch)"/>
        <g stroke="#14110e" stroke-width="1.3" opacity="0.35">
          <line x1="150" y1="110" x2="55" y2="165"/>
          <line x1="150" y1="110" x2="245" y2="165"/>
          <line x1="150" y1="110" x2="150" y2="35"/>
        </g>
      </svg>`,

      // Layer 2: Carved Iron Throne & Checkered Judgment Floor
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="335" width="420" height="180" fill="#7c6848" stroke="#14110e" stroke-width="3.2"/>
        <!-- High-Backed Tribunal Throne -->
        <rect x="82" y="135" width="136" height="205" fill="#5e3a1e" stroke="#14110e" stroke-width="3.5"/>
        <rect x="92" y="145" width="116" height="185" fill="none" stroke="#d49b35" stroke-width="2"/>
        <!-- Spiked Finials -->
        <polygon points="82,135 88,108 96,135" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
        <polygon points="204,135 212,108 218,135" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
      </svg>`,

      // Layer 3: Blindfolded, Hollow-Staring Justice & Raised Executioner's Sword
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Heavy Crimson Mantle over Prussian Blue Gown -->
          <path d="M 104,162 L 196,162 L 216,355 L 84,355 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 128,162 L 172,162 L 182,355 L 118,355 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 110,164 L 150,224 L 190,164" fill="none" stroke="#d49b35" stroke-width="7"/>

          <!-- Right Arm Raising Massive Double-Edged Sword -->
          <path d="M 104,172 L 68,204 L 78,164 L 106,164" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <rect x="74" y="64" width="10" height="106" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <polygon points="74,64 79,48 84,64" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <line x1="62" y1="168" x2="96" y2="168" stroke="#d49b35" stroke-width="5"/>
          <circle cx="79" cy="186" r="5" fill="#d49b35" stroke="#14110e" stroke-width="2"/>

          <!-- Stern Pale Face & Tall Crown -->
          <path d="M 130,118 C 130,100 170,100 170,118 C 170,142 161,156 150,156 C 139,156 130,142 130,118 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 124,104 L 130,76 L 142,92 L 150,72 L 158,92 L 170,76 L 176,104 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>

          <!-- Unblinking Eyes & Thin Severed-Line Mouth -->
          <circle cx="141" cy="122" r="4.2" fill="#14110e"/><circle cx="141" cy="122" r="1.4" fill="#9e3329"/>
          <circle cx="159" cy="122" r="4.2" fill="#14110e"/><circle cx="159" cy="122" r="1.4" fill="#9e3329"/>
          <line x1="142" y1="140" x2="158" y2="140" stroke="#14110e" stroke-width="2.5"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Tilted Balance Scales Weighing a Skull Against a Feather
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(32, 18)">
          <!-- Left Hand Extending Into Foreground Holding Scales -->
          <line x1="185" y1="184" x2="185" y2="215" stroke="#d49b35" stroke-width="4"/>
          <!-- Tilted Balance Beam -->
          <line x1="128" y1="228" x2="242" y2="202" stroke="#14110e" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="128" y1="228" x2="242" y2="202" stroke="#d49b35" stroke-width="2"/>

          <!-- Left Pan (Heavy — Weighing a Tiny Human Skull) -->
          <line x1="128" y1="228" x2="114" y2="282" stroke="#14110e" stroke-width="1.8"/>
          <line x1="128" y1="228" x2="142" y2="282" stroke="#14110e" stroke-width="1.8"/>
          <path d="M 108,282 Q 128,296 148,282 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="128" cy="274" r="8" fill="#e8dcc4" stroke="#14110e" stroke-width="2"/>
          <circle cx="125" cy="273" r="1.6" fill="#14110e"/><circle cx="131" cy="273" r="1.6" fill="#14110e"/>

          <!-- Right Pan (Light — Weighing a Crimson Heart/Feather) -->
          <line x1="242" y1="202" x2="228" y2="252" stroke="#14110e" stroke-width="1.8"/>
          <line x1="242" y1="202" x2="256" y2="252" stroke="#14110e" stroke-width="1.8"/>
          <path d="M 222,252 Q 242,266 262,252 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <path d="M 234,248 Q 242,232 252,246" fill="none" stroke="#9e3329" stroke-width="3" stroke-linecap="round"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'IX',
    title: "L'ERMITE",
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.33, drag: 0.88, boundX: 30, boundY: 34 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Pitch Midnight Woodcut Sky & Cragged Mountain Wastes
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#1c1915"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Faint Pale Stars -->
        <g fill="#cbb68e" opacity="0.7">
          <circle cx="52" cy="54" r="2"/><circle cx="118" cy="38" r="1.5"/>
          <circle cx="235" cy="64" r="2.2"/><circle cx="268" cy="112" r="1.5"/>
        </g>
        <!-- Jagged Barren Ridges -->
        <path d="M -60,290 L 35,220 L 105,275 L 185,205 L 265,268 L 360,225 L 360,500 L -60,500 Z"
              fill="#474137" stroke="#14110e" stroke-width="3"/>
        <path d="M -60,290 L 35,220 L 105,275 L 185,205 L 265,268 L 360,225 L 360,500 L -60,500 Z"
              fill="url(#woodHatch)"/>
      </svg>`,

      // Layer 2: Stony Crag Path & Slithering Shadow Viper
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M -60,348 Q 150,322 360,352 L 360,520 L -60,520 Z" fill="#7c6848" stroke="#14110e" stroke-width="3.5"/>
        <!-- Coiled Viper at Hermit's Feet -->
        <path d="M 192,354 Q 214,344 226,356 Q 238,368 256,354" fill="none" stroke="#14110e" stroke-width="4" stroke-linecap="round"/>
        <circle cx="258" cy="353" r="3" fill="#9e3329"/>
      </svg>`,

      // Layer 3: The Hunched, Hooded Hermit & Knotted Bone Staff
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(-8, 8)">
          <!-- Heavy Tattered Prussian Blue & Ochre Cloak -->
          <path d="M 118,125 C 148,118 176,142 184,195 L 198,358 L 96,358 L 106,195 Z"
                fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 118,125 C 148,118 176,142 184,195 L 198,358 L 96,358 L 106,195 Z"
                fill="url(#woodHatch)"/>
          <!-- Crimson Inner Lining -->
          <path d="M 152,148 L 182,195 L 176,358 L 156,358 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>

          <!-- Deep Pointed Hood & Gaunt Profile Face -->
          <path d="M 110,136 C 108,104 152,96 168,124 L 154,154 L 116,154 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <!-- Pale Withered Profile & Long White Beard -->
          <path d="M 136,118 L 158,122 L 164,132 L 156,138 L 156,148 L 138,148 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <path d="M 142,144 L 162,144 L 154,196 L 138,184 Z" fill="#e8dcc4" stroke="#14110e" stroke-width="2.2"/>
          <!-- Glowing Red Eye Inside Hood -->
          <circle cx="152" cy="126" r="3" fill="#9e3329"/>

          <!-- Left Hand Leaning on Knotted Wood Staff -->
          <path d="M 122,195 L 102,232 L 126,244" fill="none" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>
          <path d="M 102,162 L 96,362" stroke="#14110e" stroke-width="6" stroke-linecap="round"/>
          <path d="M 102,162 L 96,362" stroke="#8c734b" stroke-width="2.5"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Raised Occult Lantern Containing a Living Eye
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(24, 14)">
          <!-- Outstretched Right Arm Holding Lantern -->
          <path d="M 142,196 L 194,174" stroke="#9e3329" stroke-width="14" stroke-linecap="round"/>
          <path d="M 142,196 L 194,174" stroke="#14110e" stroke-width="3" fill="none"/>
          <!-- Lantern Glow Halo -->
          <circle cx="204" cy="216" r="44" fill="#d49b35" opacity="0.22"/>
          <circle cx="204" cy="216" r="28" fill="#d49b35" opacity="0.35"/>
          <!-- Hexagonal Iron Lantern -->
          <line x1="194" y1="174" x2="204" y2="188" stroke="#14110e" stroke-width="3"/>
          <polygon points="190,188 218,188 224,200 184,200" fill="#14110e"/>
          <polygon points="186,200 222,200 218,236 190,236" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <polygon points="184,236 224,236 216,246 192,246" fill="#14110e"/>
          <!-- Unblinking Eye Trapped Inside Lantern -->
          <path d="M 192,218 Q 204,208 216,218 Q 204,228 192,218 Z" fill="#e8dcc4" stroke="#14110e" stroke-width="1.8"/>
          <circle cx="204" cy="218" r="4" fill="#9e3329"/>
          <circle cx="204" cy="218" r="1.5" fill="#14110e"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'X',
    title: 'LA ROUE DE FORTUNE',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.36, drag: 0.88, boundX: 34, boundY: 36 },
      { accel:  0.54, drag: 0.86, boundX: 44, boundY: 40 }
    ],
    layers: [
      // Layer 1: Aged Parchment Sky & Four Corner Cloud Streaks
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Alchemical Corner Sigils (TARO / ROTA) -->
        <g fill="#7c241c" font-family="serif" font-weight="bold" font-size="18" opacity="0.75">
          <text x="36" y="48">T</text><text x="252" y="48">A</text>
          <text x="36" y="345">O</text><text x="252" y="345">R</text>
        </g>
        <!-- Barren Horizon -->
        <path d="M -60,342 Q 150,325 360,342 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 2: Wooden A-Frame Gallows & Crank Axle Supporting the Wheel
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Twin Angled Timber Supports -->
        <polygon points="104,352 144,205 156,205 122,352" fill="#6b4c2a" stroke="#14110e" stroke-width="3.2"/>
        <polygon points="196,352 156,205 144,205 178,352" fill="#5e3a1e" stroke="#14110e" stroke-width="3.2"/>
        <!-- Crossbeam -->
        <rect x="114" y="292" width="72" height="12" fill="#8c734b" stroke="#14110e" stroke-width="2.5"/>
        <!-- Iron Crank Handle on Right -->
        <path d="M 150,205 L 238,205 L 238,226 L 254,226" fill="none" stroke="#14110e" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

      // Layer 3: The Spoked Wheel of Fate & Three Bound Beast-Figures
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(150, 205)">
          <!-- Outer & Inner Wheel Rims -->
          <circle cx="0" cy="0" r="84" fill="#d49b35" stroke="#14110e" stroke-width="3.5"/>
          <circle cx="0" cy="0" r="66" fill="#cbb68e" stroke="#14110e" stroke-width="3"/>
          <!-- Six Spokes -->
          <g stroke="#14110e" stroke-width="4">
            <line x1="0" y1="-66" x2="0" y2="66"/>
            <line x1="-57" y1="-33" x2="57" y2="33"/>
            <line x1="-57" y1="33" x2="57" y2="-33"/>
          </g>
          <circle cx="0" cy="0" r="14" fill="#9e3329" stroke="#14110e" stroke-width="3"/>

          <!-- Left Beast (Clinging & Climbing Up — Hare/Dog Hybrid) -->
          <g transform="translate(-88, -12)">
            <path d="M -8,38 L -14,6 L 4,-14 L 16,4 L 8,38 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
            <circle cx="2" cy="-20" r="10" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
            <polygon points="-4,-28 -8,-46 2,-30" fill="#dfd2bc" stroke="#14110e" stroke-width="2"/>
            <polygon points="4,-28 8,-46 10,-30" fill="#dfd2bc" stroke="#14110e" stroke-width="2"/>
            <circle cx="5" cy="-21" r="2" fill="#9e3329"/>
          </g>

          <!-- Right Beast (Plunging Headfirst Down — Ape/Demon Hybrid) -->
          <g transform="translate(88, 12)">
            <path d="M -10,-32 L 10,-32 L 14,14 L -4,34 L -14,12 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
            <circle cx="0" cy="38" r="10" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
            <circle cx="-3" cy="40" r="2" fill="#9e3329"/>
          </g>
        </g>
      </svg>`,

      // Layer 4: Foreground Crowned Sphinx Perched Atop the Wheel with Drawn Sword
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(150, 92)">
          <!-- Winged Lion-Sphinx Body -->
          <path d="M -32,26 L 32,26 L 26,8 L -26,8 Z" fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M -18,12 Q -38,-8 -14,-12 Q 0,-4 -10,12 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.2"/>
          <!-- Pale Human-Faced Sphinx Head & Crown -->
          <circle cx="-18" cy="-4" r="12" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <polygon points="-28,-14 -24,-28 -18,-18 -12,-28 -8,-14" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <circle cx="-22" cy="-5" r="2.2" fill="#14110e"/>
          <circle cx="-14" cy="-5" r="2.2" fill="#14110e"/>
          <!-- Sword Held Horizontal -->
          <line x1="-46" y1="8" x2="22" y2="8" stroke="#14110e" stroke-width="4"/>
          <line x1="-46" y1="8" x2="12" y2="8" stroke="#e8dcc4" stroke-width="1.8"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XI',
    title: 'LA FORCE',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Ochre Woodcut Sky & Withered Scrub Hills
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <path d="M -60,295 Q 80,255 170,290 T 360,275 L 360,500 L -60,500 Z"
              fill="#677064" stroke="#14110e" stroke-width="3"/>
        <path d="M -60,295 Q 80,255 170,290 T 360,275 L 360,500 L -60,500 Z"
              fill="url(#crossHatch)"/>
      </svg>`,

      // Layer 2: Cracked Bone-Strewn Meadow
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="340" width="420" height="180" fill="#8c734b" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 32,368 L 54,376 M 48,365 L 40,380" stroke="#e8dcc4" stroke-width="3" stroke-linecap="round"/>
        <path d="M 235,382 L 262,374" stroke="#e8dcc4" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

      // Layer 3: The Serene, Wide-Brimmed Enchantress Prying Open the Jaws
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Flowing Crimson & Prussian Blue Robes -->
          <path d="M 102,165 L 182,165 L 204,358 L 78,358 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 102,165 L 142,165 L 136,358 L 78,358 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 102,165 L 142,165 L 136,358 L 78,358 Z" fill="url(#woodHatch)"/>

          <!-- Pale Calm Head & Infinity-Brimmed Hat -->
          <path d="M 122,124 C 122,106 160,106 160,126 C 160,148 151,162 141,162 C 131,162 122,148 122,124 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Lemniscate / Infinity Hat -->
          <path d="M 88,112 C 88,96 122,96 141,108 C 160,96 194,96 194,112 C 194,126 160,126 141,116 C 122,126 88,126 88,112 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3"/>
          <path d="M 120,105 C 124,90 158,90 162,105 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>

          <!-- Unsettlingly Calm Smile & Hollow Dark Eyes -->
          <circle cx="133" cy="130" r="3.8" fill="#14110e"/><circle cx="133" cy="130" r="1.2" fill="#e8dcc4"/>
          <circle cx="149" cy="130" r="3.8" fill="#14110e"/><circle cx="149" cy="130" r="1.2" fill="#e8dcc4"/>
          <path d="M 133,146 Q 141,153 149,146" fill="none" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Arms Reaching Down to Pry the Beast's Snout -->
          <path d="M 110,174 L 122,238 L 146,244" fill="none" stroke="#dfd2bc" stroke-width="10" stroke-linecap="round"/>
          <path d="M 174,174 L 182,248 L 166,268" fill="none" stroke="#dfd2bc" stroke-width="10" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Snarling Gaunt Chimera-Lion Being Forced Open
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(8, 16)">
          <!-- Lion Body & Ribbed Flank -->
          <path d="M 64,338 C 72,292 114,284 148,292 L 154,344 L 134,376 L 118,376 L 126,342 L 94,342 L 84,376 L 68,376 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 92,306 L 90,328 M 102,306 L 100,328 M 112,306 L 110,328" stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Shaggy Crimson Mane -->
          <path d="M 128,256 C 148,242 182,250 186,282 C 188,308 164,322 142,314 Z"
                fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <!-- Lion Head with Jaws Pried Wide Open -->
          <path d="M 146,258 L 188,248 L 176,268 L 148,272 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 148,284 L 186,296 L 174,278 L 148,278 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
          <!-- Jagged Fangs & Blood-Red Maw -->
          <polygon points="154,270 182,254 176,274 182,290 154,280" fill="#7c241c"/>
          <polygon points="172,254 176,264 180,252" fill="#e8dcc4" stroke="#14110e" stroke-width="1.2"/>
          <polygon points="172,292 176,282 180,294" fill="#e8dcc4" stroke="#14110e" stroke-width="1.2"/>
          <circle cx="158" cy="258" r="3.2" fill="#14110e"/><circle cx="158" cy="258" r="1.1" fill="#e8dcc4"/>
        </g>
      </svg>`
    ]
  }
    ,
  {
    numeral: 'XII',
    title: 'LE PENDU',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.35, drag: 0.88, boundX: 32, boundY: 35 },
      { accel:  0.56, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Ashen Parchment Sky & Circling Crows
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#c7b086"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Distant Barren Earth & Cracked Pit -->
        <path d="M -60,348 Q 150,332 360,348 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
        <path d="M -60,348 Q 150,332 360,348 L 360,520 L -60,520 Z" fill="url(#crossHatch)"/>
        <!-- Woodcut Crows -->
        <path d="M 38,95 Q 48,84 56,94 Q 64,84 74,95" fill="none" stroke="#14110e" stroke-width="2.5"/>
        <path d="M 225,72 Q 235,62 243,71 Q 251,62 261,72" fill="none" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 2: Twin Lopped-Branch Gallows Trees
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Left Tree Trunk with Severed Stumps -->
        <path d="M 46,356 L 54,48 L 74,48 L 80,356 Z" fill="#6b4c2a" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 52,135 L 30,118 L 36,110 L 53,122 M 76,185 L 98,168 L 93,160 L 75,172" fill="#6b4c2a" stroke="#14110e" stroke-width="2.5"/>
        <!-- Right Tree Trunk with Severed Stumps -->
        <path d="M 220,356 L 226,48 L 246,48 L 254,356 Z" fill="#5e3a1e" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 225,148 L 204,132 L 209,124 L 226,136 M 248,195 L 270,178 L 265,170 L 247,182" fill="#5e3a1e" stroke="#14110e" stroke-width="2.5"/>
        <!-- Crossbeam -->
        <rect x="40" y="54" width="220" height="16" fill="#8c734b" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 3: The Inverted Hanged Man with Bleeding Halo & Crossed Leg
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Tightly Coiled Rope Binding Ankle to Crossbeam -->
          <line x1="150" y1="62" x2="150" y2="112" stroke="#14110e" stroke-width="5"/>
          <line x1="150" y1="62" x2="150" y2="112" stroke="#d49b35" stroke-width="2"/>

          <!-- Suspended Straight Leg (Right) -->
          <path d="M 142,108 L 158,108 L 162,198 L 140,198 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <!-- Bent Leg Crossed Behind Knee (Classic Marseille Figure-4 Pose) -->
          <path d="M 140,192 L 106,162 L 148,144 L 154,156 L 124,166 L 146,184 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>

          <!-- Inverted Tunic with Bound Arms Behind Back -->
          <path d="M 122,194 L 178,194 L 168,284 L 132,284 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 150,194 L 178,194 L 168,284 L 150,284 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <rect x="126" y="218" width="48" height="10" fill="#d49b35" stroke="#14110e" stroke-width="2.2"/>

          <!-- Glowing Crimson-Gold Halo Around Upside-Down Head -->
          <circle cx="150" cy="306" r="28" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="150" cy="306" r="21" fill="#9e3329" stroke="#14110e" stroke-width="1.8"/>

          <!-- Upside-Down Pale Face & Hanging Hair -->
          <path d="M 134,282 L 166,282 L 162,318 C 162,330 138,330 138,318 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Strands of Hair Hanging Downward -->
          <path d="M 138,324 L 134,344 M 144,327 L 142,348 M 150,328 L 150,350 M 156,327 L 158,348 M 162,324 L 166,344"
                stroke="#14110e" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Wide-Open Unblinking Upside-Down Eyes -->
          <circle cx="143" cy="304" r="3.8" fill="#14110e"/><circle cx="143" cy="304" r="1.2" fill="#e8dcc4"/>
          <circle cx="157" cy="304" r="3.8" fill="#14110e"/><circle cx="157" cy="304" r="1.2" fill="#e8dcc4"/>
          <path d="M 144,292 Q 150,287 156,292" fill="none" stroke="#14110e" stroke-width="2"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Coins & Severed Bones Spilling from Inverted Pockets
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 18)">
          <!-- Falling Gold Coins -->
          <circle cx="116" cy="316" r="6" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <circle cx="184" cy="328" r="6" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <circle cx="104" cy="364" r="7" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <circle cx="192" cy="372" r="7" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
          <!-- Scattered Femur & Skull at Base of Pit -->
          <path d="M 118,388 L 178,396" stroke="#e8dcc4" stroke-width="5" stroke-linecap="round"/>
          <circle cx="118" cy="388" r="4.5" fill="#e8dcc4" stroke="#14110e" stroke-width="1.8"/>
          <circle cx="178" cy="396" r="4.5" fill="#e8dcc4" stroke="#14110e" stroke-width="1.8"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XIII',
    title: "L'ARCANE SANS NOM",
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.36, drag: 0.88, boundX: 34, boundY: 36 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Pitch Void Sky & Blood-Red Eclipse Horizon
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#181411"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Rising Blood Sun -->
        <circle cx="235" cy="115" r="36" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
        <circle cx="235" cy="115" r="24" fill="#d49b35" opacity="0.55"/>
        <!-- Tilled Black Soil -->
        <rect x="-60" y="318" width="420" height="200" fill="#2e2720" stroke="#14110e" stroke-width="3.2"/>
        <g stroke="#14110e" stroke-width="2">
          <line x1="-60" y1="342" x2="360" y2="342"/>
          <line x1="-60" y1="368" x2="360" y2="368"/>
          <line x1="-60" y1="398" x2="360" y2="398"/>
        </g>
      </svg>`,

      // Layer 2: Severed Hands, Feet & Grass Sprouting From the Furrows
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Severed Hand Reaching Out of Soil -->
        <g transform="translate(52, 344)">
          <rect x="0" y="8" width="14" height="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.2"/>
          <path d="M 1,8 L -2,-6 M 5,8 L 4,-8 M 9,8 L 10,-8 M 13,8 L 16,-5" stroke="#dfd2bc" stroke-width="2.8" stroke-linecap="round"/>
        </g>
        <!-- Severed Foot on Right -->
        <path d="M 224,368 L 248,368 L 254,358 L 234,354 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.2"/>
        <!-- Pale Bone-Grass Blades -->
        <path d="M 118,342 L 112,320 M 122,342 L 126,318 M 184,368 L 180,346 M 188,368 L 195,348"
              stroke="#cbb68e" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

      // Layer 3: The Pink-Fleshed & Bone-Stripped Reaper Swinging the Scythe
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Skeletal Pelvis & Ribcage -->
          <path d="M 126,154 L 174,154 L 168,218 L 132,218 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <g stroke="#14110e" stroke-width="2.8">
            <line x1="130" y1="168" x2="170" y2="168"/>
            <line x1="131" y1="180" x2="169" y2="180"/>
            <line x1="132" y1="192" x2="168" y2="192"/>
          </g>
          <line x1="150" y1="145" x2="150" y2="236" stroke="#14110e" stroke-width="4.5"/>

          <!-- Striding Skeletal Legs -->
          <path d="M 134,226 L 112,292 L 102,356 L 116,356 L 126,294 L 146,232 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 156,226 L 182,288 L 194,354 L 208,354 L 194,284 L 168,226 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>

          <!-- Bony Arms Gripping Long Scythe Handle -->
          <path d="M 128,158 L 96,196 L 122,226" fill="none" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>
          <path d="M 172,158 L 192,196 L 166,222" fill="none" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>

          <!-- Grinning Skull Head -->
          <path d="M 132,114 C 132,94 168,94 168,114 C 168,132 160,148 150,148 C 140,148 132,132 132,114 Z"
                fill="#e8dcc4" stroke="#14110e" stroke-width="3"/>
          <circle cx="142" cy="116" r="5.5" fill="#14110e"/><circle cx="142" cy="116" r="1.5" fill="#9e3329"/>
          <circle cx="158" cy="116" r="5.5" fill="#14110e"/><circle cx="158" cy="116" r="1.5" fill="#9e3329"/>
          <polygon points="150,122 146,130 154,130" fill="#14110e"/>
          <path d="M 138,136 L 162,136 M 142,133 L 142,141 M 147,133 L 147,141 M 153,133 L 153,141 M 158,133 L 158,141"
                stroke="#14110e" stroke-width="2"/>

          <!-- Massive Crimson & Steel Reaper Scythe -->
          <line x1="88" y1="242" x2="226" y2="176" stroke="#14110e" stroke-width="6" stroke-linecap="round"/>
          <line x1="88" y1="242" x2="226" y2="176" stroke="#8c734b" stroke-width="2.5"/>
          <path d="M 88,242 C 58,285 96,336 168,324 C 118,318 92,282 104,244 Z"
                fill="#9e3329" stroke="#14110e" stroke-width="3"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Crowned King's Head & Mitred Bishop's Head in the Dirt
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 18)">
          <!-- Severed Crowned Head (Left) -->
          <g transform="translate(74, 384)">
            <circle cx="0" cy="0" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
            <polygon points="-14,-12 -10,-26 -2,-16 4,-26 12,-16 16,-24 14,-10" fill="#d49b35" stroke="#14110e" stroke-width="2"/>
            <path d="M -8,-2 L -2,2 M 2,2 L 8,-2" stroke="#14110e" stroke-width="2"/>
            <path d="M -6,8 Q 0,4 6,8" fill="none" stroke="#14110e" stroke-width="2"/>
          </g>
          <!-- Severed Mitred Head (Right) -->
          <g transform="translate(216, 392)">
            <circle cx="0" cy="0" r="15" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
            <polygon points="-12,-10 0,-30 12,-10" fill="#2b4c63" stroke="#14110e" stroke-width="2"/>
            <line x1="0" y1="-24" x2="0" y2="-14" stroke="#d49b35" stroke-width="2"/>
            <line x1="-4" y1="-19" x2="4" y2="-19" stroke="#d49b35" stroke-width="2"/>
            <circle cx="-5" cy="-1" r="2.2" fill="#14110e"/>
            <circle cx="5" cy="-1" r="2.2" fill="#14110e"/>
          </g>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XIV',
    title: 'TEMPÉRANCE',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.33, drag: 0.88, boundX: 30, boundY: 34 },
      { accel:  0.55, drag: 0.86, boundX: 44, boundY: 40 }
    ],
    layers: [
      // Layer 1: Aged Parchment Sky & Alchemical Solar Halo
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Solar Crown Disc Behind Angel -->
        <circle cx="150" cy="108" r="52" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
        <circle cx="150" cy="108" r="38" fill="#cbb68e" stroke="#14110e" stroke-width="2"/>
        <!-- Stagnant Marsh Bank -->
        <path d="M -60,335 Q 150,318 360,335 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 2: Large Feathered Ashen Angel Wings & Dead Reeds
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Left Wing -->
        <path d="M 122,162 C 64,118 32,148 44,212 C 56,262 94,274 122,246 Z"
              fill="#dfd2bc" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 122,162 C 64,118 32,148 44,212 C 56,262 94,274 122,246 Z"
              fill="url(#woodHatch)"/>
        <!-- Right Wing -->
        <path d="M 178,162 C 236,118 268,148 256,212 C 244,262 206,274 178,246 Z"
              fill="#dfd2bc" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 178,162 C 236,118 268,148 256,212 C 244,262 206,274 178,246 Z"
              fill="url(#woodHatch)"/>
        <!-- Dried Cattails -->
        <path d="M 42,350 L 38,295 M 48,350 L 54,302" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 3: The Two-Faced Split-Robed Angel of Alchemy
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Split Crimson & Prussian Blue Robe -->
          <path d="M 114,158 L 186,158 L 204,364 L 96,364 Z" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 114,158 L 150,158 L 150,364 L 96,364 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <rect x="114" y="218" width="72" height="10" fill="#d49b35" stroke="#14110e" stroke-width="2.2"/>

          <!-- Pale Unblinking Face with Forehead Solar Disc -->
          <path d="M 131,116 C 131,98 169,98 169,116 C 169,138 160,152 150,152 C 140,152 131,138 131,116 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Curling Woodcut Hair -->
          <path d="M 130,112 C 116,118 114,142 126,148 M 170,112 C 184,118 186,142 174,148"
                fill="none" stroke="#d49b35" stroke-width="6" stroke-linecap="round"/>
          <!-- Forehead Third-Eye Sun -->
          <circle cx="150" cy="107" r="4.5" fill="#d49b35" stroke="#14110e" stroke-width="1.5"/>
          <circle cx="142" cy="120" r="3.8" fill="#14110e"/><circle cx="142" cy="120" r="1.2" fill="#e8dcc4"/>
          <circle cx="158" cy="120" r="3.8" fill="#14110e"/><circle cx="158" cy="120" r="1.2" fill="#e8dcc4"/>
          <line x1="144" y1="136" x2="156" y2="136" stroke="#14110e" stroke-width="2"/>

          <!-- Arms Holding Upper & Lower Urns -->
          <path d="M 114,168 L 88,208 L 106,214" fill="none" stroke="#dfd2bc" stroke-width="9" stroke-linecap="round"/>
          <path d="M 186,168 L 212,248 L 194,254" fill="none" stroke="#dfd2bc" stroke-width="9" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two Urns Pouring a Crimson Blood-Stream Defying Gravity
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 14)">
          <!-- Upper Blue Amphora (Left) -->
          <path d="M 94,196 L 114,196 L 122,226 L 88,226 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
          <!-- Lower Crimson Amphora (Right) -->
          <path d="M 182,254 L 204,254 L 212,286 L 176,286 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <!-- Undulating Stream of Blood/Elixir Flowing Between Urns -->
          <path d="M 116,204 C 148,198 158,256 188,256" fill="none" stroke="#14110e" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M 116,204 C 148,198 158,256 188,256" fill="none" stroke="#9e3329" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Crimson Droplets -->
          <circle cx="148" cy="236" r="2.8" fill="#9e3329"/>
          <circle cx="158" cy="248" r="2.4" fill="#9e3329"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XV',
    title: 'LE DIABLE',
    physics: [
      { accel: -0.15, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.17, drag: 0.89, boundX: 21, boundY: 25 },
      { accel:  0.36, drag: 0.88, boundX: 34, boundY: 36 },
      { accel:  0.60, drag: 0.86, boundX: 48, boundY: 44 }
    ],
    layers: [
      // Layer 1: Pitch Hell-Pit Void & Brimstone Rays
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#181310"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Smoldering Crimson Aura -->
        <circle cx="150" cy="165" r="110" fill="#7c241c" opacity="0.32"/>
        <g stroke="#9e3329" stroke-width="1.6" opacity="0.45">
          <line x1="150" y1="150" x2="10" y2="20"/>
          <line x1="150" y1="150" x2="290" y2="20"/>
          <line x1="150" y1="150" x2="10" y2="280"/>
          <line x1="150" y1="150" x2="290" y2="280"/>
        </g>
      </svg>`,

      // Layer 2: Leathery Bat Wings & Cracked Iron Pedestal
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Jagged Bat Wings -->
        <path d="M 118,148 L 32,96 L 46,158 L 28,188 L 68,196 L 84,226 L 118,204 Z"
              fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
        <path d="M 182,148 L 268,96 L 254,158 L 272,188 L 232,196 L 216,226 L 182,204 Z"
              fill="#2b4c63" stroke="#14110e" stroke-width="3.2"/>
        <!-- Stone & Iron Altar Pedestal -->
        <rect x="86" y="286" width="128" height="78" fill="#5e5749" stroke="#14110e" stroke-width="3.5"/>
        <rect x="86" y="286" width="128" height="78" fill="url(#crossHatch)"/>
        <!-- Heavy Iron Ring Anchoring Chains -->
        <circle cx="150" cy="316" r="12" fill="none" stroke="#d49b35" stroke-width="4.5"/>
      </svg>`,

      // Layer 3: The Cross-Eyed Stag-Horned Baphomet-Devil on the Pedestal
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Hairy Goat Legs & Cloven Hooves Standing on Pedestal -->
          <path d="M 122,226 L 112,282 L 128,282 L 138,226 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M 162,226 L 172,282 L 188,282 L 178,226 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>

          <!-- Scaled & Ribbed Torso with Abdominal Face (Classic Marseille Detail) -->
          <path d="M 116,144 L 184,144 L 178,232 L 122,232 Z" fill="#d49b35" stroke="#14110e" stroke-width="3.2"/>
          <path d="M 116,144 L 184,144 L 178,232 L 122,232 Z" fill="url(#woodHatch)"/>
          <!-- Creepy Grimacing Face on Belly -->
          <circle cx="140" cy="188" r="3.5" fill="#14110e"/>
          <circle cx="160" cy="188" r="3.5" fill="#14110e"/>
          <path d="M 136,204 Q 150,214 164,204" fill="none" stroke="#9e3329" stroke-width="3"/>

          <!-- Left Hand Holding Smoking Hellfire Torch -->
          <path d="M 184,152 L 214,192 L 204,218" fill="none" stroke="#9e3329" stroke-width="9" stroke-linecap="round"/>
          <line x1="208" y1="168" x2="196" y2="246" stroke="#14110e" stroke-width="5"/>
          <path d="M 208,168 Q 198,142 212,126 Q 224,144 212,168 Z" fill="#9e3329" stroke="#14110e" stroke-width="2"/>

          <!-- Right Hand Raised in Inverted Horned Sign -->
          <path d="M 116,152 L 86,184 L 92,148" fill="none" stroke="#9e3329" stroke-width="9" stroke-linecap="round"/>

          <!-- Beast Head, Stag Antlers & Lolling Tongue -->
          <path d="M 130,108 C 130,90 170,90 170,108 C 170,130 160,144 150,144 C 140,144 130,130 130,108 Z"
                fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <!-- Branching Stag Antlers -->
          <path d="M 136,94 L 122,58 M 128,76 L 114,72 M 164,94 L 178,58 M 172,76 L 186,72"
                stroke="#d49b35" stroke-width="4" stroke-linecap="round"/>
          <!-- Cross-Eyed Red Gaze & Lolling Crimson Tongue -->
          <circle cx="142" cy="112" r="4.5" fill="#e8dcc4"/><circle cx="144" cy="112" r="2.2" fill="#9e3329"/>
          <circle cx="158" cy="112" r="4.5" fill="#e8dcc4"/><circle cx="156" cy="112" r="2.2" fill="#9e3329"/>
          <path d="M 140,128 L 160,128" stroke="#14110e" stroke-width="2.5"/>
          <path d="M 146,128 L 146,144 Q 150,149 154,144 L 154,128 Z" fill="#9e3329" stroke="#14110e" stroke-width="1.8"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two Chained, Horned Imps Bound to the Pedestal
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 18)">
          <!-- Iron Chains Linking Imps to Pedestal Ring -->
          <path d="M 150,298 Q 112,324 88,336 M 150,298 Q 188,324 212,336"
                fill="none" stroke="#14110e" stroke-width="4.5" stroke-dasharray="7 3"/>

          <!-- Left Chained Imp -->
          <g transform="translate(76, 354)">
            <path d="M -16,58 L -12,12 L 12,12 L 16,58 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
            <circle cx="0" cy="-2" r="13" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
            <path d="M -8,-12 L -14,-24 L -3,-14 M 8,-12 L 14,-24 L 3,-14" fill="#14110e"/>
            <circle cx="-4" cy="-3" r="2.2" fill="#9e3329"/><circle cx="4" cy="-3" r="2.2" fill="#9e3329"/>
          </g>

          <!-- Right Chained Imp -->
          <g transform="translate(224, 354)">
            <path d="M -16,58 L -12,12 L 12,12 L 16,58 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
            <circle cx="0" cy="-2" r="13" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
            <path d="M -8,-12 L -14,-24 L -3,-14 M 8,-12 L 14,-24 L 3,-14" fill="#14110e"/>
            <circle cx="-4" cy="-3" r="2.2" fill="#9e3329"/><circle cx="4" cy="-3" r="2.2" fill="#9e3329"/>
          </g>
        </g>
      </svg>`
    ]
  }
  ,
  {
    numeral: 'XVI',
    title: 'LA MAISON DIEU',
    physics: [
      { accel: -0.15, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.18, drag: 0.89, boundX: 22, boundY: 26 },
      { accel:  0.38, drag: 0.88, boundX: 35, boundY: 38 },
      { accel:  0.62, drag: 0.85, boundX: 50, boundY: 46 }
    ],
    layers: [
      // Layer 1: Storm-Black Sky & Jagged Crimson-Gold Lightning Bolt
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#1b1612"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Lightning Bolt Striking From Upper Left -->
        <polygon points="12,-20 96,74 64,84 148,158 118,120 144,108 58,28 84,18"
                 fill="#d49b35" stroke="#9e3329" stroke-width="2.5"/>
        <!-- Rain of Glowing Brimstone Droplets -->
        <g fill="#9e3329" stroke="#d49b35" stroke-width="1">
          <circle cx="52" cy="145" r="5"/><circle cx="242" cy="128" r="6"/>
          <circle cx="38" cy="215" r="5"/><circle cx="256" cy="204" r="5"/>
          <circle cx="64" cy="272" r="4"/><circle cx="238" cy="268" r="6"/>
        </g>
        <!-- Scorched Craggy Ground -->
        <path d="M -60,355 Q 150,335 360,355 L 360,520 L -60,520 Z" fill="#474137" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 2: Shattered Brick Tower & Blown-Off Stone Crown
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Main Stone Tower -->
        <path d="M 102,366 L 108,152 L 134,168 L 154,146 L 176,166 L 192,152 L 198,366 Z"
              fill="#8c734b" stroke="#14110e" stroke-width="3.5"/>
        <path d="M 102,366 L 108,152 L 134,168 L 154,146 L 176,166 L 192,152 L 198,366 Z"
              fill="url(#woodHatch)"/>
        <!-- Dark Arched Tower Windows -->
        <path d="M 138,215 Q 150,200 162,215 L 162,248 L 138,248 Z" fill="#14110e"/>
        <path d="M 138,285 Q 150,270 162,285 L 162,318 L 138,318 Z" fill="#14110e"/>
        <!-- Blown-Off Crown Battlement Tilting in Midair -->
        <g transform="translate(174, 102) rotate(26)">
          <path d="M -44,24 L -44,0 L -26,0 L -26,12 L -8,12 L -8,0 L 8,0 L 8,12 L 26,12 L 26,0 L 44,0 L 44,24 Z"
                fill="#d49b35" stroke="#14110e" stroke-width="3"/>
        </g>
      </svg>`,

      // Layer 3: Hellfire Erupting From the Tower Breach & Falling Architect
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Roaring Crimson & Gold Fire Plume -->
          <path d="M 112,162 C 102,118 134,92 148,68 C 156,96 188,112 186,162 Z"
                fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M 126,160 C 124,132 146,112 152,96 C 158,116 174,128 172,160 Z"
                fill="#d49b35"/>
          <!-- Left Tumbling Figure Plunging Headfirst -->
          <g transform="translate(76, 238) rotate(-145)">
            <path d="M -12,-24 L 12,-24 L 16,24 L -16,24 Z" fill="#2b4c63" stroke="#14110e" stroke-width="2.8"/>
            <circle cx="0" cy="-36" r="10" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
            <path d="M -14,-18 L -28,-34 M 14,-18 L 28,-34" stroke="#dfd2bc" stroke-width="5" stroke-linecap="round"/>
          </g>
        </g>
      </svg>`,

      // Layer 4: Foreground Screaming Crowned Builder Plummeting Toward the Rocks
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(222, 272) rotate(138)">
          <path d="M -14,-26 L 14,-26 L 18,28 L -18,28 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <circle cx="0" cy="-40" r="12" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <circle cx="-4" cy="-42" r="2.2" fill="#14110e"/>
          <circle cx="4" cy="-42" r="2.2" fill="#14110e"/>
          <ellipse cx="0" cy="-35" rx="3.5" ry="4.5" fill="#14110e"/>
          <path d="M -16,-18 L -32,-38 M 16,-18 L 32,-38" stroke="#dfd2bc" stroke-width="5.5" stroke-linecap="round"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XVII',
    title: "L'ÉTOILE",
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.56, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Midnight Indigo Sky & Eight-Pointed Blazing Occult Star
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#1f2730"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Central Great Eight-Pointed Star -->
        <g transform="translate(150, 86)">
          <polygon points="0,-54 11,-14 52,-14 18,9 32,48 0,24 -32,48 -18,9 -52,-14 -11,-14"
                   fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <polygon points="0,-32 8,-8 32,0 8,8 0,32 -8,8 -32,0 -8,-8"
                   fill="#9e3329" stroke="#14110e" stroke-width="1.8"/>
        </g>
        <!-- Seven Surrounding Lesser Stars -->
        <g fill="#dfd2bc" stroke="#14110e" stroke-width="1.4">
          <circle cx="58" cy="56" r="6"/><circle cx="242" cy="56" r="6"/>
          <circle cx="44" cy="118" r="5"/><circle cx="256" cy="118" r="5"/>
          <circle cx="84" cy="144" r="5"/><circle cx="216" cy="144" r="5"/>
          <circle cx="150" cy="158" r="5"/>
        </g>
      </svg>`,

      // Layer 2: Barren Stony Bank, Black Ibis Bird & Stagnant Pool
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M -60,295 Q 150,278 360,295 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
        <!-- Dark Rippling Pool in Foreground -->
        <path d="M -60,348 Q 150,334 360,348 L 360,520 L -60,520 Z" fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
        <path d="M -60,348 Q 150,334 360,348 L 360,520 L -60,520 Z" fill="url(#woodHatch)"/>
        <!-- Perched Black Ibis on Withered Stump (Right) -->
        <path d="M 232,298 L 246,248 L 260,298 Z" fill="#5e3a1e" stroke="#14110e" stroke-width="2.5"/>
        <path d="M 238,248 C 234,234 252,232 254,244 L 222,250 Z" fill="#14110e"/>
      </svg>`,

      // Layer 3: Kneeling Pale Star-Maiden Pouring Twin Pitchers
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Long Flowing Ochre Hair -->
          <path d="M 122,188 C 102,202 96,242 108,268 L 138,256 Z" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
          <!-- Kneeling Pale Woodcut Torso & Legs -->
          <path d="M 128,206 L 162,206 L 166,274 L 122,274 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 124,272 L 98,318 L 134,328 L 146,274 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 152,272 L 182,312 L 176,348 L 160,348 L 164,314 L 144,274 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Pale Face & Hollow Eyes -->
          <circle cx="144" cy="186" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="138" cy="185" r="3" fill="#14110e"/><circle cx="149" cy="185" r="3" fill="#14110e"/>
          <line x1="140" y1="194" x2="147" y2="194" stroke="#14110e" stroke-width="2"/>
          <!-- Arms Holding Pitchers -->
          <path d="M 128,214 L 96,242" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>
          <path d="M 162,214 L 192,248" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Two Crimson Pitchers Pouring Five Streams Into Land & Water
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 14)">
          <!-- Left Pitcher & Streams onto Earth -->
          <path d="M 78,236 L 98,236 L 104,264 L 74,264 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 80,264 Q 68,296 62,324 M 88,264 Q 84,298 82,326 M 96,264 Q 98,298 102,326"
                fill="none" stroke="#dfd2bc" stroke-width="3" stroke-linecap="round"/>
          <!-- Right Pitcher & Streams into Pool -->
          <path d="M 186,242 L 206,242 L 212,270 L 182,270 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 192,270 Q 198,312 194,358 M 202,270 Q 214,312 216,358"
                fill="none" stroke="#dfd2bc" stroke-width="3" stroke-linecap="round"/>
          <!-- Concentric Ripples in Pool -->
          <ellipse cx="204" cy="364" rx="28" ry="6" fill="none" stroke="#dfd2bc" stroke-width="2"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XVIII',
    title: 'LA LUNE',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Eclipse Sky, Weeping Full-Profile Moon & Rising Blood Drops
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#1c2229"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Great Golden Moon with Profile Face Inside Disc -->
        <g transform="translate(150, 96)">
          <circle cx="0" cy="0" r="56" fill="#d49b35" stroke="#14110e" stroke-width="3.2"/>
          <!-- Crimson Rays -->
          <g stroke="#9e3329" stroke-width="2.8">
            <line x1="0" y1="-74" x2="0" y2="-58"/><line x1="0" y1="58" x2="0" y2="74"/>
            <line x1="-74" y1="0" x2="-58" y2="0"/><line x1="58" y1="0" x2="74" y2="0"/>
            <line x1="-52" y1="-52" x2="-40" y2="-40"/><line x1="52" y1="-52" x2="40" y2="-40"/>
          </g>
          <!-- Sorrowful Lunar Profile Face -->
          <path d="M -8,-34 C -28,-24 -28,24 -8,34 L -16,16 L -24,8 L -14,2 L -18,-10 Z"
                fill="#cbb68e" stroke="#14110e" stroke-width="2.2"/>
          <circle cx="-12" cy="-12" r="3" fill="#14110e"/>
        </g>
        <!-- Upside-Down Crimson Tears Rising Toward the Moon (Classic Marseille Detail) -->
        <g fill="#9e3329" stroke="#14110e" stroke-width="1.4">
          <path d="M 88,168 L 83,182 A 5,5 0 1,0 93,182 Z"/>
          <path d="M 150,178 L 145,192 A 5,5 0 1,0 155,192 Z"/>
          <path d="M 212,168 L 207,182 A 5,5 0 1,0 217,182 Z"/>
        </g>
      </svg>`,

      // Layer 2: Twin Watchtowers & Winding Midnight Path
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <path d="M -60,268 Q 150,252 360,268 L 360,520 L -60,520 Z" fill="#677064" stroke="#14110e" stroke-width="3.2"/>
        <!-- Left & Right Watchtowers -->
        <rect x="26" y="168" width="44" height="106" fill="#8c734b" stroke="#14110e" stroke-width="3"/>
        <polygon points="22,168 48,142 74,168" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
        <rect x="230" y="168" width="44" height="106" fill="#8c734b" stroke="#14110e" stroke-width="3"/>
        <polygon points="226,168 252,142 278,168" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
      </svg>`,

      // Layer 3: Two Gaunt Howling Hounds Baying at the Bleeding Moon
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 6)">
          <!-- Left Pale Dog Howling Upward -->
          <path d="M 46,326 L 56,274 L 44,246 L 62,254 L 78,278 L 86,326 L 72,326 L 68,298 L 58,326 Z"
                fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="55" cy="256" r="2.8" fill="#9e3329"/>
          <!-- Right Dark Wolf Howling Upward -->
          <path d="M 254,326 L 244,274 L 256,246 L 238,254 L 222,278 L 214,326 L 228,326 L 232,298 L 242,326 Z"
                fill="#2b4c63" stroke="#14110e" stroke-width="3"/>
          <circle cx="245" cy="256" r="2.8" fill="#d49b35"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Black Swamp Pool & Giant Crimson Crawfish Emerging
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 14)">
          <!-- Stagnant Dark Marsh Pool -->
          <ellipse cx="150" cy="368" rx="135" ry="42" fill="#18232c" stroke="#14110e" stroke-width="3.2"/>
          <!-- Giant Armoured Crimson Crawfish/Lobster -->
          <ellipse cx="150" cy="366" rx="24" ry="34" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
          <path d="M 134,344 L 114,322 L 128,316 L 138,334 M 166,344 L 186,322 L 172,316 L 162,334"
                fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 128,360 L 106,356 M 128,372 L 106,376 M 172,360 L 194,356 M 172,372 L 194,376"
                stroke="#14110e" stroke-width="3" stroke-linecap="round"/>
          <circle cx="143" cy="336" r="2.5" fill="#d49b35"/><circle cx="157" cy="336" r="2.5" fill="#d49b35"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XIX',
    title: 'LE SOLEIL',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.55, drag: 0.86, boundX: 44, boundY: 40 }
    ],
    layers: [
      // Layer 1: Scorched Ochre Sky & Blazing Staring Sun Face
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Blazing Woodcut Sun -->
        <g transform="translate(150, 102)">
          <!-- Alternating Straight & Wavy Rays -->
          <g stroke="#9e3329" stroke-width="3">
            <line x1="0" y1="-84" x2="0" y2="84"/><line x1="-84" y1="0" x2="84" y2="0"/>
            <line x1="-60" y1="-60" x2="60" y2="60"/><line x1="60" y1="-60" x2="-60" y2="60"/>
          </g>
          <circle cx="0" cy="0" r="46" fill="#d49b35" stroke="#14110e" stroke-width="3.2"/>
          <!-- Stern Unblinking Sun Face -->
          <circle cx="-14" cy="-8" r="4" fill="#14110e"/><circle cx="14" cy="-8" r="4" fill="#14110e"/>
          <path d="M -12,14 Q 0,20 12,14" fill="none" stroke="#14110e" stroke-width="2.5"/>
        </g>
        <!-- Falling Golden Sparks -->
        <g fill="#d49b35" stroke="#14110e" stroke-width="1.2">
          <circle cx="76" cy="182" r="4.5"/><circle cx="224" cy="182" r="4.5"/>
          <circle cx="114" cy="204" r="4"/><circle cx="186" cy="204" r="4"/>
        </g>
      </svg>`,

      // Layer 2: High Brick Enclosure Wall & Parched Ground
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="218" width="420" height="68" fill="#9e3329" stroke="#14110e" stroke-width="3.2"/>
        <rect x="-60" y="218" width="420" height="68" fill="url(#crossHatch)"/>
        <rect x="-60" y="286" width="420" height="220" fill="#7c6848" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 3: Two Pale Children Embracing Before the Wall
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 8)">
          <!-- Left Child -->
          <path d="M 88,266 L 122,266 L 126,356 L 84,356 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="105" cy="244" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 90,236 Q 105,220 120,236" fill="none" stroke="#d49b35" stroke-width="6"/>
          <circle cx="100" cy="243" r="2.6" fill="#14110e"/><circle cx="110" cy="243" r="2.6" fill="#14110e"/>

          <!-- Right Child -->
          <path d="M 178,266 L 212,266 L 216,356 L 174,356 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="195" cy="244" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 180,236 Q 195,220 210,236" fill="none" stroke="#2b4c63" stroke-width="6"/>
          <circle cx="190" cy="243" r="2.6" fill="#14110e"/><circle cx="200" cy="243" r="2.6" fill="#14110e"/>

          <!-- Linked Arms Forming a Circle -->
          <path d="M 122,276 Q 150,288 178,276" fill="none" stroke="#dfd2bc" stroke-width="8" stroke-linecap="round"/>
          <path d="M 122,276 Q 150,288 178,276" fill="none" stroke="#14110e" stroke-width="2.5"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Sunflowers & Ring of Solar Stones
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 16)">
          <!-- Left Sunflower -->
          <line x1="48" y1="395" x2="54" y2="338" stroke="#14110e" stroke-width="4"/>
          <circle cx="54" cy="332" r="16" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="54" cy="332" r="8" fill="#14110e"/>
          <!-- Right Sunflower -->
          <line x1="252" y1="395" x2="246" y2="338" stroke="#14110e" stroke-width="4"/>
          <circle cx="246" cy="332" r="16" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="246" cy="332" r="8" fill="#14110e"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XX',
    title: 'LE JUGEMENT',
    physics: [
      { accel: -0.15, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.17, drag: 0.89, boundX: 21, boundY: 25 },
      { accel:  0.35, drag: 0.88, boundX: 32, boundY: 35 },
      { accel:  0.58, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Apocalyptic Cloudburst & Blazing Heavenly Rays
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#231e19"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#crossHatch)"/>
        <!-- Cloud Bank & Golden Trumpet Rays -->
        <path d="M 35,142 Q 85,112 150,132 Q 215,112 265,142 L 265,168 L 35,168 Z"
              fill="#cbb68e" stroke="#14110e" stroke-width="3"/>
        <polygon points="150,148 56,285 244,285" fill="#d49b35" opacity="0.26"/>
        <!-- Cracked Graveyard Earth -->
        <rect x="-60" y="315" width="420" height="200" fill="#5e5749" stroke="#14110e" stroke-width="3.2"/>
      </svg>`,

      // Layer 2: Winged Archangel Sounding the Cross-Banner Trumpet
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Crimson & Gold Angel Wings -->
        <path d="M 122,82 C 66,44 42,78 62,126 L 122,118 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
        <path d="M 178,82 C 234,44 258,78 238,126 L 178,118 Z" fill="#9e3329" stroke="#14110e" stroke-width="3"/>
        <!-- Angel Head & Halo -->
        <circle cx="150" cy="72" r="24" fill="none" stroke="#d49b35" stroke-width="3"/>
        <circle cx="150" cy="74" r="15" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
        <!-- Long Brass Last-Trumpet & Cross Pennant -->
        <polygon points="150,84 138,176 162,176" fill="#d49b35" stroke="#14110e" stroke-width="2.8"/>
        <rect x="156" y="114" width="38" height="32" fill="#e8dcc4" stroke="#14110e" stroke-width="2.2"/>
        <line x1="175" y1="118" x2="175" y2="142" stroke="#9e3329" stroke-width="4"/>
        <line x1="163" y1="130" x2="187" y2="130" stroke="#9e3329" stroke-width="4"/>
      </svg>`,

      // Layer 3: Three Pale Corpses Rising From Open Stone Coffins
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 8)">
          <!-- Left Risen Figure -->
          <path d="M 52,332 L 58,266 L 84,266 L 90,332 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <circle cx="71" cy="248" r="13" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="67" cy="247" r="2.2" fill="#14110e"/><circle cx="75" cy="247" r="2.2" fill="#14110e"/>

          <!-- Right Risen Figure -->
          <path d="M 210,332 L 216,266 L 242,266 L 248,332 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <circle cx="229" cy="248" r="13" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="225" cy="247" r="2.2" fill="#14110e"/><circle cx="233" cy="247" r="2.2" fill="#14110e"/>

          <!-- Center Risen Figure Seen From Behind (Classic Marseille Composition) -->
          <path d="M 128,342 L 134,258 L 166,258 L 172,342 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <circle cx="150" cy="238" r="15" fill="#dfd2bc" stroke="#14110e" stroke-width="2.8"/>
          <path d="M 134,268 L 114,232 M 166,268 L 186,232" stroke="#dfd2bc" stroke-width="7" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Open Stone Sarcophagus & Skeletal Hands
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 16)">
          <!-- Open Stone Coffin Rim -->
          <polygon points="88,334 212,334 226,396 74,396" fill="#2b4c63" stroke="#14110e" stroke-width="3.5"/>
          <polygon points="102,342 198,342 206,362 94,362" fill="#14110e"/>
        </g>
      </svg>`
    ]
  },

  {
    numeral: 'XXI',
    title: 'LE MONDE',
    physics: [
      { accel: -0.14, drag: 0.90, boundX: 16, boundY: 20 },
      { accel:  0.16, drag: 0.89, boundX: 20, boundY: 24 },
      { accel:  0.34, drag: 0.88, boundX: 31, boundY: 34 },
      { accel:  0.56, drag: 0.86, boundX: 46, boundY: 42 }
    ],
    layers: [
      // Layer 1: Aged Parchment Sky & Four Evangelist Beasts in the Corners
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <rect x="-60" y="-60" width="420" height="580" fill="#cbb68e"/>
        <rect x="-60" y="-60" width="420" height="580" fill="url(#woodHatch)"/>
        <!-- Top Left: Angel / Man -->
        <g transform="translate(46, 54)">
          <circle cx="0" cy="0" r="22" fill="#dfd2bc" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="-5" cy="-3" r="2.2" fill="#14110e"/><circle cx="5" cy="-3" r="2.2" fill="#14110e"/>
        </g>
        <!-- Top Right: Eagle -->
        <g transform="translate(254, 54)">
          <circle cx="0" cy="0" r="22" fill="#2b4c63" stroke="#14110e" stroke-width="2.5"/>
          <polygon points="-8,0 10,-6 4,8" fill="#d49b35"/>
        </g>
        <!-- Bottom Left: Winged Bull -->
        <g transform="translate(46, 354)">
          <circle cx="0" cy="0" r="22" fill="#9e3329" stroke="#14110e" stroke-width="2.5"/>
          <path d="M -10,-12 Q -16,-24 -4,-16 M 10,-12 Q 16,-24 4,-16" fill="none" stroke="#e8dcc4" stroke-width="2.5"/>
        </g>
        <!-- Bottom Right: Winged Lion -->
        <g transform="translate(254, 354)">
          <circle cx="0" cy="0" r="22" fill="#d49b35" stroke="#14110e" stroke-width="2.5"/>
          <circle cx="-5" cy="-3" r="2.2" fill="#14110e"/><circle cx="5" cy="-3" r="2.2" fill="#14110e"/>
        </g>
      </svg>`,

      // Layer 2: Great Oval Laurel & Thorn Mandorla Wreath
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <!-- Outer Laurel Wreath Ring -->
        <ellipse cx="150" cy="205" rx="92" ry="136" fill="none" stroke="#14110e" stroke-width="22"/>
        <ellipse cx="150" cy="205" rx="92" ry="136" fill="none" stroke="#677064" stroke-width="15"/>
        <ellipse cx="150" cy="205" rx="92" ry="136" fill="none" stroke="#d49b35" stroke-width="4" stroke-dasharray="10 12"/>
        <!-- Crimson Ribbons Tying Top & Bottom of Wreath -->
        <path d="M 126,68 L 150,82 L 174,68 L 164,54 L 150,66 L 136,54 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.2"/>
        <path d="M 126,342 L 150,328 L 174,342 L 164,356 L 150,344 L 136,356 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.2"/>
      </svg>`,

      // Layer 3: The Dancing Androgynous World-Dancer Inside the Mandorla
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 4)">
          <!-- Pale Dancing Body with Crossed Leg -->
          <path d="M 136,158 L 164,158 L 160,224 L 140,224 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Standing Left Leg -->
          <path d="M 142,224 L 144,298 L 156,298 L 154,224 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Crossed Right Leg -->
          <path d="M 152,224 L 176,248 L 136,274 L 130,264 L 160,246 L 144,230 Z" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <!-- Flowing Crimson Scarf Draped Across Dancer -->
          <path d="M 110,174 Q 150,152 192,188 Q 168,236 122,226 Z" fill="#9e3329" stroke="#14110e" stroke-width="2.8"/>
          <!-- Pale Head & Golden Curls -->
          <circle cx="150" cy="134" r="16" fill="#dfd2bc" stroke="#14110e" stroke-width="3"/>
          <path d="M 134,130 C 122,136 122,154 134,158 M 166,130 C 178,136 178,154 166,158"
                fill="none" stroke="#d49b35" stroke-width="6" stroke-linecap="round"/>
          <circle cx="145" cy="133" r="2.8" fill="#14110e"/><circle cx="155" cy="133" r="2.8" fill="#14110e"/>
          <path d="M 145,142 Q 150,147 155,142" fill="none" stroke="#14110e" stroke-width="2"/>
          <!-- Raised Arms Holding Wand & Vial -->
          <path d="M 136,164 L 108,144" stroke="#dfd2bc" stroke-width="7" stroke-linecap="round"/>
          <path d="M 164,164 L 192,144" stroke="#dfd2bc" stroke-width="7" stroke-linecap="round"/>
        </g>
      </svg>`,

      // Layer 4: Foreground Wand of Creation & Crimson Elixir Vial
      `<svg viewBox="0 0 300 460" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(0, 12)">
          <!-- Left Hand Wand -->
          <line x1="94" y1="112" x2="118" y2="164" stroke="#14110e" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="94" y1="112" x2="118" y2="164" stroke="#d49b35" stroke-width="2"/>
          <!-- Right Hand Crimson Vial -->
          <ellipse cx="196" cy="136" rx="7" ry="11" fill="#9e3329" stroke="#14110e" stroke-width="2.2"/>
          <rect x="193" y="121" width="6" height="5" fill="#d49b35" stroke="#14110e" stroke-width="1.5"/>
        </g>
      </svg>`
    ]
  }


];
