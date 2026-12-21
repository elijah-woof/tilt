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
];
