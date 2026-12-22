(window.FS2_SETS = window.FS2_SETS || []).push({
  key: 'autumn-park',
  name: 'Autumn in the Park',
  sheetTint: '#f6ead2',
  sheetInk: '#8a4a1e',
  scene: `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7de"/><stop offset="0.55" stop-color="#f3ecd4"/><stop offset="1" stop-color="#f5dcb4"/></linearGradient>
<radialGradient id="gl" cx="0.12" cy="0.06" r="0.7"><stop offset="0" stop-color="#fff8dc" stop-opacity="0.95"/><stop offset="0.45" stop-color="#fff8dc" stop-opacity="0.3"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>
<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6d19e"/><stop offset="0.3" stop-color="#c2ba6d"/><stop offset="0.7" stop-color="#a39d56"/><stop offset="1" stop-color="#877f45"/></linearGradient>
<linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dbb4"/><stop offset="0.6" stop-color="#dcc493"/><stop offset="1" stop-color="#c6a979"/></linearGradient>
<linearGradient id="trk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a68a70"/><stop offset="0.45" stop-color="#7c5e47"/><stop offset="1" stop-color="#4c372a"/></linearGradient>
<radialGradient id="sh" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#3b3420" stop-opacity="0.45"/><stop offset="1" stop-color="#3b3420" stop-opacity="0"/></radialGradient>
<linearGradient id="roof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d7e69"/><stop offset="0.5" stop-color="#46674f"/><stop offset="1" stop-color="#314f3d"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98e5f"/><stop offset="1" stop-color="#8a6242"/></linearGradient>
<linearGradient id="cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fdf8ea"/><stop offset="0.6" stop-color="#ede2c6"/><stop offset="1" stop-color="#c7b78c"/></linearGradient>
<radialGradient id="pl" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6cf" stop-opacity="0.55"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
<radialGradient id="vg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#5e5526" stop-opacity="0"/><stop offset="0.7" stop-color="#5e5526" stop-opacity="0.08"/><stop offset="1" stop-color="#5e5526" stop-opacity="0.24"/></radialGradient>
<linearGradient id="vfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e5526" stop-opacity="0"/><stop offset="1" stop-color="#5e5526" stop-opacity="0.14"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8dc" stop-opacity="0.35"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></linearGradient>
<g id="cw"><circle r="80"/><circle cx="-62" cy="18" r="58"/><circle cx="60" cy="12" r="60"/><circle cx="-24" cy="-56" r="58"/><circle cx="34" cy="-50" r="52"/><circle cx="-100" cy="-8" r="40"/><circle cx="104" cy="-14" r="42"/><circle cx="2" cy="-102" r="44"/></g>
<g id="sd"><circle cx="40" cy="30" r="64"/><circle cx="96" cy="-6" r="40"/><circle cx="6" cy="-70" r="40"/></g>
<g id="hl"><circle cx="-38" cy="-64" r="36"/><circle cx="-92" cy="-14" r="24"/><circle cx="14" cy="-96" r="22"/></g>
<path id="lf" d="M0 -5 C4 -3 4 3 0 5 C-4 3 -4 -3 0 -5Z"/>
<path id="st" d="M-6 0C-7 -5 -2 -8 3 -7C8 -6 9 -2 7 1C5 5 -3 5 -6 0Z"/>
<g id="tf" fill="none" stroke-width="1.8" stroke-linecap="round"><path d="M0 0Q-3 -8 -7 -12M0 0Q1 -10 0 -16M0 0Q4 -8 8 -11"/></g>
<g id="cl"><rect width="8" height="60" fill="url(#cg)"/><rect x="-2" width="12" height="4" fill="#fdf9ec"/><rect x="-2" y="56" width="12" height="4" fill="#cdbf9b"/><rect x="5" y="4" width="3" height="52" fill="#b9aa84" opacity="0.5"/></g>
<rect id="bl" width="2.4" height="15" fill="#f6efdc"/>
<g id="bn"><ellipse cy="4" rx="66" ry="7" fill="url(#sh)"/><rect x="-56" y="-18" width="6" height="20" fill="#4f3a2b"/><rect x="50" y="-18" width="6" height="20" fill="#4f3a2b"/><rect x="-62" y="-24" width="124" height="8" fill="url(#wood)"/><rect x="-62" y="-24" width="124" height="2" fill="#e6c294"/><rect x="-58" y="-62" width="5" height="40" fill="#4f3a2b"/><rect x="53" y="-62" width="5" height="40" fill="#4f3a2b"/><rect x="-60" y="-56" width="120" height="7" fill="url(#wood)"/><rect x="-60" y="-44" width="120" height="7" fill="url(#wood)"/></g>
<g id="lp"><ellipse cy="3" rx="16" ry="4" fill="url(#sh)"/><rect x="-3" y="-150" width="6" height="150" fill="#3f4b44"/><rect x="-1" y="-150" width="2" height="150" fill="#6f7d74" opacity="0.6"/><rect x="-9" y="-6" width="18" height="8" fill="#2f3a35"/><rect x="-8" y="-156" width="16" height="7" fill="#2f3a35"/><path d="M-11 -156 L-7 -172 L7 -172 L11 -156Z" fill="#3f4b44"/><path d="M-6 -160 L-4 -168 L4 -168 L6 -160Z" fill="#fff4c8"/></g>
</defs>

<!-- sky and warm glow -->
<rect width="1200" height="560" fill="url(#sky)"/>
<rect width="1200" height="560" fill="url(#gl)"/>

<!-- distant crowns, pale, behind the town -->
<use href="#cw" fill="#cbc7a2" transform="translate(600 500) scale(0.32)"/>
<use href="#cw" fill="#d5cfa8" transform="translate(640 494) scale(0.26)"/>
<use href="#cw" fill="#cbc7a2" transform="translate(560 506) scale(0.22)"/>
<use href="#cw" fill="#d2cca6" transform="translate(820 500) scale(0.3)"/>
<use href="#cw" fill="#cbc7a2" transform="translate(1140 500) scale(0.28)"/>
<use href="#cw" fill="#d5cfa8" transform="translate(30 498) scale(0.3)"/>

<!-- distant town: houses and a church spire, pale -->
<rect x="20" y="488" width="70" height="72" fill="#dcd6bd"/>
<path d="M14 490 L55 456 L96 490Z" fill="#c4b898"/>
<rect x="110" y="500" width="60" height="60" fill="#d6cfb5"/>
<path d="M104 502 L140 472 L176 502Z" fill="#bcb193"/>
<rect x="182" y="478" width="54" height="82" fill="#e0d9c2"/>
<rect x="250" y="496" width="80" height="64" fill="#d4ccb2"/>
<path d="M244 498 L290 468 L336 498Z" fill="#bfb496"/>
<rect x="346" y="470" width="44" height="90" fill="#d9d1b8"/>
<rect x="342" y="458" width="52" height="14" fill="#cbc1a4"/>
<rect x="410" y="486" width="70" height="74" fill="#dcd5bc"/>
<path d="M404 488 L445 458 L486 488Z" fill="#c3b99b"/>
<rect x="700" y="486" width="66" height="74" fill="#d9d2b9"/>
<path d="M694 488 L733 458 L772 488Z" fill="#c2b99c"/>
<rect x="780" y="470" width="60" height="90" fill="#dfd8c0"/>
<rect x="860" y="496" width="90" height="64" fill="#d3cbb1"/>
<path d="M862 496 L905 420 L948 496Z" fill="#b9b09a"/>
<rect x="902" y="400" width="6" height="22" fill="#a79f88"/>
<rect x="968" y="484" width="64" height="76" fill="#dbd4bb"/>
<path d="M962 486 L1000 458 L1038 486Z" fill="#c3b99b"/>
<rect x="1050" y="476" width="54" height="84" fill="#d7d0b6"/>
<rect x="1116" y="490" width="84" height="70" fill="#dcd5bc"/>
<path d="M1110 492 L1158 462 L1206 492Z" fill="#c1b89b"/>
<g fill="#9ea48a" opacity="0.45">
<rect x="34" y="510" width="12" height="14"/><rect x="60" y="510" width="12" height="14"/><rect x="34" y="536" width="12" height="14"/><rect x="60" y="536" width="12" height="14"/>
<rect x="124" y="516" width="10" height="12"/><rect x="150" y="516" width="10" height="12"/>
<rect x="196" y="494" width="10" height="12"/><rect x="196" y="520" width="10" height="12"/><rect x="196" y="540" width="10" height="12"/>
<rect x="262" y="512" width="12" height="14"/><rect x="292" y="512" width="12" height="14"/><rect x="264" y="536" width="12" height="14"/><rect x="292" y="536" width="12" height="14"/>
<rect x="358" y="484" width="10" height="12"/><rect x="372" y="500" width="10" height="12"/>
<rect x="884" y="520" width="12" height="16"/><rect x="918" y="520" width="12" height="16"/>
<rect x="982" y="500" width="12" height="14"/><rect x="1006" y="500" width="12" height="14"/>
<rect x="1064" y="494" width="10" height="12"/><rect x="1064" y="520" width="10" height="12"/>
<rect x="1130" y="510" width="12" height="14"/><rect x="1160" y="510" width="12" height="14"/><rect x="1186" y="510" width="12" height="14"/>
</g>
<path d="M0 530 C120 512 240 522 360 534 C480 516 600 522 720 536 C840 518 960 520 1080 534 C1140 526 1170 524 1200 530 L1200 560 L0 560Z" fill="#b9b884"/>

<!-- lawn -->
<rect y="540" width="1200" height="660" fill="url(#lawn)"/>
<ellipse cx="180" cy="640" rx="140" ry="22" fill="#dfd9a8" opacity="0.5"/>
<ellipse cx="760" cy="620" rx="180" ry="26" fill="#e4dfb0" opacity="0.4"/>
<ellipse cx="1040" cy="700" rx="150" ry="30" fill="#e0dba6" opacity="0.4"/>
<ellipse cx="300" cy="940" rx="200" ry="40" fill="#8d8548" opacity="0.25"/>
<ellipse cx="900" cy="1060" rx="240" ry="50" fill="#7d7540" opacity="0.2"/>
<ellipse cx="90" cy="1150" rx="160" ry="40" fill="#7a7340" opacity="0.2"/>
<polygon points="0,0 260,0 560,560 330,560" fill="url(#beam)"/>
<ellipse cx="420" cy="770" rx="330" ry="120" fill="url(#pl)"/>

<!-- far trees, pale -->
<path d="M244 552 C246 500 244 460 248 420 L258 420 C260 470 260 510 264 552Z" fill="#b59378"/>
<path d="M252 470 C240 450 232 436 226 420" fill="none" stroke="#a0806a" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="254" cy="556" rx="30" ry="6" fill="url(#sh)"/>
<use href="#cw" fill="#d8b582" transform="translate(246 356) scale(0.8)"/>
<use href="#sd" fill="#c49a6a" transform="translate(246 356) scale(0.8)"/>
<use href="#hl" fill="#eed3a2" opacity="0.85" transform="translate(246 356) scale(0.8)"/>
<path d="M449 548 C451 520 450 500 452 480 L459 480 C460 500 461 520 462 548Z" fill="#aa8468"/>
<path d="M455 500 C446 490 440 482 436 470" fill="none" stroke="#9a7a60" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="456" cy="550" rx="22" ry="5" fill="url(#sh)"/>
<use href="#cw" fill="#d19a58" transform="translate(456 440) scale(0.55)"/>
<use href="#sd" fill="#bb8246" transform="translate(456 440) scale(0.55)"/>
<use href="#hl" fill="#e8c088" opacity="0.8" transform="translate(456 440) scale(0.55)"/>
<path d="M994 552 C996 510 994 470 998 430 L1008 430 C1010 470 1010 510 1012 552Z" fill="#a48166"/>
<path d="M1002 480 C1014 460 1022 446 1030 430 M998 470 C986 456 978 444 974 430" fill="none" stroke="#8f7058" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="1004" cy="556" rx="32" ry="6" fill="url(#sh)"/>
<use href="#cw" fill="#c9854b" transform="translate(1000 380) scale(0.7)"/>
<use href="#sd" fill="#b06c3a" transform="translate(1000 380) scale(0.7)"/>
<use href="#hl" fill="#e2a866" opacity="0.85" transform="translate(1000 380) scale(0.7)"/>

<!-- bandstand, right of centre, seen whole -->
<g transform="translate(880 612)">
<ellipse cx="0" cy="-2" rx="160" ry="18" fill="url(#sh)"/>
<rect x="-78" y="-12" width="156" height="12" fill="#d8ccab"/>
<rect x="-92" y="-4" width="184" height="4" fill="#b2a57f"/>
<rect x="-112" y="-42" width="224" height="30" fill="#ebe1c7"/>
<rect x="-112" y="-42" width="224" height="4" fill="#fdf9ec"/>
<rect x="-112" y="-16" width="224" height="4" fill="#bcad89"/>
<line x1="-112" y1="-32" x2="112" y2="-32" stroke="#cbbd98" stroke-width="1"/>
<line x1="-112" y1="-24" x2="112" y2="-24" stroke="#cbbd98" stroke-width="1"/>
<use href="#cl" transform="translate(-100 -100)"/>
<use href="#cl" transform="translate(-70 -100)"/>
<use href="#cl" transform="translate(-40 -100)"/>
<use href="#cl" transform="translate(40 -100)"/>
<use href="#cl" transform="translate(70 -100)"/>
<use href="#cl" transform="translate(100 -100)"/>
<rect x="-114" y="-112" width="228" height="11" fill="#f6efdc"/>
<rect x="-114" y="-103" width="228" height="3" fill="#d6c9a6"/>
<rect x="-96" y="-66" width="52" height="3" fill="#f6efdc"/>
<rect x="-96" y="-48" width="52" height="3" fill="#f6efdc"/>
<rect x="44" y="-66" width="52" height="3" fill="#f6efdc"/>
<rect x="44" y="-48" width="52" height="3" fill="#f6efdc"/>
<use href="#bl" transform="translate(-92 -63)"/><use href="#bl" transform="translate(-84 -63)"/><use href="#bl" transform="translate(-76 -63)"/><use href="#bl" transform="translate(-68 -63)"/><use href="#bl" transform="translate(-60 -63)"/><use href="#bl" transform="translate(-52 -63)"/>
<use href="#bl" transform="translate(48 -63)"/><use href="#bl" transform="translate(56 -63)"/><use href="#bl" transform="translate(64 -63)"/><use href="#bl" transform="translate(72 -63)"/><use href="#bl" transform="translate(80 -63)"/><use href="#bl" transform="translate(88 -63)"/>
<path d="M-128 -112 C-112 -162 -62 -198 0 -202 C62 -198 112 -162 128 -112Z" fill="url(#roof)"/>
<path d="M0 -202 C62 -198 112 -162 128 -112 L0 -112Z" fill="#22382d" opacity="0.4"/>
<path d="M-100 -150 C-80 -176 -50 -190 -20 -196" fill="none" stroke="#9cc4a6" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
<path d="M-128 -112 C-112 -162 -62 -198 0 -202 C62 -198 112 -162 128 -112" fill="none" stroke="#d9b466" stroke-width="2.4"/>
<line x1="0" y1="-202" x2="-120" y2="-116" stroke="#2a4637" stroke-width="1.5" opacity="0.5"/>
<line x1="0" y1="-202" x2="-66" y2="-122" stroke="#2a4637" stroke-width="1.5" opacity="0.5"/>
<line x1="0" y1="-202" x2="66" y2="-122" stroke="#2a4637" stroke-width="1.5" opacity="0.5"/>
<line x1="0" y1="-202" x2="120" y2="-116" stroke="#2a4637" stroke-width="1.5" opacity="0.5"/>
<rect x="-130" y="-116" width="260" height="6" fill="#efe6cb"/>
<circle cx="-120" cy="-110" r="5" fill="#efe6cb"/><circle cx="-100" cy="-110" r="5" fill="#efe6cb"/><circle cx="-80" cy="-110" r="5" fill="#efe6cb"/><circle cx="-60" cy="-110" r="5" fill="#efe6cb"/><circle cx="-40" cy="-110" r="5" fill="#efe6cb"/><circle cx="-20" cy="-110" r="5" fill="#efe6cb"/><circle cx="0" cy="-110" r="5" fill="#efe6cb"/><circle cx="20" cy="-110" r="5" fill="#efe6cb"/><circle cx="40" cy="-110" r="5" fill="#efe6cb"/><circle cx="60" cy="-110" r="5" fill="#efe6cb"/><circle cx="80" cy="-110" r="5" fill="#efe6cb"/><circle cx="100" cy="-110" r="5" fill="#efe6cb"/><circle cx="120" cy="-110" r="5" fill="#efe6cb"/>
<rect x="-2" y="-236" width="4" height="34" fill="#d9b466"/>
<circle cx="0" cy="-240" r="6" fill="#e8c77a"/>
</g>

<!-- benches -->
<use href="#bn" transform="translate(300 720)"/>
<use href="#bn" transform="translate(960 800) scale(-1.1 1.1)"/>

<!-- gravel path, lazy S, narrow at horizon -->
<path d="M592 552 C585 640 592 680 590 710 C586 790 470 830 480 880 C490 940 620 1000 560 1050 C520 1090 420 1130 400 1200 L860 1200 C820 1120 780 1090 760 1050 C720 980 600 930 580 880 C560 830 700 790 690 710 C686 670 612 640 612 552Z" fill="#a8966c" stroke="#a8966c" stroke-width="14" stroke-linejoin="round"/>
<path d="M592 552 C585 640 592 680 590 710 C586 790 470 830 480 880 C490 940 620 1000 560 1050 C520 1090 420 1130 400 1200 L860 1200 C820 1120 780 1090 760 1050 C720 980 600 930 580 880 C560 830 700 790 690 710 C686 670 612 640 612 552Z" fill="url(#gv)"/>
<g fill="#f2e7c8">
<use href="#st" transform="translate(615 600) rotate(10) scale(0.8)"/><use href="#st" transform="translate(630 640) rotate(-20) scale(1)"/><use href="#st" transform="translate(606 684) rotate(30) scale(0.7)"/><use href="#st" transform="translate(640 722) rotate(-40) scale(1.1)"/><use href="#st" transform="translate(612 764) rotate(15) scale(0.9)"/><use href="#st" transform="translate(568 806) rotate(-10) scale(0.8)"/><use href="#st" transform="translate(546 842) rotate(25) scale(1)"/><use href="#st" transform="translate(522 884) rotate(-30) scale(1.2)"/><use href="#st" transform="translate(574 906) rotate(50) scale(0.7)"/><use href="#st" transform="translate(602 944) rotate(-15) scale(1)"/><use href="#st" transform="translate(540 984) rotate(35) scale(0.9)"/><use href="#st" transform="translate(524 1016) rotate(-5) scale(1.3)"/><use href="#st" transform="translate(566 1054) rotate(60) scale(1.1)"/><use href="#st" transform="translate(600 1082) rotate(-45) scale(0.9)"/><use href="#st" transform="translate(520 1124) rotate(20) scale(1.2)"/><use href="#st" transform="translate(478 1156) rotate(-25) scale(1)"/><use href="#st" transform="translate(568 1176) rotate(10) scale(0.8)"/><use href="#st" transform="translate(642 1140) rotate(-60) scale(1.1)"/><use href="#st" transform="translate(700 1100) rotate(30) scale(0.9)"/><use href="#st" transform="translate(732 1064) rotate(-10) scale(1.2)"/><use href="#st" transform="translate(656 1022) rotate(45) scale(0.8)"/><use href="#st" transform="translate(690 980) rotate(-35) scale(1)"/><use href="#st" transform="translate(766 1132) rotate(15) scale(1.4)"/><use href="#st" transform="translate(700 1190) rotate(-20) scale(0.9)"/><use href="#st" transform="translate(470 1186) rotate(40) scale(1.1)"/>
</g>
<g fill="#957f57">
<use href="#st" transform="translate(580 650) rotate(20) scale(0.9)"/><use href="#st" transform="translate(624 700) rotate(-30) scale(0.7)"/><use href="#st" transform="translate(556 822) rotate(35) scale(0.8)"/><use href="#st" transform="translate(594 870) rotate(-10) scale(1)"/><use href="#st" transform="translate(540 920) rotate(45) scale(0.9)"/><use href="#st" transform="translate(640 930) rotate(-50) scale(0.8)"/><use href="#st" transform="translate(556 1000) rotate(25) scale(1.1)"/><use href="#st" transform="translate(610 1034) rotate(-20) scale(0.8)"/><use href="#st" transform="translate(616 1120) rotate(15) scale(1.4)"/><use href="#st" transform="translate(500 1080) rotate(-35) scale(0.9)"/><use href="#st" transform="translate(690 1160) rotate(30) scale(1)"/><use href="#st" transform="translate(744 1000) rotate(-40) scale(0.8)"/><use href="#st" transform="translate(650 1080) rotate(10) scale(0.7)"/><use href="#st" transform="translate(510 1172) rotate(-15) scale(0.8)"/><use href="#st" transform="translate(720 1040) rotate(22) scale(0.9)"/>
</g>
<g fill="#cbb88f">
<use href="#st" transform="translate(590 600) scale(1.2)"/><use href="#st" transform="translate(588 650) rotate(10) scale(1.2)"/><use href="#st" transform="translate(591 700) rotate(-10) scale(1.1)"/><use href="#st" transform="translate(560 780) rotate(20) scale(1.2)"/><use href="#st" transform="translate(520 840) rotate(-15) scale(1.3)"/><use href="#st" transform="translate(478 880) rotate(30) scale(1.2)"/><use href="#st" transform="translate(486 930) rotate(-20) scale(1.3)"/><use href="#st" transform="translate(520 980) rotate(15) scale(1.2)"/><use href="#st" transform="translate(560 1030) rotate(-30) scale(1.3)"/><use href="#st" transform="translate(520 1080) rotate(25) scale(1.2)"/><use href="#st" transform="translate(470 1130) rotate(-10) scale(1.3)"/><use href="#st" transform="translate(420 1170) rotate(20) scale(1.2)"/>
<use href="#st" transform="translate(612 600) rotate(-15) scale(1.2)"/><use href="#st" transform="translate(688 700) rotate(15) scale(1.2)"/><use href="#st" transform="translate(660 760) rotate(-25) scale(1.1)"/><use href="#st" transform="translate(600 930) rotate(20) scale(1.2)"/><use href="#st" transform="translate(650 975) rotate(-10) scale(1.3)"/><use href="#st" transform="translate(700 1010) rotate(30) scale(1.2)"/><use href="#st" transform="translate(740 1040) rotate(-20) scale(1.3)"/><use href="#st" transform="translate(770 1080) rotate(15) scale(1.2)"/><use href="#st" transform="translate(800 1120) rotate(-30) scale(1.3)"/><use href="#st" transform="translate(830 1160) rotate(10) scale(1.2)"/>
</g>

<!-- near tufts -->
<g stroke="#7d7332">
<use href="#tf" transform="translate(120 620) scale(0.8)"/><use href="#tf" transform="translate(240 650) scale(0.9)"/><use href="#tf" transform="translate(380 600) scale(0.7)"/><use href="#tf" transform="translate(700 600) scale(0.8)"/><use href="#tf" transform="translate(900 640) scale(0.9)"/><use href="#tf" transform="translate(1060 680) scale(0.8)"/><use href="#tf" transform="translate(330 760) scale(1)"/><use href="#tf" transform="translate(900 780) scale(1)"/><use href="#tf" transform="translate(1120 800) scale(1.1)"/><use href="#tf" transform="translate(180 840) scale(1.1)"/><use href="#tf" transform="translate(380 870) scale(1.2)"/><use href="#tf" transform="translate(700 870) scale(1)"/><use href="#tf" transform="translate(1000 900) scale(1.1)"/><use href="#tf" transform="translate(1080 930) scale(1.2)"/><use href="#tf" transform="translate(260 1020) scale(1.4)"/><use href="#tf" transform="translate(880 1010) scale(1.4)"/><use href="#tf" transform="translate(1060 1100) scale(1.6)"/><use href="#tf" transform="translate(780 1160) scale(1.8)"/><use href="#tf" transform="translate(520 1200) scale(1.5)"/><use href="#tf" transform="translate(330 1140) scale(1.6)"/><use href="#tf" transform="translate(430 1080) scale(1.3)"/><use href="#tf" transform="translate(980 1190) scale(1.9)"/><use href="#tf" transform="translate(1150 1190) scale(1.7)"/><use href="#tf" transform="translate(170 980) scale(1.3)"/><use href="#tf" transform="translate(240 1190) scale(1.9)"/><use href="#tf" transform="translate(140 1160) scale(1.8)"/><use href="#tf" transform="translate(60 1080) scale(1.5)"/>
</g>

<!-- near left trunk and crown, cut by edge -->
<ellipse cx="150" cy="1184" rx="140" ry="18" fill="url(#sh)"/>
<path d="M28 1200 C44 1130 66 1070 76 990 C84 900 70 820 80 720 C88 630 98 560 92 470 C90 440 94 420 98 404 L150 404 C154 440 152 470 158 540 C164 630 156 700 164 800 C172 900 166 980 188 1060 C204 1120 226 1160 246 1200 Z" fill="url(#trk)"/>
<path d="M104 470 C112 580 106 700 116 820 M122 600 C128 700 124 800 132 920 M86 900 C92 980 90 1060 100 1140 M140 780 C146 860 150 960 158 1060" fill="none" stroke="#3a2a1f" stroke-width="2.5" stroke-opacity="0.35" stroke-linecap="round"/>
<path d="M90 600 C96 700 92 800 98 900 M170 1000 C180 1060 186 1120 192 1180" fill="none" stroke="#e6c9a6" stroke-width="3" stroke-opacity="0.3" stroke-linecap="round"/>
<path d="M50 1200 C70 1150 84 1120 80 1060 C76 1100 64 1140 40 1186Z" fill="#8a6c55" opacity="0.5"/>
<path d="M92 1000 C110 960 118 920 112 860 C124 900 128 940 120 1000 C112 1030 100 1040 92 1000Z" fill="#c9ab8c" opacity="0.28"/>
<path d="M80 760 C96 720 100 680 96 620 C110 670 110 720 102 770 C96 790 88 790 80 760Z" fill="#3a2a1f" opacity="0.25"/>
<path d="M120 560 C128 520 128 480 124 440 C134 480 138 520 132 566 C128 580 122 574 120 560Z" fill="#c9ab8c" opacity="0.25"/>
<path d="M144 1080 C160 1040 166 1000 160 940 C174 990 174 1040 164 1090Z" fill="#3a2a1f" opacity="0.22"/>
<ellipse cx="118" cy="640" rx="6" ry="9" fill="#3a2a1f" opacity="0.5"/>
<ellipse cx="136" cy="900" rx="5" ry="8" fill="#3a2a1f" opacity="0.5"/>
<path d="M100 440 C84 390 74 350 54 296 L61 293 C82 346 96 392 116 430Z" fill="#5c4232"/>
<path d="M126 430 C146 380 162 340 190 296 L196 300 C170 344 152 384 134 428Z" fill="#5c4232"/>
<path d="M96 476 C70 458 44 448 16 428 L18 421 C46 438 72 450 100 466Z" fill="#654a38"/>
<path d="M152 478 C180 452 210 442 242 428 L243 436 C212 448 182 460 156 488Z" fill="#654a38"/>
<path d="M62 330 C52 318 44 310 30 302 L33 296 C48 304 58 312 68 324Z" fill="#6e5140"/>
<path d="M76 344 C84 330 92 320 102 316 L104 322 C94 326 86 336 80 350Z" fill="#6e5140"/>
<path d="M176 336 C186 322 198 314 214 306 L215 312 C200 320 190 330 182 344Z" fill="#6e5140"/>
<path d="M40 404 C30 396 22 392 10 390 L10 384 C24 386 34 392 46 400Z" fill="#654a38"/>
<use href="#cw" fill="#6a3720" transform="translate(120 190) scale(1.7) rotate(-6)"/>
<use href="#sd" fill="#7b3d24" transform="translate(120 190) scale(1.7) rotate(-6)"/>
<use href="#cw" fill="#9a4f2c" transform="translate(112 176) scale(1.4) rotate(-6)"/>
<use href="#hl" fill="#c77a44" opacity="0.85" transform="translate(100 150) scale(1.3) rotate(-6)"/>
<use href="#cw" fill="#a85a30" transform="translate(36 262) scale(0.85)"/>
<use href="#cw" fill="#c0683a" transform="translate(212 228) scale(0.95)"/>
<use href="#cw" fill="#d68d4c" transform="translate(150 96) scale(0.75)"/>
<use href="#hl" fill="#eaa865" opacity="0.8" transform="translate(150 96) scale(0.75)"/>
<use href="#cw" fill="#b8603a" transform="translate(58 46) scale(0.6)"/>
<use href="#cw" fill="#c97a40" transform="translate(252 112) scale(0.62)"/>
<use href="#cw" fill="#8f4526" transform="translate(-8 178) scale(0.7)"/>
<use href="#sd" fill="#8f4526" opacity="0.6" transform="translate(252 112) scale(0.62)"/>
<use href="#hl" fill="#f0b672" opacity="0.7" transform="translate(58 46) scale(0.6)"/>
<g fill="#e8a050">
<use href="#lf" transform="translate(60 150) rotate(30) scale(2.4)"/><use href="#lf" transform="translate(150 220) rotate(-40) scale(2.6)"/><use href="#lf" transform="translate(200 140) rotate(70) scale(2.4)"/><use href="#lf" transform="translate(90 60) rotate(20) scale(2.2)"/><use href="#lf" transform="translate(20 240) rotate(-20) scale(2.5)"/><use href="#lf" transform="translate(230 290) rotate(50) scale(2.3)"/><use href="#lf" transform="translate(120 300) rotate(-70) scale(2.4)"/>
</g>
<g fill="#c4502a">
<use href="#lf" transform="translate(180 80) rotate(10) scale(2.2)"/><use href="#lf" transform="translate(40 330) rotate(60) scale(2.4)"/><use href="#lf" transform="translate(250 200) rotate(-30) scale(2.2)"/><use href="#lf" transform="translate(70 380) rotate(-10) scale(2)"/>
</g>
<g fill="#f0c070">
<use href="#lf" transform="translate(110 110) rotate(-50) scale(2)"/><use href="#lf" transform="translate(170 250) rotate(20) scale(2.3)"/><use href="#lf" transform="translate(70 200) rotate(80) scale(2.2)"/><use href="#lf" transform="translate(140 160) rotate(-15) scale(2)"/>
</g>

<!-- near right trunk and crown, gold -->
<ellipse cx="1120" cy="1184" rx="130" ry="18" fill="url(#sh)"/>
<path d="M1040 1200 C1056 1130 1076 1070 1088 990 C1096 900 1080 820 1092 720 C1100 630 1110 560 1104 470 C1102 440 1106 420 1110 404 L1162 404 C1166 440 1164 470 1170 540 C1176 630 1166 700 1176 800 C1184 900 1180 980 1200 1060 L1200 1200 Z" fill="url(#trk)"/>
<path d="M1120 480 C1128 600 1122 720 1132 840 M1150 640 C1156 740 1158 840 1150 960 M1070 880 C1076 960 1074 1060 1084 1150" fill="none" stroke="#3a2a1f" stroke-width="2.5" stroke-opacity="0.35" stroke-linecap="round"/>
<path d="M1092 620 C1098 720 1094 820 1100 920 M1060 1100 C1066 1140 1070 1170 1074 1200" fill="none" stroke="#f2dfb0" stroke-width="3" stroke-opacity="0.3" stroke-linecap="round"/>
<path d="M1116 1200 C1100 1150 1088 1120 1092 1060 C1096 1100 1110 1140 1136 1186Z" fill="#8a6c55" opacity="0.5"/>
<path d="M1150 1000 C1134 960 1126 920 1132 860 C1120 900 1116 940 1124 1000 C1132 1030 1144 1040 1150 1000Z" fill="#c9ab8c" opacity="0.28"/>
<path d="M1162 760 C1146 720 1142 680 1146 620 C1132 670 1132 720 1140 770 C1146 790 1154 790 1162 760Z" fill="#3a2a1f" opacity="0.25"/>
<path d="M1126 580 C1118 540 1118 500 1122 460 C1112 500 1108 540 1114 586 C1118 600 1124 594 1126 580Z" fill="#c9ab8c" opacity="0.25"/>
<path d="M1100 1080 C1084 1040 1078 1000 1084 940 C1070 990 1070 1040 1080 1090Z" fill="#3a2a1f" opacity="0.22"/>
<ellipse cx="1138" cy="760" rx="6" ry="9" fill="#3a2a1f" opacity="0.5"/>
<ellipse cx="1082" cy="1010" rx="5" ry="8" fill="#3a2a1f" opacity="0.5"/>
<path d="M1116 430 C1134 384 1154 352 1180 318 L1186 322 C1162 356 1144 390 1128 434Z" fill="#5c4232"/>
<path d="M1096 440 C1072 404 1046 386 1008 358 L1010 351 C1048 378 1076 398 1104 434Z" fill="#5c4232"/>
<path d="M1150 472 C1180 452 1210 440 1236 428 L1237 436 C1212 448 1184 460 1156 484Z" fill="#654a38"/>
<path d="M1100 470 C1076 456 1054 440 1030 420 L1032 413 C1056 432 1080 448 1104 462Z" fill="#654a38"/>
<path d="M1160 350 C1170 340 1178 336 1190 330 L1191 336 C1180 342 1172 346 1164 356Z" fill="#6e5140"/>
<path d="M1024 384 C1016 374 1008 370 996 368 L996 362 C1010 364 1020 370 1028 380Z" fill="#6e5140"/>
<path d="M1190 402 C1200 396 1210 392 1222 392 L1222 398 C1210 398 1200 402 1192 408Z" fill="#654a38"/>
<use href="#cw" fill="#7a5a2c" transform="translate(1070 170) scale(1.7) rotate(5)"/>
<use href="#sd" fill="#8c6a36" transform="translate(1070 170) scale(1.7) rotate(5)"/>
<use href="#cw" fill="#b08040" transform="translate(1062 160) scale(1.4) rotate(5)"/>
<use href="#hl" fill="#e0b064" opacity="0.85" transform="translate(1050 130) scale(1.3) rotate(5)"/>
<use href="#cw" fill="#a96a34" transform="translate(1150 236) scale(0.95)"/>
<use href="#cw" fill="#c48a3e" transform="translate(980 250) scale(0.9)"/>
<use href="#cw" fill="#c96f35" transform="translate(1120 80) scale(0.7)"/>
<use href="#hl" fill="#f0cc80" opacity="0.8" transform="translate(1100 60) scale(0.6)"/>
<use href="#cw" fill="#b98040" transform="translate(1212 128) scale(0.7)"/>
<use href="#cw" fill="#c08a48" transform="translate(902 168) scale(0.66)"/>
<use href="#cw" fill="#9c6630" transform="translate(1196 330) scale(0.6)"/>
<use href="#sd" fill="#8c5a2a" opacity="0.6" transform="translate(902 168) scale(0.66)"/>
<use href="#hl" fill="#e8b86a" opacity="0.7" transform="translate(1212 128) scale(0.7)"/>
<g fill="#e6a24a">
<use href="#lf" transform="translate(1000 140) rotate(30) scale(2.4)"/><use href="#lf" transform="translate(1100 200) rotate(-40) scale(2.6)"/><use href="#lf" transform="translate(1140 110) rotate(60) scale(2.4)"/><use href="#lf" transform="translate(1040 280) rotate(-20) scale(2.5)"/><use href="#lf" transform="translate(1180 260) rotate(30) scale(2.3)"/>
</g>
<g fill="#c4502a">
<use href="#lf" transform="translate(1010 60) rotate(10) scale(2.2)"/><use href="#lf" transform="translate(1080 300) rotate(-60) scale(2.4)"/>
</g>
<g fill="#f0c070">
<use href="#lf" transform="translate(1130 60) rotate(-30) scale(2)"/><use href="#lf" transform="translate(960 190) rotate(70) scale(2.3)"/><use href="#lf" transform="translate(1020 230) rotate(-10) scale(2.2)"/>
</g>

<!-- lamp posts -->
<circle cx="440" cy="482" r="46" fill="url(#pl)"/>
<use href="#lp" transform="translate(440 650)"/>
<circle cx="770" cy="502" r="50" fill="url(#pl)"/>
<use href="#lp" transform="translate(770 700) scale(1.15)"/>
<circle cx="170" cy="622" r="60" fill="url(#pl)"/>
<use href="#lp" transform="translate(170 880) scale(1.5)"/>
<circle cx="1000" cy="705" r="70" fill="url(#pl)"/>
<use href="#lp" transform="translate(1000 980) scale(1.6)"/>

<!-- foreground bench -->
<use href="#bn" transform="translate(330 1010) scale(1.45)"/>

<!-- leaf litter on lawn and path -->
<g fill="#c4602b">
<use href="#lf" transform="translate(300 760) rotate(30) scale(1.2)"/><use href="#lf" transform="translate(420 880) rotate(-40) scale(1.4)"/><use href="#lf" transform="translate(980 760) rotate(70) scale(1.2)"/><use href="#lf" transform="translate(860 1040) rotate(20) scale(1.6)"/><use href="#lf" transform="translate(180 1080) rotate(-15) scale(1.5)"/><use href="#lf" transform="translate(140 700) rotate(15) scale(1.1)"/><use href="#lf" transform="translate(940 900) rotate(-50) scale(1.2)"/><use href="#lf" transform="translate(1120 1000) rotate(40) scale(1.5)"/><use href="#lf" transform="translate(230 1000) rotate(-30) scale(1.3)"/><use href="#lf" transform="translate(760 900) rotate(60) scale(1.1)"/>
</g>
<g fill="#e0a03a">
<use href="#lf" transform="translate(620 1000) rotate(55) scale(1.3)"/><use href="#lf" transform="translate(240 900) rotate(-60) scale(1.1)"/><use href="#lf" transform="translate(1040 1130) rotate(10) scale(1.7)"/><use href="#lf" transform="translate(720 1140) rotate(-25) scale(1.4)"/><use href="#lf" transform="translate(470 660) rotate(40) scale(1.0)"/><use href="#lf" transform="translate(560 1160) rotate(80) scale(1.5)"/><use href="#lf" transform="translate(860 600) rotate(-20) scale(1.1)"/><use href="#lf" transform="translate(1100 660) rotate(30) scale(1.2)"/><use href="#lf" transform="translate(400 620) rotate(-70) scale(1.0)"/><use href="#lf" transform="translate(960 1190) rotate(-40) scale(1.4)"/>
</g>
<g fill="#a3402a">
<use href="#lf" transform="translate(330 1190) rotate(-70) scale(1.4)"/><use href="#lf" transform="translate(800 1200) rotate(35) scale(1.6)"/><use href="#lf" transform="translate(90 1190) rotate(60) scale(1.4)"/><use href="#lf" transform="translate(660 800) rotate(25) scale(1.0)"/><use href="#lf" transform="translate(520 1100) rotate(-10) scale(1.3)"/><use href="#lf" transform="translate(1150 820) rotate(50) scale(1.2)"/>
</g>
<g fill="#c9a86a">
<use href="#lf" transform="translate(680 820) rotate(10) scale(1.0)"/><use href="#lf" transform="translate(1100 1180) rotate(-30) scale(1.5)"/><use href="#lf" transform="translate(430 1000) rotate(70) scale(1.3)"/><use href="#lf" transform="translate(980 560) rotate(-15) scale(1.1)"/><use href="#lf" transform="translate(300 580) rotate(20) scale(1.2)"/>
</g>

<!-- leaves falling through the air -->
<g fill="#d9863a">
<use href="#lf" transform="translate(250 200) rotate(20) scale(1.3)"/><use href="#lf" transform="translate(420 300) rotate(-35) scale(1.1)"/><use href="#lf" transform="translate(560 170) rotate(60) scale(1.2)"/><use href="#lf" transform="translate(700 330) rotate(-10) scale(1.4)"/><use href="#lf" transform="translate(640 460) rotate(45) scale(1.0)"/><use href="#lf" transform="translate(190 420) rotate(-50) scale(1.2)"/><use href="#lf" transform="translate(330 130) rotate(15) scale(1.0)"/><use href="#lf" transform="translate(860 140) rotate(-25) scale(1.1)"/><use href="#lf" transform="translate(780 240) rotate(40) scale(1.2)"/>
</g>
<g fill="#b8522a">
<use href="#lf" transform="translate(360 470) rotate(15) scale(1.1)"/><use href="#lf" transform="translate(500 420) rotate(-70) scale(1.0)"/><use href="#lf" transform="translate(790 230) rotate(30) scale(1.2)"/><use href="#lf" transform="translate(880 340) rotate(-20) scale(1.0)"/><use href="#lf" transform="translate(440 700) rotate(30) scale(1.0)"/><use href="#lf" transform="translate(900 500) rotate(-15) scale(1.0)"/>
</g>
<g fill="#e9b65a" opacity="0.9">
<use href="#lf" transform="translate(300 330) rotate(-30) scale(1.2)"/><use href="#lf" transform="translate(600 560) rotate(25) scale(1.0)"/><use href="#lf" transform="translate(520 250) rotate(80) scale(1.1)"/><use href="#lf" transform="translate(150 320) rotate(10) scale(1.3)"/><use href="#lf" transform="translate(740 520) rotate(-60) scale(1.0)"/>
</g>

<!-- edge shading and vignette -->
<rect y="960" width="1200" height="240" fill="url(#vfade)"/>
<rect width="1200" height="1200" fill="url(#vg)"/>`,
  stickers: [
    { id: 'maple', label: 'Sugar maple leaf', finish: 'vinyl', w: 200, h: 200, svg: `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8b04e"/><stop offset=".5" stop-color="#e0552a"/><stop offset="1" stop-color="#9a2616"/></linearGradient></defs>
<path d="M98.5 172 L97.5 193 L102.5 193 L101.5 172Z" fill="#6e4c24"/>
<path d="M100 8 L111 46 L177 30 L160 80 L196 96 L150 118 L172 146 L112 150 L102 176 L98 176 L88 150 L28 146 L50 118 L4 96 L40 80 L23 30 L89 46 Z" fill="url(#g)"/>
<path d="M100 8 L111 46 L177 30 L160 80 L196 96 L150 118 L172 146 L112 150 L102 176 L100 176 Z" fill="#6a1709" opacity=".3"/>
<path d="M100 8 L89 46 L23 30 L40 80 L4 96 L50 118 L28 146 L88 150 L98 176 L100 176 Z" fill="#ffd08a" opacity=".12"/>
<path d="M100 8 L111 46 L177 30 L160 80 L196 96 L150 118 L172 146 L112 150 L102 176 L98 176 L88 150 L28 146 L50 118 L4 96 L40 80 L23 30 L89 46 Z" fill="none" stroke="#7a1d10" stroke-width="2.2" stroke-linejoin="round" opacity=".7"/>
<path d="M100 176 Q98 110 100 22" fill="none" stroke="#7d2014" stroke-width="2.6" stroke-linecap="round"/>
<path d="M98.5 170 Q97 110 99 26" fill="none" stroke="#ffd9a0" stroke-width="1" opacity=".5"/>
<g fill="none" stroke="#fbd39a" stroke-width="1.6" stroke-linecap="round" opacity=".55">
<path d="M100 92 Q130 72 166 46"/><path d="M100 72 Q116 56 118 36"/><path d="M100 110 Q132 100 180 96"/><path d="M100 128 Q128 130 162 138"/>
<path d="M100 92 Q70 72 34 46"/><path d="M100 72 Q84 56 82 36"/><path d="M100 110 Q68 100 20 96"/><path d="M100 128 Q72 130 38 138"/>
<path d="M136 80 L144 72 M150 104 L156 96 M64 80 L56 72 M50 104 L44 96 M118 150 L122 142 M82 150 L78 142"/>
</g>
<ellipse cx="58" cy="54" rx="13" ry="5" transform="rotate(-30 58 54)" fill="#ffe6b0" opacity=".55"/>
<ellipse cx="32" cy="100" rx="9" ry="3.5" transform="rotate(-20 32 100)" fill="#ffe6b0" opacity=".45"/>
<ellipse cx="150" cy="36" rx="8" ry="3" transform="rotate(20 150 36)" fill="#ffe6b0" opacity=".35"/>
<g fill="#7a1d10" opacity=".4"><circle cx="140" cy="100" r="2"/><circle cx="60" cy="126" r="1.8"/><circle cx="126" cy="60" r="1.6"/></g>` },
    { id: 'oak', label: 'Red and gold oak leaf', finish: 'vinyl', w: 230, h: 170, svg: `<defs>
<linearGradient id="gt" x1="0" y1="-50" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd877"/><stop offset="1" stop-color="#e09a36"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e2604a"/><stop offset="1" stop-color="#9c2a1c"/></linearGradient>
</defs>
<g transform="translate(38 132) rotate(-26)">
<path d="M-22 1 Q-12 -3 0 -2 L0 2 Q-12 3 -22 1Z" fill="#8a6a3a"/>
<path d="M0 0 Q10 -14 18 -14 Q26 -38 34 -36 Q44 -34 48 -18 Q58 -50 74 -46 Q84 -44 84 -24 Q96 -54 110 -50 Q122 -46 120 -26 Q134 -50 146 -44 Q156 -36 158 -18 Q174 -12 200 0 Z" fill="url(#gt)"/>
<path d="M200 0 Q174 12 158 18 Q156 36 146 44 Q134 50 120 26 Q122 46 110 50 Q96 54 84 24 Q84 44 74 46 Q58 50 48 18 Q44 34 34 36 Q26 38 18 14 Q10 14 0 0 Z" fill="url(#gr)"/>
<path d="M200 0 Q174 12 158 18 Q156 36 146 44 Q134 50 120 26 Q122 46 110 50 Q96 54 84 24 Q84 44 74 46 Q58 50 48 18 Q44 34 34 36 Q26 38 18 14 Q10 14 0 0 Z" fill="#4a0e0a" opacity=".22"/>
<path d="M0 0 Q10 -14 18 -14 Q26 -38 34 -36 Q44 -34 48 -18 Q58 -50 74 -46 Q84 -44 84 -24 Q96 -54 110 -50 Q122 -46 120 -26 Q134 -50 146 -44 Q156 -36 158 -18 Q174 -12 200 0 Q174 12 158 18 Q156 36 146 44 Q134 50 120 26 Q122 46 110 50 Q96 54 84 24 Q84 44 74 46 Q58 50 48 18 Q44 34 34 36 Q26 38 18 14 Q10 14 0 0 Z" fill="none" stroke="#6a2a14" stroke-width="1.6" stroke-linejoin="round" opacity=".6"/>
<path d="M2 0 L190 0" stroke="#7a4a1a" stroke-width="2" stroke-linecap="round" opacity=".7"/>
<g fill="none" stroke="#6b2e12" stroke-width="1.4" stroke-linecap="round" opacity=".45">
<path d="M40 -2 Q42 -16 34 -28"/><path d="M74 -4 Q72 -20 74 -38"/><path d="M110 -4 Q110 -22 110 -42"/><path d="M146 -3 Q144 -18 146 -36"/>
<path d="M40 2 Q42 16 34 28"/><path d="M74 4 Q72 20 74 38"/><path d="M110 4 Q110 22 110 42"/><path d="M146 3 Q144 18 146 36"/>
<path d="M58 -8 L64 -30 M96 -10 L100 -32 M132 -8 L134 -30 M58 8 L64 30 M96 10 L100 32 M132 8 L134 30"/>
</g>
<ellipse cx="90" cy="-30" rx="14" ry="4" transform="rotate(-6 90 -30)" fill="#fff0b8" opacity=".5"/>
<ellipse cx="60" cy="16" rx="12" ry="3.5" fill="#f08a6a" opacity=".4"/>
<ellipse cx="150" cy="-22" rx="8" ry="2.5" fill="#ffe0a0" opacity=".4"/>
</g>` },
    { id: 'acorn', label: 'Acorn', finish: 'puffy', w: 120, h: 150, svg: `<defs>
<radialGradient id="an" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".5" stop-color="#d9913e"/><stop offset="1" stop-color="#7a4216"/></radialGradient>
<linearGradient id="ac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6a40"/><stop offset="1" stop-color="#4e301a"/></linearGradient>
</defs>
<path d="M32 74 C30 102 42 130 60 142 C78 130 90 102 88 74 Z" fill="url(#an)"/>
<path d="M88 74 C90 102 78 130 60 142 C70 120 74 98 72 74 Z" fill="#6a3a12" opacity=".35"/>
<path d="M57 139 L60 146 L63 139Z" fill="#5a3010"/>
<path d="M46 92 Q44 110 50 124 M70 88 Q74 106 70 122" fill="none" stroke="#7a4a1a" stroke-width="1.5" opacity=".3"/>
<ellipse cx="46" cy="96" rx="6" ry="13" transform="rotate(12 46 96)" fill="#fff4cf" opacity=".7"/>
<path d="M56 32 L57 12 Q60 6 64 10 L63 32 Z" fill="#6b4424"/>
<path d="M58 30 L59 14" stroke="#b08050" stroke-width="1.5"/>
<path d="M22 66 C22 40 40 30 60 30 C80 30 98 40 98 66 C90 74 30 74 22 66 Z" fill="url(#ac)"/>
<g fill="none" stroke="#3a2212" stroke-width="1.6" stroke-linecap="round" opacity=".6">
<path d="M32 52 q4 4 8 0"/><path d="M46 44 q4 4 8 0"/><path d="M60 42 q4 4 8 0"/><path d="M74 44 q4 4 8 0"/><path d="M88 52 q4 4 8 0"/>
<path d="M38 62 q4 4 8 0"/><path d="M52 58 q4 4 8 0"/><path d="M66 58 q4 4 8 0"/><path d="M80 62 q4 4 8 0"/>
<path d="M46 70 q4 3 8 0"/><path d="M62 70 q4 3 8 0"/><path d="M76 70 q4 3 8 0"/>
</g>
<path d="M22 66 C30 74 90 74 98 66" fill="none" stroke="#2a1608" stroke-width="2.2"/>
<ellipse cx="46" cy="46" rx="10" ry="4" transform="rotate(-20 46 46)" fill="#c89464" opacity=".6"/>` },
    { id: 'conker', label: 'Conker in its case', finish: 'vinyl', w: 180, h: 180, svg: `<defs>
<path id="sp" d="M-7 -56 L0 -84 L7 -56 Z"/>
<radialGradient id="hk" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#b8d56a"/><stop offset=".55" stop-color="#5f8130"/><stop offset="1" stop-color="#3b5a1c"/></radialGradient>
<radialGradient id="cn" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e0a46a"/><stop offset=".6" stop-color="#8a4a22"/><stop offset="1" stop-color="#3e1a0a"/></radialGradient>
</defs>
<g fill="#6f8f36">
<use href="#sp" transform="translate(90 92) rotate(0)"/><use href="#sp" transform="translate(90 92) rotate(22.5)"/><use href="#sp" transform="translate(90 92) rotate(45)"/><use href="#sp" transform="translate(90 92) rotate(67.5)"/>
<use href="#sp" transform="translate(90 92) rotate(90)"/><use href="#sp" transform="translate(90 92) rotate(112.5)"/><use href="#sp" transform="translate(90 92) rotate(135)"/><use href="#sp" transform="translate(90 92) rotate(157.5)"/>
<use href="#sp" transform="translate(90 92) rotate(180)"/><use href="#sp" transform="translate(90 92) rotate(202.5)"/><use href="#sp" transform="translate(90 92) rotate(225)"/><use href="#sp" transform="translate(90 92) rotate(247.5)"/>
<use href="#sp" transform="translate(90 92) rotate(270)"/><use href="#sp" transform="translate(90 92) rotate(292.5)"/><use href="#sp" transform="translate(90 92) rotate(315)"/><use href="#sp" transform="translate(90 92) rotate(337.5)"/>
</g>
<circle cx="90" cy="92" r="58" fill="url(#hk)"/>
<circle cx="98" cy="100" r="56" fill="#243a10" opacity=".2"/>
<ellipse cx="62" cy="62" rx="16" ry="8" transform="rotate(-35 62 62)" fill="#eaf8b8" opacity=".55"/>
<g fill="none" stroke="#e6f2b0" stroke-width="1.6" stroke-linecap="round" opacity=".5">
<path d="M48 80 q8 -6 14 0"/><path d="M112 66 q8 -6 14 0"/><path d="M118 88 q6 -5 12 0"/><path d="M60 40 q6 -5 12 0"/><path d="M96 46 q6 -5 12 0"/><path d="M40 100 q6 -5 12 0"/>
</g>
<ellipse cx="90" cy="124" rx="42" ry="22" fill="#f3e4b4"/>
<path d="M50 124 Q90 150 130 124 Q90 136 50 124Z" fill="#8a7444" opacity=".35"/>
<path d="M50 124 Q90 146 130 124" fill="none" stroke="#b9a070" stroke-width="2"/>
<circle cx="90" cy="104" r="38" fill="url(#cn)"/>
<ellipse cx="84" cy="80" rx="13" ry="8" transform="rotate(-10 84 80)" fill="#efdcb4" opacity=".9"/>
<ellipse cx="72" cy="100" rx="9" ry="5" transform="rotate(-30 72 100)" fill="#fff3d8" opacity=".8"/>
<circle cx="112" cy="122" r="3" fill="#fff0d0" opacity=".3"/>
<circle cx="90" cy="104" r="38" fill="none" stroke="#3a1808" stroke-width="1.2" opacity=".5"/>` },
    { id: 'pinecone', label: 'Pinecone', finish: 'paper', w: 110, h: 200, svg: `<defs>
<linearGradient id="pc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d7a26a"/><stop offset=".5" stop-color="#a06a3a"/><stop offset="1" stop-color="#5a3a20"/></linearGradient>
<path id="sc" d="M0 -9 C6 -9 9 -3 8 3 C7 9 3 12 0 12 C-3 12 -7 9 -8 3 C-9 -3 -6 -9 0 -9Z"/>
</defs>
<path d="M51 172 L54 190 L60 190 L58 172Z" fill="#5a3b20"/>
<path d="M55 8 C76 12 94 48 94 94 C94 138 78 172 55 176 C32 172 16 138 16 94 C16 48 34 12 55 8Z" fill="url(#pc)"/>
<path d="M80 20 C94 50 94 130 78 170 C88 150 94 120 94 94 C94 60 90 36 80 20Z" fill="#3a2212" opacity=".3"/>
<g stroke="#3e2210" stroke-width=".9">
<use href="#sc" fill="#9a5e32" transform="translate(44 26) scale(.8)"/><use href="#sc" fill="#7e4a26" transform="translate(62 26) scale(.8)"/>
<use href="#sc" fill="#7e4a26" transform="translate(36 40) scale(.9)"/><use href="#sc" fill="#b77a44" transform="translate(55 40) scale(.9)"/><use href="#sc" fill="#8b5530" transform="translate(74 40) scale(.9)"/>
<use href="#sc" fill="#b77a44" transform="translate(34 56)"/><use href="#sc" fill="#9a5e32" transform="translate(55 56)"/><use href="#sc" fill="#6a3c1e" transform="translate(76 56)"/>
<use href="#sc" fill="#8b5530" transform="translate(28 72)"/><use href="#sc" fill="#b77a44" transform="translate(47 72)"/><use href="#sc" fill="#7e4a26" transform="translate(64 72)"/><use href="#sc" fill="#9a5e32" transform="translate(82 72)"/>
<use href="#sc" fill="#9a5e32" transform="translate(25 90)"/><use href="#sc" fill="#6a3c1e" transform="translate(42 90)"/><use href="#sc" fill="#b77a44" transform="translate(59 90)"/><use href="#sc" fill="#8b5530" transform="translate(76 90)"/>
<use href="#sc" fill="#7e4a26" transform="translate(24 108)"/><use href="#sc" fill="#b77a44" transform="translate(41 108)"/><use href="#sc" fill="#8b5530" transform="translate(58 108)"/><use href="#sc" fill="#9a5e32" transform="translate(75 108)"/>
<use href="#sc" fill="#9a5e32" transform="translate(28 126)"/><use href="#sc" fill="#6a3c1e" transform="translate(46 126)"/><use href="#sc" fill="#b77a44" transform="translate(64 126)"/><use href="#sc" fill="#7e4a26" transform="translate(82 126)"/>
<use href="#sc" fill="#b77a44" transform="translate(34 144)"/><use href="#sc" fill="#8b5530" transform="translate(52 144)"/><use href="#sc" fill="#9a5e32" transform="translate(70 144)"/>
<use href="#sc" fill="#7e4a26" transform="translate(42 160) scale(.9)"/><use href="#sc" fill="#b77a44" transform="translate(60 160) scale(.9)"/><use href="#sc" fill="#6a3c1e" transform="translate(78 160) scale(.9)"/>
</g>
<path d="M30 40 C26 80 28 120 36 150" fill="none" stroke="#f4cf96" stroke-width="3" opacity=".45" stroke-linecap="round"/>
<path d="M55 16 L55 170" stroke="#3a2212" stroke-width="1" opacity=".2"/>` },
    { id: 'squirrel', label: 'Red squirrel with a nut', finish: 'vinyl', w: 210, h: 240, svg: `<defs>
<linearGradient id="tl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9864a"/><stop offset="1" stop-color="#7a3416"/></linearGradient>
<linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c46a30"/><stop offset="1" stop-color="#7e3818"/></linearGradient>
<linearGradient id="hd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d47a3a"/><stop offset="1" stop-color="#8a3e1a"/></linearGradient>
<radialGradient id="nt" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#f0c888"/><stop offset="1" stop-color="#8a5a2a"/></radialGradient>
</defs>
<path d="M128 222 C176 226 206 196 204 150 C202 120 200 96 190 76 Q200 66 188 60 Q194 48 182 42 Q184 30 170 28 Q168 16 154 18 C160 44 158 76 156 108 C154 150 150 192 128 222Z" fill="url(#tl)"/>
<path d="M176 70 C182 100 182 130 176 160 M186 110 C190 130 186 160 176 190 M162 150 C158 170 150 190 140 206" fill="none" stroke="#f2b07a" stroke-width="2.2" opacity=".45" stroke-linecap="round"/>
<path d="M166 60 C168 96 166 128 160 156" fill="none" stroke="#4a2010" stroke-width="2" opacity=".3" stroke-linecap="round"/>
<path d="M80 116 C66 142 64 176 70 204 C72 214 70 222 72 224 L138 224 C146 210 144 190 136 176 C132 158 128 136 116 116 Z" fill="url(#bd)"/>
<path d="M130 140 C140 170 140 200 136 224 L122 224 C130 200 130 170 124 146 Z" fill="#5a2410" opacity=".3"/>
<path d="M86 128 C82 156 84 188 92 214 L112 212 C108 186 108 156 112 130 Z" fill="#f3e3c4"/>
<ellipse cx="118" cy="192" rx="24" ry="28" fill="#9c4a22"/>
<path d="M100 176 C104 202 114 216 136 218" fill="none" stroke="#5a2410" stroke-width="2.4" opacity=".6" stroke-linecap="round"/>
<ellipse cx="110" cy="180" rx="8" ry="11" fill="#e08a48" opacity=".45"/>
<ellipse cx="100" cy="224" rx="24" ry="7" fill="#4e2412"/>
<path d="M80 222 Q100 216 122 222" fill="none" stroke="#8a4a2a" stroke-width="2" opacity=".6"/>
<path d="M74 130 C66 160 66 190 70 212" fill="none" stroke="#f5b57a" stroke-width="3" opacity=".4" stroke-linecap="round"/>
<path d="M76 150 q6 -6 10 0 M74 172 q6 -6 10 0 M120 150 q4 -5 8 0" fill="none" stroke="#f2a060" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>
<path d="M96 34 L100 12 L108 36 Z" fill="#7a3416"/>
<path d="M54 66 C54 38 72 28 92 30 C112 32 124 50 122 74 C120 98 104 108 84 106 C64 104 54 90 54 66Z" fill="url(#hd)"/>
<path d="M72 92 C80 104 104 106 112 92 C110 102 98 110 86 108 C78 106 72 100 72 92Z" fill="#f3e3c4"/>
<path d="M62 40 L52 6 L76 30 Z" fill="#8a3e1a"/>
<path d="M64 38 L58 18 L72 32Z" fill="#e8a070"/>
<ellipse cx="72" cy="46" rx="12" ry="6" transform="rotate(-20 72 46)" fill="#f5b57a" opacity=".5"/>
<circle cx="78" cy="64" r="6.6" fill="none" stroke="#f3e3c4" stroke-width="1.2" opacity=".7"/>
<circle cx="78" cy="64" r="5" fill="#1d120c"/>
<circle cx="76.5" cy="62.5" r="1.6" fill="#ffffff"/>
<ellipse cx="110" cy="88" rx="4" ry="3" fill="#2a140a"/>
<path d="M82 118 C84 128 92 136 96 138 L112 136 C104 128 100 122 104 116 Z" fill="#a24c22"/>
<ellipse cx="98" cy="138" rx="9" ry="6" fill="#5a2410"/>
<ellipse cx="112" cy="136" rx="6" ry="5" fill="#5a2410"/>
<path d="M94 140 l-2 4 M100 141 l0 4 M108 139 l1 4" stroke="#3a1608" stroke-width="1.2" stroke-linecap="round"/>
<path d="M92 114 C94 104 114 104 116 114 L114 118 C106 115 100 115 94 118 Z" fill="#9a7a4a"/>
<ellipse cx="104" cy="124" rx="12" ry="14" fill="url(#nt)"/>
<ellipse cx="100" cy="122" rx="3" ry="6" fill="#fff0c8" opacity=".7"/>` },
    { id: 'pumpkin', label: 'Pumpkin', finish: 'puffy', w: 220, h: 180, svg: `<defs><radialGradient id="pk" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#f7902a"/><stop offset="1" stop-color="#b8480e"/></radialGradient></defs>
<path d="M104 36 C102 24 104 14 110 6 C116 14 118 26 118 36 Z" fill="#6b5a2a"/>
<path d="M106 30 C106 22 108 16 110 10" fill="none" stroke="#b4a060" stroke-width="1.4" stroke-linecap="round"/>
<path d="M116 16 C134 2 152 12 150 28 C136 36 122 30 116 16Z" fill="#6d9b3a"/>
<path d="M118 18 C130 20 140 24 148 28" fill="none" stroke="#3e6a22" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="134" cy="16" rx="7" ry="2.5" fill="#b5dc7a" opacity=".6"/>
<path d="M110 34 C166 24 212 56 212 104 C212 150 170 176 110 176 C50 176 8 150 8 104 C8 56 54 24 110 34Z" fill="url(#pk)"/>
<path d="M172 58 C210 80 212 140 170 168 C194 140 196 92 172 58Z" fill="#8a2a08" opacity=".35"/>
<path d="M30 150 C60 170 160 170 190 150 C170 172 50 172 30 150Z" fill="#8a2a08" opacity=".25"/>
<g fill="none" stroke="#a8400c" stroke-width="2" stroke-linecap="round" opacity=".35">
<path d="M110 34 C98 70 94 130 110 176"/><path d="M110 34 C122 70 126 130 110 176"/><path d="M110 34 C72 50 56 120 62 170"/><path d="M110 34 C148 50 164 120 158 170"/>
<path d="M110 34 C84 36 26 60 24 120"/><path d="M110 34 C136 36 194 60 196 120"/>
</g>
<g fill="none" stroke="#ffd98a" stroke-width="2" stroke-linecap="round" opacity=".3">
<path d="M104 40 C92 74 88 128 104 170"/><path d="M116 40 C128 74 132 128 116 170"/>
</g>
<ellipse cx="62" cy="80" rx="14" ry="24" transform="rotate(14 62 80)" fill="#fff0b8" opacity=".6"/>
<ellipse cx="40" cy="126" rx="6" ry="10" transform="rotate(20 40 126)" fill="#fff0b8" opacity=".35"/>
<path d="M110 34 C166 24 212 56 212 104 C212 150 170 176 110 176 C50 176 8 150 8 104 C8 56 54 24 110 34Z" fill="none" stroke="#a8400c" stroke-width="1.6" opacity=".5"/>
<g fill="#ffe0a0" opacity=".4"><circle cx="140" cy="70" r="2"/><circle cx="80" cy="136" r="1.6"/><circle cx="150" cy="128" r="1.4"/></g>` },
    { id: 'basket', label: 'Wicker picnic basket', finish: 'paper', w: 230, h: 180, svg: `<defs>
<linearGradient id="bb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6a86a"/><stop offset="1" stop-color="#9a6a3a"/></linearGradient>
<clipPath id="bc"><path d="M16 72 L214 72 L202 160 Q200 166 192 166 L38 166 Q30 166 28 160 Z"/></clipPath>
</defs>
<path d="M46 60 C46 12 184 12 184 60" fill="none" stroke="#8a5a2e" stroke-width="8" stroke-linecap="round"/>
<path d="M50 56 C52 22 178 22 180 56" fill="none" stroke="#f0cc8a" stroke-width="2" stroke-linecap="round" opacity=".7"/>
<path d="M16 72 L214 72 L202 160 Q200 166 192 166 L38 166 Q30 166 28 160 Z" fill="url(#bb)"/>
<g clip-path="url(#bc)" fill="none" stroke-linecap="round">
<path d="M-20 72 L76 168 M20 72 L116 168 M60 72 L156 168 M100 72 L196 168 M140 72 L236 168 M180 72 L276 168" stroke="#7a4c22" stroke-width="3.2" opacity=".45"/>
<path d="M200 72 L104 168 M160 72 L64 168 M120 72 L24 168 M80 72 L-16 168 M40 72 L-56 168" stroke="#f2d6a0" stroke-width="2.6" opacity=".35"/>
<path d="M10 92 H220 M10 124 H220 M10 150 H220" stroke="#6a4018" stroke-width="2" opacity=".3"/>
<path d="M170 72 L214 72 L202 160 L160 160 Z" fill="#4a2a10" opacity=".22" stroke="none"/>
</g>
<rect x="14" y="58" width="202" height="16" rx="7" fill="#c89458"/>
<rect x="18" y="60" width="194" height="3" rx="1.5" fill="#f5d8a0" opacity=".7"/>
<rect x="14" y="70" width="202" height="4" rx="2" fill="#6a4018" opacity=".4"/>
<path d="M40 160 Q42 166 50 166 L180 166 Q188 166 190 160" fill="none" stroke="#5a3418" stroke-width="2" opacity=".6"/>
<path d="M34 96 C70 104 100 84 132 100 L140 118 C108 112 76 128 40 120 Z" fill="#d94a3a"/>
<path d="M50 104 L62 118 M70 108 L80 122 M92 98 L104 114 M114 96 L124 110" stroke="#fbeee0" stroke-width="2.4" opacity=".8"/>
<path d="M34 96 C70 104 100 84 132 100" fill="none" stroke="#a02a20" stroke-width="1.4" opacity=".6"/>` },
    { id: 'apple', label: 'Red apple', finish: 'vinyl', w: 160, h: 170, svg: `<defs><radialGradient id="ap" cx=".33" cy=".3" r=".75"><stop offset="0" stop-color="#ff9a86"/><stop offset=".35" stop-color="#e2362e"/><stop offset=".8" stop-color="#9e1424"/><stop offset="1" stop-color="#6a0c1a"/></radialGradient></defs>
<path d="M80 48 C80 38 82 26 88 16" fill="none" stroke="#5a3a1e" stroke-width="4" stroke-linecap="round"/>
<path d="M84 34 C94 14 124 12 130 24 C118 40 98 42 84 34Z" fill="#5f9a32"/>
<path d="M86 34 C98 30 112 26 126 22" fill="none" stroke="#2f5a1a" stroke-width="1.2"/>
<path d="M96 30 C104 24 112 22 120 20" fill="none" stroke="#b6dc7a" stroke-width="1.2" opacity=".6"/>
<path d="M80 46 C60 36 30 36 22 66 C14 96 26 150 48 162 C60 168 70 160 80 160 C90 160 100 168 112 162 C134 150 146 96 138 66 C130 36 100 36 80 46Z" fill="url(#ap)"/>
<path d="M112 162 C134 150 146 96 138 66 C128 50 104 52 96 58 C120 84 124 124 112 162Z" fill="#5a0a14" opacity=".3"/>
<path d="M40 150 C56 164 104 164 120 150 C104 168 56 168 40 150Z" fill="#4a0a10" opacity=".25"/>
<path d="M70 48 Q80 56 90 48" fill="none" stroke="#5a0a14" stroke-width="2.5" opacity=".55"/>
<ellipse cx="46" cy="84" rx="8" ry="18" transform="rotate(12 46 84)" fill="#ffd6c8" opacity=".75"/>
<ellipse cx="52" cy="122" rx="3" ry="6" fill="#ffd6c8" opacity=".5"/>
<ellipse cx="62" cy="62" rx="6" ry="3" transform="rotate(-20 62 62)" fill="#ffe4dc" opacity=".6"/>
<g fill="#ffb4a4" opacity=".5"><circle cx="40" cy="110" r="1.4"/><circle cx="58" cy="140" r="1.2"/><circle cx="104" cy="92" r="1.3"/><circle cx="120" cy="120" r="1.2"/><circle cx="92" cy="144" r="1"/></g>` },
    { id: 'bubble', label: 'Soap bubble', finish: 'foil', w: 170, h: 170, svg: `<defs>
<linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc4e8"/><stop offset=".25" stop-color="#c8e8ff"/><stop offset=".5" stop-color="#d8ffc8"/><stop offset=".75" stop-color="#fff2b8"/><stop offset="1" stop-color="#ffc0c0"/></linearGradient>
<radialGradient id="ci" cx=".38" cy=".36" r=".66"><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#b8d8ff" stop-opacity=".55"/></radialGradient>
</defs>
<circle cx="85" cy="85" r="70" fill="url(#rb)"/>
<circle cx="85" cy="85" r="70" fill="url(#ci)"/>
<path d="M30 96 C44 60 80 34 118 40" fill="none" stroke="#ff9ad8" stroke-width="4" opacity=".5" stroke-linecap="round"/>
<path d="M52 128 C70 150 110 150 132 126" fill="none" stroke="#7ad0ff" stroke-width="4" opacity=".5" stroke-linecap="round"/>
<path d="M120 30 C142 52 146 92 130 118" fill="none" stroke="#b8ff9a" stroke-width="3.4" opacity=".5" stroke-linecap="round"/>
<circle cx="85" cy="85" r="70" fill="none" stroke="#8aaed8" stroke-width="1.2" opacity=".6"/>
<path d="M28 74 C30 46 46 28 70 20" fill="none" stroke="#ffffff" stroke-width="6" opacity=".9" stroke-linecap="round"/>
<path d="M44 48 C48 42 54 38 60 36" fill="none" stroke="#ffffff" stroke-width="3" opacity=".9" stroke-linecap="round"/>
<ellipse cx="56" cy="46" rx="8" ry="4" transform="rotate(-35 56 46)" fill="#ffffff" opacity=".8"/>
<path d="M132 130 C124 144 108 152 92 152" fill="none" stroke="#ffffff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
<circle cx="138" cy="132" r="13" fill="url(#rb)"/>
<circle cx="138" cy="132" r="13" fill="url(#ci)"/>
<circle cx="138" cy="132" r="13" fill="none" stroke="#8aaed8" stroke-width="1" opacity=".6"/>
<circle cx="134" cy="126" r="4" fill="#ffffff" opacity=".85"/>
<g fill="#ffffff"><circle cx="112" cy="50" r="2.4"/><circle cx="30" cy="110" r="1.8" opacity=".8"/><circle cx="100" cy="150" r="1.6" opacity=".8"/></g>` },
    { id: 'rowan', label: 'Rowan berry sprig', finish: 'glitter', w: 210, h: 200, svg: `<defs><path id="lt" d="M0 0 C7 -8 17 -8 24 -1 C17 7 7 8 0 0Z"/></defs>
<path d="M28 184 C70 150 110 120 176 24" fill="none" stroke="#6e5a2c" stroke-width="5" stroke-linecap="round"/>
<path d="M30 182 C70 148 108 118 172 26" fill="none" stroke="#b8a070" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>
<g fill="#3f7a34">
<use href="#lt" transform="translate(52 166) rotate(-107)"/><use href="#lt" transform="translate(52 166) rotate(13)"/>
<use href="#lt" transform="translate(84 134) rotate(-107) scale(.95)"/><use href="#lt" transform="translate(84 134) rotate(13) scale(.95)"/>
<use href="#lt" transform="translate(116 100) rotate(-107) scale(.9)"/><use href="#lt" transform="translate(116 100) rotate(13) scale(.9)"/>
<use href="#lt" transform="translate(144 68) rotate(-107) scale(.85)"/><use href="#lt" transform="translate(144 68) rotate(13) scale(.85)"/>
</g>
<g fill="#d8362a">
<circle cx="160" cy="30" r="6.5"/><circle cx="176" cy="30" r="6.5"/><circle cx="168" cy="42" r="6.5"/><circle cx="182" cy="42" r="6.5"/><circle cx="158" cy="46" r="6.5"/><circle cx="172" cy="56" r="6.5"/>
<circle cx="124" cy="84" r="6.5"/><circle cx="138" cy="92" r="6.5"/><circle cx="114" cy="98" r="6.5"/><circle cx="128" cy="104" r="6.5"/><circle cx="120" cy="116" r="6.5"/>
<circle cx="70" cy="138" r="6.5"/><circle cx="84" cy="144" r="6.5"/><circle cx="62" cy="150" r="6.5"/><circle cx="76" cy="156" r="6.5"/>
</g>
<g fill="#ffb8a8" opacity=".85">
<circle cx="158" cy="28" r="2"/><circle cx="174" cy="28" r="2"/><circle cx="166" cy="40" r="2"/><circle cx="180" cy="40" r="2"/><circle cx="156" cy="44" r="2"/><circle cx="170" cy="54" r="2"/>
<circle cx="122" cy="82" r="2"/><circle cx="136" cy="90" r="2"/><circle cx="112" cy="96" r="2"/><circle cx="126" cy="102" r="2"/><circle cx="118" cy="114" r="2"/>
<circle cx="68" cy="136" r="2"/><circle cx="82" cy="142" r="2"/><circle cx="60" cy="148" r="2"/><circle cx="74" cy="154" r="2"/>
</g>` },
    { id: 'ladybird', label: 'Seven-spot ladybird', finish: 'vinyl', w: 140, h: 130, svg: `<defs><radialGradient id="lb" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a6a"/><stop offset=".4" stop-color="#e02e20"/><stop offset="1" stop-color="#7a0e0c"/></radialGradient></defs>
<g fill="#1f1a18"><ellipse cx="18" cy="92" rx="6" ry="3.5" transform="rotate(20 18 92)"/><ellipse cx="20" cy="108" rx="6" ry="3.5" transform="rotate(-20 20 108)"/><ellipse cx="122" cy="92" rx="6" ry="3.5" transform="rotate(-20 122 92)"/><ellipse cx="120" cy="108" rx="6" ry="3.5" transform="rotate(20 120 108)"/></g>
<path d="M70 22 C104 22 122 48 122 76 C122 106 102 120 70 120 C38 120 18 106 18 76 C18 48 36 22 70 22Z" fill="url(#lb)"/>
<path d="M98 36 C120 50 124 84 112 106 C106 114 94 118 84 118 C104 108 110 76 98 36Z" fill="#5a0a08" opacity=".3"/>
<ellipse cx="46" cy="44" rx="14" ry="7" transform="rotate(-30 46 44)" fill="#ffd0c0" opacity=".5"/>
<path d="M70 22 C104 22 122 48 122 76 C122 106 102 120 70 120 C38 120 18 106 18 76 C18 48 36 22 70 22Z" fill="none" stroke="#5a0a08" stroke-width="1.4" opacity=".6"/>
<path d="M70 34 L70 120" stroke="#2a0a08" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="70" cy="28" rx="18" ry="9" fill="#1f1a18"/>
<ellipse cx="64" cy="24" rx="6" ry="2.5" fill="#6a6260" opacity=".7"/>
<g fill="#1f1a18"><circle cx="44" cy="58" r="7"/><circle cx="36" cy="86" r="7"/><circle cx="56" cy="98" r="7"/><circle cx="96" cy="58" r="7"/><circle cx="104" cy="86" r="7"/><circle cx="84" cy="98" r="7"/></g>
<g fill="#ffffff" opacity=".3"><circle cx="42" cy="55" r="1.8"/><circle cx="34" cy="83" r="1.8"/><circle cx="54" cy="95" r="1.8"/><circle cx="94" cy="55" r="1.8"/><circle cx="102" cy="83" r="1.8"/><circle cx="82" cy="95" r="1.8"/></g>` },
  ]
});
