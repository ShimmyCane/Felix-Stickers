(window.FS2_SETS = window.FS2_SETS || []).push({
  key: 'farm',
  name: 'Busy Day on the Farm',
  sheetTint: '#f5eedb',
  sheetInk: '#7a5630',
  scene: `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a9cfd9"/><stop offset=".6" stop-color="#dbe9e2"/><stop offset="1" stop-color="#f4eedc"/></linearGradient>
<radialGradient id="sun" cx="190" cy="140" r="640" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff7da"/><stop offset=".45" stop-color="#fff1cc" stop-opacity=".45"/><stop offset="1" stop-color="#fff1cc" stop-opacity="0"/></radialGradient>
<linearGradient id="field" x1="0" y1="540" x2="0" y2="1200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d2dbae"/><stop offset=".3" stop-color="#b3c17f"/><stop offset=".7" stop-color="#93a862"/><stop offset="1" stop-color="#7d9652"/></linearGradient>
<linearGradient id="track" x1="0" y1="540" x2="0" y2="1200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e0cfa6"/><stop offset=".5" stop-color="#cdb185"/><stop offset="1" stop-color="#b48b5a"/></linearGradient>
<linearGradient id="barn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c96f56"/><stop offset=".6" stop-color="#b8553f"/><stop offset="1" stop-color="#a4492f"/></linearGradient>
<radialGradient id="hay" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f7e4a4"/><stop offset=".6" stop-color="#e0b862"/><stop offset="1" stop-color="#b98a43"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dcc092"/><stop offset=".5" stop-color="#c49d68"/><stop offset="1" stop-color="#a7835a"/></linearGradient>
<radialGradient id="shade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3f3a22" stop-opacity=".42"/><stop offset=".6" stop-color="#3f3a22" stop-opacity=".18"/><stop offset="1" stop-color="#3f3a22" stop-opacity="0"/></radialGradient>
<radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff5cf" stop-opacity=".55"/><stop offset="1" stop-color="#fff5cf" stop-opacity="0"/></radialGradient>
<linearGradient id="galv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e2df"/><stop offset=".5" stop-color="#a7b8b8"/><stop offset="1" stop-color="#8ea1a2"/></linearGradient>
<linearGradient id="tyre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c5750"/><stop offset="1" stop-color="#3f3b35"/></linearGradient>
<g id="fo"><circle r="20"/><circle cx="-14" cy="-6" r="16"/><circle cx="14" cy="-4" r="17"/><circle cx="-6" cy="-14" r="15"/><circle cx="8" cy="-16" r="14"/><circle cy="8" r="15"/><circle cx="-22" cy="6" r="12"/><circle cx="22" cy="8" r="12"/><circle cx="6" cy="8" r="10" fill="#3f5e35" opacity=".35"/><circle cx="-7" cy="-18" r="6" fill="#bfd797" opacity=".5"/><circle cx="-13" cy="-9" r="4" fill="#d6e6b0" opacity=".45"/></g>
<g id="hb"><ellipse rx="22" ry="15"/><ellipse cx="-16" cy="4" rx="13" ry="11"/><ellipse cx="16" cy="3" rx="13" ry="11"/><ellipse cy="-8" rx="13" ry="10"/><ellipse cx="8" cy="8" rx="6" ry="4" fill="#3f5e35" opacity=".3"/></g>
<path id="sh" d="M-8 0h16v10q-8 6-16 0z"/>
<path id="tf" d="M-7 0Q-5-9-2-13Q-1-6 0-15Q2-7 4-11Q6-5 8 0Z"/>
<g id="fl"><circle cx="0" cy="-5" r="3.6"/><circle cx="4.8" cy="-1.5" r="3.6"/><circle cx="3" cy="4.2" r="3.6"/><circle cx="-3" cy="4.2" r="3.6"/><circle cx="-4.8" cy="-1.5" r="3.6"/><circle r="2.2" fill="#e8b64a"/></g>
<path id="hs" d="M-7 0L0-4L7 0L3 2Z"/>
<line id="tk" x1="-6" y1="0" x2="6" y2="0" stroke-width="2"/>
</defs>
<rect x="0" y="0" width="1200" height="560" fill="url(#sky)" />
<rect x="0" y="0" width="1200" height="700" fill="url(#sun)" />
<path d="M0 540V478Q120 446 262 468T520 462T800 452T1200 470V540Z" fill="#cdd9cf" />
<path d="M0 540V500Q150 480 300 498T640 490T1000 482T1200 500V540Z" fill="#bccbbf" />
<use href="#fo" fill="#a9bfa9" transform="translate(-16.4 533.8) scale(0.7)"/>
<use href="#fo" fill="#9fb6a2" transform="translate(71.9 534.9) scale(0.5)"/>
<use href="#fo" fill="#b7c9b1" transform="translate(163.4 532.2) scale(0.7)"/>
<use href="#fo" fill="#b7c9b1" transform="translate(253 530.3) scale(0.6)"/>
<use href="#fo" fill="#a9bfa9" transform="translate(334 530.8) scale(0.6)"/>
<use href="#fo" fill="#b7c9b1" transform="translate(424.4 532.9) scale(0.7)"/>
<use href="#fo" fill="#b7c9b1" transform="translate(523.2 528) scale(0.7)"/>
<use href="#fo" fill="#a9bfa9" transform="translate(600.3 528.8) scale(0.6)"/>
<use href="#fo" fill="#9fb6a2" transform="translate(701.6 531.5) scale(0.6)"/>
<use href="#fo" fill="#a9bfa9" transform="translate(779.1 535.7) scale(0.6)"/>
<use href="#fo" fill="#a9bfa9" transform="translate(862.1 538.2) scale(0.6)"/>
<use href="#fo" fill="#9fb6a2" transform="translate(953.2 537.5) scale(0.6)"/>
<use href="#fo" fill="#b7c9b1" transform="translate(1053 536.3) scale(0.6)"/>
<use href="#fo" fill="#a9bfa9" transform="translate(1127.1 538.5) scale(0.7)"/>
<rect x="0" y="508" width="1200" height="56" fill="#f4eedc" opacity=".3"/>
<polygon points="3.8,546 145.7,547 130,600 -26,600" fill="#d9dfb8" opacity=".9"/>
<polygon points="106.4,546 202.1,547 195.5,600 97.7,600" fill="#d9dfb8" opacity=".9"/>
<polygon points="265.2,546 361.9,547 356.9,600 256.1,600" fill="#c8d4a2" opacity=".9"/>
<polygon points="420.6,546 541.8,547 529.9,600 400.3,600" fill="#d9dfb8" opacity=".9"/>
<polygon points="531.3,546 633.5,547 627,600 516.5,600" fill="#d3dcb0" opacity=".9"/>
<polygon points="645.9,546 772.4,547 790,600 626.4,600" fill="#d3dcb0" opacity=".9"/>
<polygon points="829.4,546 953.3,547 945.6,600 827,600" fill="#d9dfb8" opacity=".9"/>
<polygon points="916.5,546 1038.9,547 1033.7,600 892.7,600" fill="#d3dcb0" opacity=".9"/>
<polygon points="1078.3,546 1197.7,547 1196.3,600 1056.8,600" fill="#d3dcb0" opacity=".9"/>
<rect x="0" y="540" width="1200" height="660" fill="url(#field)" />
<polygon points="600,540 -200,1200 -40,1200" fill="#c4d18e" opacity=".22"/>
<polygon points="600,540 -40,1200 120,1200" fill="#869d58" opacity=".1"/>
<polygon points="600,540 120,1200 280,1200" fill="#c4d18e" opacity=".22"/>
<polygon points="600,540 280,1200 440,1200" fill="#869d58" opacity=".1"/>
<polygon points="600,540 440,1200 600,1200" fill="#c4d18e" opacity=".22"/>
<polygon points="600,540 600,1200 760,1200" fill="#869d58" opacity=".1"/>
<polygon points="600,540 760,1200 920,1200" fill="#c4d18e" opacity=".22"/>
<polygon points="600,540 920,1200 1080,1200" fill="#869d58" opacity=".1"/>
<polygon points="600,540 1080,1200 1240,1200" fill="#c4d18e" opacity=".22"/>
<polygon points="600,540 1240,1200 1400,1200" fill="#869d58" opacity=".1"/>
<polygon points="600,540 1400,1200 1560,1200" fill="#c4d18e" opacity=".22"/>
<ellipse cx="300" cy="800" rx="380" ry="170" fill="url(#pool)" />
<use href="#hb" fill="#7f9c5f" transform="translate(-12.8 590) scale(1)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(31.5 586.2) scale(1)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(80.2 591.3) scale(0.9)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(123.5 588.3) scale(1.1)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(172.4 584.4) scale(1)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(217.4 590.7) scale(0.9)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(259.5 584.2) scale(1)"/>
<use href="#hb" fill="#7f9c5f" transform="translate(306.5 589) scale(1.2)"/>
<use href="#hb" fill="#6a8a50" transform="translate(-14.3 613.5) scale(1.1)"/>
<use href="#hb" fill="#6a8a50" transform="translate(46.7 618.5) scale(1.1)"/>
<use href="#hb" fill="#6a8a50" transform="translate(93 617.7) scale(1.2)"/>
<use href="#hb" fill="#6a8a50" transform="translate(145.8 616.6) scale(1)"/>
<use href="#hb" fill="#6a8a50" transform="translate(201.4 618.8) scale(1)"/>
<use href="#hb" fill="#6a8a50" transform="translate(252.6 616.7) scale(1.2)"/>
<use href="#hb" fill="#6a8a50" transform="translate(299.4 614.6) scale(1.1)"/>
<use href="#hb" fill="#7a9758" transform="translate(1091.3 607.4) scale(1.2)"/>
<use href="#hb" fill="#7a9758" transform="translate(1124.3 603.2) scale(1)"/>
<use href="#hb" fill="#7a9758" transform="translate(1150.3 605.9) scale(1.2)"/>
<use href="#hb" fill="#7a9758" transform="translate(1183 607.2) scale(1.2)"/>
<use href="#hb" fill="#7a9758" transform="translate(1218.3 607.2) scale(1.2)"/>
<ellipse cx="418" cy="470" rx="14" ry="60" fill="#7c9a7c" />
<ellipse cx="413.8" cy="458" rx="5.6" ry="48" fill="#a2baa0" opacity=".6"/>
<ellipse cx="452" cy="478" rx="12" ry="52" fill="#7c9a7c" />
<ellipse cx="448.4" cy="467.6" rx="4.8" ry="41.6" fill="#a2baa0" opacity=".6"/>
<ellipse cx="40" cy="470" rx="13" ry="58" fill="#7c9a7c" />
<ellipse cx="36.1" cy="458.4" rx="5.2" ry="46.4" fill="#a2baa0" opacity=".6"/>
<ellipse cx="1020" cy="462" rx="13" ry="62" fill="#7c9a7c" />
<ellipse cx="1016.1" cy="449.6" rx="5.2" ry="49.6" fill="#a2baa0" opacity=".6"/>
<polygon points="599.1,522.9 602.3,523.9 606.3,524.5 610.7,525 615.4,526 620.6,527.8 626,530.7 631.7,535.2 637.7,541.9 643.7,552.6 651.5,565.6 659.8,580.3 667.4,595.9 673.4,611.6 676.5,626.2 676.2,637.9 672.9,645.6 666.9,652.6 657.1,662.1 643.8,673.6 627.8,686.3 609.9,699.9 591.1,714.3 572.3,729.9 555.6,745.2 541.6,757.7 527.6,769.1 512.3,781.7 496.1,795.9 479.5,812.7 463,833.2 448.1,858.9 437.5,889.4 432.7,920.3 432.4,949.6 435.4,977.5 440.7,1003.9 447.4,1029 455.2,1053.1 463.4,1076.3 473.1,1100.7 486.2,1128.7 502.2,1158.3 519,1187.5 536.1,1215.8 552.4,1242.2 566.9,1265.4 578,1283.7 585.6,1297 814.4,1103 800.8,1091.3 782.6,1076.2 762.1,1059.5 740.1,1041.7 718.2,1023.6 697.7,1006.4 680.4,991.5 666.9,979.3 654.6,966.5 642.5,953.1 631.9,941.3 623.1,931.1 616,922.9 610.5,916.7 606.2,912.5 602.5,910.6 599.2,909.3 597.8,904.5 599.7,895.3 605.1,882.8 613.3,868 623.5,851.4 634.7,833 644.4,814.8 653,798.3 663.6,781.1 676.2,762.3 689.7,742.5 702.9,721.9 714.4,700.5 723.2,678.1 727.1,654.4 723.9,631.4 715.1,611.8 703.3,595.1 690.1,580.4 676.4,567.3 663.2,555.8 651.5,546 642.3,538.1 635.8,530.9 629.3,525.7 623,522.3 617.1,520.2 611.7,519.1 607.1,518.5 603.6,518 600.9,517.1" fill="url(#track)" />
<polyline points="599.6,521.3 611,523.4 626.9,529.3 645.9,550.7 673.8,591.5 689.5,636.1 673.2,672.9 628.5,717.4 580.4,764.7 540.6,805.9 500.7,853.1 481.3,918.1 491.7,983.5 517,1045.6 556.9,1115.8 611.1,1191 649.6,1242.7" fill="none" stroke="#9c7a52" stroke-width="3.5" opacity=".45"/>
<polyline points="600.4,518.7 611.4,520.8 628.4,527.1 649.3,547.9 683.7,584.7 710.5,633.2 698.4,689.8 657.7,744.8 619.6,795.3 585,843.9 560,884.5 557.7,914.7 572,951.5 601.1,997.3 642.9,1048.9 703.4,1110.6 750.4,1157.3" fill="none" stroke="#9c7a52" stroke-width="3.5" opacity=".45"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(599.6 521.3) rotate(17.5) scale(0.5)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(600.4 518.7) rotate(17.5) scale(0.5)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(654.8 562.8) rotate(50.1) scale(0.6)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(659.9 558.6) rotate(50.1) scale(0.6)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(645.1 702) rotate(132.2) scale(1.1)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(672.4 726.7) rotate(132.2) scale(1.1)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(500.7 853.1) rotate(117.9) scale(1.5)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(560 884.5) rotate(117.9) scale(1.5)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(527.4 1066.7) rotate(57.9) scale(2)"/>
<use href="#tk" stroke="#8a6d48" opacity=".55" transform="translate(612.6 1013.3) rotate(57.9) scale(2)"/>
<ellipse cx="634.7" cy="532.1" rx="1" ry="0.6" fill="#d8c39a" opacity=".8"/>
<ellipse cx="670.8" cy="654.4" rx="2.3" ry="0.8" fill="#8c7656" opacity=".8"/>
<ellipse cx="545.4" cy="835.2" rx="1.7" ry="1.5" fill="#8c7656" opacity=".8"/>
<ellipse cx="463.3" cy="1021.5" rx="2.4" ry="1.4" fill="#8c7656" opacity=".8"/>
<ellipse cx="683.4" cy="1052.2" rx="2.3" ry="2.3" fill="#8c7656" opacity=".8"/>
<ellipse cx="634.1" cy="532.7" rx="0.9" ry="0.6" fill="#8c7656" opacity=".8"/>
<ellipse cx="503.3" cy="978.9" rx="3.9" ry="1.9" fill="#a88f6a" opacity=".8"/>
<ellipse cx="712.3" cy="612.8" rx="1.9" ry="1" fill="#8c7656" opacity=".8"/>
<ellipse cx="695.2" cy="635.3" rx="1.6" ry="0.7" fill="#a88f6a" opacity=".8"/>
<ellipse cx="611.1" cy="522.7" rx="1.6" ry="0.8" fill="#d8c39a" opacity=".8"/>
<ellipse cx="680.7" cy="586.8" rx="1.3" ry="1.1" fill="#a88f6a" opacity=".8"/>
<ellipse cx="522.5" cy="1017.2" rx="4.1" ry="1.2" fill="#8c7656" opacity=".8"/>
<ellipse cx="654.7" cy="1075.8" rx="4.2" ry="2.1" fill="#d8c39a" opacity=".8"/>
<ellipse cx="659.5" cy="715.1" rx="2.2" ry="0.8" fill="#8c7656" opacity=".8"/>
<ellipse cx="527.5" cy="949.6" rx="2.7" ry="2" fill="#8c7656" opacity=".8"/>
<ellipse cx="566" cy="938" rx="1.7" ry="1.9" fill="#d8c39a" opacity=".8"/>
<ellipse cx="607.9" cy="811.3" rx="2" ry="1.5" fill="#d8c39a" opacity=".8"/>
<ellipse cx="616.1" cy="523.7" rx="1.6" ry="0.7" fill="#a88f6a" opacity=".8"/>
<ellipse cx="621.6" cy="1007.6" rx="3.3" ry="2.2" fill="#a88f6a" opacity=".8"/>
<ellipse cx="607.1" cy="729.1" rx="1.7" ry="1.4" fill="#a88f6a" opacity=".8"/>
<ellipse cx="516.4" cy="953" rx="3.8" ry="1.9" fill="#d8c39a" opacity=".8"/>
<ellipse cx="753.5" cy="1101.7" rx="4.9" ry="1.7" fill="#a88f6a" opacity=".8"/>
<ellipse cx="631.5" cy="1057.8" rx="4.4" ry="2.5" fill="#a88f6a" opacity=".8"/>
<ellipse cx="670" cy="572.3" rx="1.7" ry="0.7" fill="#d8c39a" opacity=".8"/>
<ellipse cx="632" cy="752.1" rx="1.4" ry="1.1" fill="#d8c39a" opacity=".8"/>
<ellipse cx="609.8" cy="951.8" rx="2.6" ry="1.6" fill="#a88f6a" opacity=".8"/>
<ellipse cx="622.6" cy="823.2" rx="1.6" ry="1.1" fill="#a88f6a" opacity=".8"/>
<ellipse cx="436.6" cy="920.1" rx="2" ry="1.5" fill="#8c7656" opacity=".8"/>
<ellipse cx="441.6" cy="889.9" rx="1.8" ry="1.9" fill="#a88f6a" opacity=".8"/>
<ellipse cx="484" cy="1037.7" rx="2.1" ry="1.2" fill="#8c7656" opacity=".8"/>
<polyline points="0,1010 402,926" fill="none" stroke="#3f5a2e" stroke-width="8" opacity=".16"/>
<path d="M16 944.2L78 932.4L78 943.3L16 955.1Z" fill="url(#wood)" />
<line x1="20" y1="947.4" x2="74" y2="935.7" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="22,949.1 47.6,942.4 72,937.3" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="22,952.3 50.2,947.4 72,940.6" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="20" cy="949.6" r="1.5" fill="#6f5636" />
<circle cx="74" cy="937.9" r="1.5" fill="#6f5636" />
<path d="M16 870.5L78 859.7L78 870.6L16 881.4Z" fill="url(#wood)" />
<line x1="20" y1="873.8" x2="74" y2="862.9" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="22,875.4 53,869.7 72,864.6" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="22,878.7 42.8,873 72,867.8" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="20" cy="875.9" r="1.5" fill="#6f5636" />
<circle cx="74" cy="865.1" r="1.5" fill="#6f5636" />
<path d="M78 932.4L140 920.7L140 931.4L78 943.2Z" fill="url(#wood)" />
<line x1="82" y1="935.7" x2="136" y2="923.9" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="84,937.3 108.9,931.1 134,925.5" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="84,940.5 103.6,934.6 134,928.7" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="82" cy="937.8" r="1.5" fill="#6f5636" />
<circle cx="136" cy="926.1" r="1.5" fill="#6f5636" />
<path d="M78 859.7L140 848.8L140 859.6L78 870.4Z" fill="url(#wood)" />
<line x1="82" y1="862.9" x2="136" y2="852.1" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="84,864.5 112.7,859.3 134,853.7" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="84,867.7 109.8,863.2 134,856.9" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="82" cy="865" r="1.5" fill="#6f5636" />
<circle cx="136" cy="854.2" r="1.5" fill="#6f5636" />
<path d="M140 920.7L202 908.9L202 919.6L140 931.3Z" fill="url(#wood)" />
<line x1="144" y1="923.9" x2="198" y2="912.1" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="146,925.5 173.2,919.1 196,913.7" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="146,928.6 174.3,922.5 196,916.9" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="144" cy="926" r="1.5" fill="#6f5636" />
<circle cx="198" cy="914.2" r="1.4" fill="#6f5636" />
<path d="M140 848.8L202 838L202 848.6L140 859.5Z" fill="url(#wood)" />
<line x1="144" y1="852" x2="198" y2="841.2" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="146,853.6 168,848 196,842.8" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="146,856.8 174.4,852.4 196,846" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="144" cy="854.1" r="1.5" fill="#6f5636" />
<circle cx="198" cy="843.3" r="1.4" fill="#6f5636" />
<path d="M202 908.9L264 897.2L264 907.7L202 919.4Z" fill="url(#wood)" />
<line x1="206" y1="912.1" x2="260" y2="900.3" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="208,913.7 227.3,907.4 258,901.9" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="208,916.8 228.9,911.1 258,905.1" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="206" cy="914.2" r="1.4" fill="#6f5636" />
<circle cx="260" cy="902.4" r="1.4" fill="#6f5636" />
<path d="M202 838L264 827.2L264 837.7L202 848.5Z" fill="url(#wood)" />
<line x1="206" y1="841.1" x2="260" y2="830.3" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="208,842.7 227.7,837.1 258,831.9" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="208,845.9 227.3,840 258,835" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="206" cy="843.2" r="1.4" fill="#6f5636" />
<circle cx="260" cy="832.4" r="1.4" fill="#6f5636" />
<path d="M264 897.2L326 885.4L326 895.8L264 907.5Z" fill="url(#wood)" />
<line x1="268" y1="900.3" x2="322" y2="888.5" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="270,901.8 294.8,895.7 320,890.1" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="270,905 289.5,898.6 320,893.2" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="268" cy="902.4" r="1.4" fill="#6f5636" />
<circle cx="322" cy="890.6" r="1.4" fill="#6f5636" />
<path d="M264 827.2L326 816.3L326 826.7L264 837.5Z" fill="url(#wood)" />
<line x1="268" y1="830.3" x2="322" y2="819.4" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="270,831.8 292.1,825.6 320,821" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="270,834.9 295.4,830.2 320,824.1" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="268" cy="832.3" r="1.4" fill="#6f5636" />
<circle cx="322" cy="821.5" r="1.4" fill="#6f5636" />
<path d="M326 885.4L388 873.7L388 883.9L326 895.7Z" fill="url(#wood)" />
<line x1="330" y1="888.5" x2="384" y2="876.8" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="332,890 362.5,883.9 382,878.3" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="332,893.1 360.3,887.5 382,881.4" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="330" cy="890.5" r="1.4" fill="#6f5636" />
<circle cx="384" cy="878.8" r="1.4" fill="#6f5636" />
<path d="M326 816.3L388 805.5L388 815.7L326 826.6Z" fill="url(#wood)" />
<line x1="330" y1="819.4" x2="384" y2="808.6" stroke="#f3e3bd" stroke-width="1.4" opacity=".6"/>
<polyline points="332,820.9 357.8,815.5 382,810.1" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<polyline points="332,824 362.4,817.9 382,813.2" fill="none" stroke="#9a7448" stroke-width="1" opacity=".5"/>
<circle cx="330" cy="821.4" r="1.4" fill="#6f5636" />
<circle cx="384" cy="810.6" r="1.4" fill="#6f5636" />
<ellipse cx="22" cy="998.8" rx="12" ry="3.5" fill="url(#shade)" />
<rect x="9" y="821.4" width="14" height="175.4" fill="url(#wood)" />
<polygon points="9,825.4 16,818.4 23,825.4" fill="#e6cfa0" />
<line x1="14" y1="831.4" x2="13.5" y2="991.8" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="19" y1="833.4" x2="19.5" y2="988.8" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="84" cy="986.4" rx="11.8" ry="3.4" fill="url(#shade)" />
<rect x="71.1" y="811.1" width="13.8" height="173.3" fill="url(#wood)" />
<polygon points="71.1,815.1 78,808.2 84.9,815.1" fill="#e6cfa0" />
<line x1="76" y1="821.1" x2="75.5" y2="979.4" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="81" y1="823.1" x2="81.4" y2="976.4" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="146" cy="974" rx="11.7" ry="3.4" fill="url(#shade)" />
<rect x="133.2" y="800.9" width="13.6" height="171.1" fill="url(#wood)" />
<polygon points="133.2,804.9 140,798 146.8,804.9" fill="#e6cfa0" />
<line x1="138.1" y1="810.9" x2="137.6" y2="967" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="142.9" y1="812.9" x2="143.4" y2="964" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="208" cy="961.6" rx="11.5" ry="3.4" fill="url(#shade)" />
<rect x="195.3" y="790.7" width="13.4" height="168.9" fill="url(#wood)" />
<polygon points="195.3,794.7 202,787.8 208.7,794.7" fill="#e6cfa0" />
<line x1="200.1" y1="800.7" x2="199.6" y2="954.6" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="204.9" y1="802.7" x2="205.4" y2="951.6" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="270" cy="949.2" rx="11.4" ry="3.3" fill="url(#shade)" />
<rect x="257.4" y="780.5" width="13.3" height="166.7" fill="url(#wood)" />
<polygon points="257.4,784.5 264,777.7 270.6,784.5" fill="#e6cfa0" />
<line x1="262.1" y1="790.5" x2="261.6" y2="942.2" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="266.8" y1="792.5" x2="267.3" y2="939.2" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="332" cy="936.8" rx="11.2" ry="3.3" fill="url(#shade)" />
<rect x="319.5" y="770.3" width="13.1" height="164.5" fill="url(#wood)" />
<polygon points="319.5,774.3 326,767.5 332.5,774.3" fill="#e6cfa0" />
<line x1="324.1" y1="780.3" x2="323.7" y2="929.8" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="328.8" y1="782.3" x2="329.3" y2="926.8" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="394" cy="924.4" rx="11.1" ry="3.2" fill="url(#shade)" />
<rect x="381.5" y="760.1" width="12.9" height="162.3" fill="url(#wood)" />
<polygon points="381.5,764.1 388,757.3 394.5,764.1" fill="#e6cfa0" />
<line x1="386.2" y1="770.1" x2="385.7" y2="917.4" stroke="#9a7448" stroke-width="1" opacity=".45"/>
<line x1="390.8" y1="772.1" x2="391.2" y2="914.4" stroke="#9a7448" stroke-width="1" opacity=".35"/>
<ellipse cx="450" cy="890" rx="170" ry="24" fill="url(#shade)" />
<ellipse cx="380" cy="879.4" rx="52.9" ry="12.9" fill="url(#shade)" />
<circle cx="372" cy="838" r="46" fill="url(#hay)" />
<circle cx="377.5" cy="845.4" r="42.3" fill="#8c5f2a" opacity=".16"/>
<polyline points="371.8,843.5 364.8,840 366.7,830.1 379.1,828.9 384.7,842.6 371.5,853.5 355.2,843 360.9,822 385,820.9 394.2,845.7 371.6,863.5 345.8,846.2 354.9,814 390.6,812.7 403.8,848.4 372,873.4 336.4,849.6 348.7,806.2 396.1,804.3" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="374.3" y1="851.6" x2="379.3" y2="881.1" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="370.6" y1="851.7" x2="367.6" y2="881.5" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M339.8 824.2A46 46 0 0 1 367.4 794.3" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<ellipse cx="460" cy="885.6" rx="50.6" ry="12.3" fill="url(#shade)" />
<circle cx="452" cy="846" r="44" fill="url(#hay)" />
<circle cx="457.3" cy="853" r="40.5" fill="#8c5f2a" opacity=".16"/>
<polyline points="456.6,848.5 452,853.2 444,850.3 442.8,839.9 453.2,833.1 465.6,840.2 465.1,856.4 448.7,864.3 432.5,852.5 435.7,830.6 458.3,822.5 477.5,839.9 470.8,867 441.8,874.3 420.4,850.7 431.7,818.9 467,813.5 489.6,843.7 472.9,879.6" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="438.8" y1="846.1" x2="410.2" y2="846.3" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="459.3" y1="857" x2="475" y2="880.9" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M421.2 832.8A44 44 0 0 1 447.6 804.2" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<ellipse cx="534" cy="877.4" rx="52.9" ry="12.9" fill="url(#shade)" />
<circle cx="526" cy="836" r="46" fill="url(#hay)" />
<circle cx="531.5" cy="843.4" r="42.3" fill="#8c5f2a" opacity=".16"/>
<polyline points="524.9,841.4 518.8,838.1 519.3,829.2 529.4,825 539.2,833.4 535.8,848 519.3,852.1 506.6,837.9 514.1,818.1 537.1,815.3 551.5,836 539,860.2 509.7,860.5 494.7,833 513.1,805.2 548.4,808.5 562.7,843.1 537.7,873.6 496.9,865.5" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="528.8" y1="849.5" x2="535" y2="878.8" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="522.1" y1="849.2" x2="513.7" y2="877.9" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M493.8 822.2A46 46 0 0 1 521.4 792.3" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<ellipse cx="418" cy="817.8" rx="48.3" ry="11.8" fill="url(#shade)" />
<circle cx="410" cy="780" r="42" fill="url(#hay)" />
<circle cx="415" cy="786.7" r="38.6" fill="#8c5f2a" opacity=".16"/>
<polyline points="411.4,784.8 404.9,784.6 402,776.7 409.4,769.5 420.8,774.1 421.5,788.2 407.3,795.7 392.9,784.9 397,765.3 418.3,760.3 433.2,778.8 422,802 394.3,801.8 381.7,775 401.8,750.6 434.3,758.7 441.4,793.4 411.7,815.9 376.7,798" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="413.6" y1="792.1" x2="421.2" y2="818.3" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="397.5" y1="781.7" x2="370.5" y2="785.4" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M380.6 767.4A42 42 0 0 1 405.8 740.1" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<ellipse cx="500" cy="813.8" rx="48.3" ry="11.8" fill="url(#shade)" />
<circle cx="492" cy="776" r="42" fill="url(#hay)" />
<circle cx="497" cy="782.7" r="38.6" fill="#8c5f2a" opacity=".16"/>
<polyline points="489.7,771.5 496.8,771.1 499.8,779.8 490.6,786.4 479.9,778.3 485.2,763.6 502.9,764.3 508.1,783.4 489.8,795.5 471,780.3 480.4,755.8 508.7,757.4 516.6,786.8 489.2,804.6 462.2,782.7 475.4,748.3 514.4,750.2 525.2,789.9 489.1,813.7" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="504.5" y1="774.2" x2="531.5" y2="770.4" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="488.4" y1="763.9" x2="480.5" y2="737.8" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M462.6 763.4A42 42 0 0 1 487.8 736.1" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<ellipse cx="460" cy="752.2" rx="43.7" ry="10.6" fill="url(#shade)" />
<circle cx="452" cy="718" r="38" fill="url(#hay)" />
<circle cx="456.6" cy="724.1" r="35" fill="#8c5f2a" opacity=".16"/>
<polyline points="448.5,715 452.3,711.8 458.5,713.6 461,721 455.7,728.5 445,728.7 437.6,719 441.4,705.9 455.4,700.6 469.4,709.4 470.8,727.4 456.3,740.3 435.8,736.2 426.1,716.1 436.9,694.9 461.7,690.4 481.4,708.5 478.8,736.5 453.6,752.2" fill="none" stroke="#b58a48" stroke-width="2" opacity=".7"/>
<line x1="442.9" y1="711.1" x2="423.3" y2="696.1" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<line x1="444.8" y1="709.2" x2="429.2" y2="690" stroke="#a97c39" stroke-width="1.4" opacity=".5"/>
<path d="M425.4 706.6A38 38 0 0 1 448.2 681.9" fill="none" stroke="#fff1c0" stroke-width="4" opacity=".6"/>
<use href="#hs" fill="#e5c46f" transform="translate(529.1 874.2) rotate(-17.4) scale(1.3)"/>
<use href="#hs" fill="#e5c46f" transform="translate(415.2 894.1) rotate(6.3) scale(1)"/>
<use href="#hs" fill="#e5c46f" transform="translate(421 873.1) rotate(-10.8) scale(0.9)"/>
<use href="#hs" fill="#e5c46f" transform="translate(331.2 886) rotate(8.4) scale(1.4)"/>
<use href="#hs" fill="#e5c46f" transform="translate(562.7 895) rotate(-22.5) scale(1)"/>
<use href="#hs" fill="#e5c46f" transform="translate(379.1 889.5) rotate(34.4) scale(0.8)"/>
<use href="#hs" fill="#e5c46f" transform="translate(396.3 900.9) rotate(-13.2) scale(0.9)"/>
<use href="#hs" fill="#e5c46f" transform="translate(493.1 890.3) rotate(12) scale(0.9)"/>
<ellipse cx="210" cy="722" rx="150" ry="36" fill="url(#shade)" />
<path d="M116 706Q124 650 120 600L146 600Q142 652 156 706Z" fill="#6b5544" />
<path d="M120 640L96 610L104 606L126 632Z" fill="#6b5544" />
<ellipse cx="159.2" cy="577" rx="82.8" ry="27.6" fill="#3f5e35" opacity=".35"/>
<circle cx="161.2" cy="483.1" r="19.3" fill="#5f8048" />
<circle cx="208.4" cy="548.8" r="23.8" fill="#5f8048" />
<circle cx="135" cy="569.2" r="17.5" fill="#5f8048" />
<circle cx="184.5" cy="502.6" r="19.2" fill="#5f8048" />
<circle cx="103.7" cy="565.2" r="18.5" fill="#5f8048" />
<circle cx="215.9" cy="499.1" r="23.3" fill="#5f8048" />
<circle cx="150.8" cy="521.8" r="22" fill="#5f8048" />
<circle cx="164.3" cy="536.1" r="19.2" fill="#5f8048" />
<circle cx="106.1" cy="522.2" r="18.6" fill="#5f8048" />
<circle cx="99.1" cy="514.8" r="14.7" fill="#5f8048" />
<circle cx="176.1" cy="515.6" r="23.9" fill="#5f8048" />
<circle cx="172.2" cy="578.1" r="15.8" fill="#5f8048" />
<circle cx="197.2" cy="491.9" r="16.1" fill="#5f8048" />
<circle cx="197.5" cy="472.5" r="21.7" fill="#5f8048" />
<circle cx="68.6" cy="512" r="18" fill="#5f8048" />
<circle cx="145.7" cy="570.1" r="15.6" fill="#5f8048" />
<circle cx="186.9" cy="482" r="7" fill="#c4dc9c" opacity=".45"/>
<circle cx="186.1" cy="489.9" r="7.1" fill="#c4dc9c" opacity=".45"/>
<circle cx="105.3" cy="494.8" r="9.1" fill="#c4dc9c" opacity=".45"/>
<circle cx="118.2" cy="501.9" r="8.6" fill="#c4dc9c" opacity=".45"/>
<circle cx="159.9" cy="498.1" r="9.8" fill="#c4dc9c" opacity=".45"/>
<circle cx="105.7" cy="491.5" r="6.8" fill="#c4dc9c" opacity=".45"/>
<ellipse cx="122.2" cy="524.4" rx="55.8" ry="18.6" fill="#3f5e35" opacity=".35"/>
<circle cx="166.5" cy="478.2" r="14.9" fill="#74945a" />
<circle cx="108.6" cy="453.9" r="11.6" fill="#74945a" />
<circle cx="120.3" cy="479.9" r="12" fill="#74945a" />
<circle cx="91.8" cy="469.1" r="10.8" fill="#74945a" />
<circle cx="111.8" cy="502.7" r="11.6" fill="#74945a" />
<circle cx="110.8" cy="506.3" r="11.5" fill="#74945a" />
<circle cx="154.3" cy="496.6" r="15.9" fill="#74945a" />
<circle cx="107" cy="459.5" r="10" fill="#74945a" />
<circle cx="93.8" cy="465.4" r="4.7" fill="#c4dc9c" opacity=".45"/>
<circle cx="90.1" cy="459.7" r="5.4" fill="#c4dc9c" opacity=".45"/>
<circle cx="79" cy="468" r="5.6" fill="#c4dc9c" opacity=".45"/>
<ellipse cx="128" cy="562" rx="60" ry="18" fill="#3f5e35" opacity=".45"/>
<ellipse cx="1076" cy="790" rx="130" ry="32" fill="url(#shade)" />
<path d="M1152 720Q1158 660 1150 600L1176 600Q1170 662 1182 720Z" fill="#6b5544" />
<ellipse cx="1156.4" cy="584.1" rx="75.6" ry="25.2" fill="#3f5e35" opacity=".35"/>
<circle cx="1197.5" cy="531.1" r="15.9" fill="#5b7d48" />
<circle cx="1104.9" cy="516.7" r="16.8" fill="#5b7d48" />
<circle cx="1089" cy="554" r="20.4" fill="#5b7d48" />
<circle cx="1103.9" cy="570.7" r="14.4" fill="#5b7d48" />
<circle cx="1105.1" cy="526.9" r="20.8" fill="#5b7d48" />
<circle cx="1109.7" cy="548.3" r="15.1" fill="#5b7d48" />
<circle cx="1214.1" cy="544.8" r="15" fill="#5b7d48" />
<circle cx="1155.7" cy="581.5" r="17.6" fill="#5b7d48" />
<circle cx="1119.8" cy="521.9" r="16.9" fill="#5b7d48" />
<circle cx="1120.8" cy="569.5" r="15.5" fill="#5b7d48" />
<circle cx="1153.2" cy="589.9" r="16" fill="#5b7d48" />
<circle cx="1141.1" cy="488.5" r="21.4" fill="#5b7d48" />
<circle cx="1123.5" cy="577.9" r="20.7" fill="#5b7d48" />
<circle cx="1213.5" cy="542.1" r="15.2" fill="#5b7d48" />
<circle cx="1177.3" cy="507.5" r="8.6" fill="#c4dc9c" opacity=".45"/>
<circle cx="1172.9" cy="495.9" r="8.2" fill="#c4dc9c" opacity=".45"/>
<circle cx="1160.8" cy="507.4" r="8.4" fill="#c4dc9c" opacity=".45"/>
<circle cx="1112.2" cy="510.6" r="9.2" fill="#c4dc9c" opacity=".45"/>
<circle cx="1106.3" cy="510.2" r="6.9" fill="#c4dc9c" opacity=".45"/>
<ellipse cx="1201.6" cy="530.7" rx="50.4" ry="16.8" fill="#3f5e35" opacity=".35"/>
<circle cx="1217.1" cy="481.1" r="10.6" fill="#7b9a5e" />
<circle cx="1220.4" cy="472.5" r="11.7" fill="#7b9a5e" />
<circle cx="1217.4" cy="511.2" r="11.6" fill="#7b9a5e" />
<circle cx="1160.2" cy="507.5" r="10.6" fill="#7b9a5e" />
<circle cx="1190" cy="488" r="11.9" fill="#7b9a5e" />
<circle cx="1198.7" cy="458" r="14.1" fill="#7b9a5e" />
<circle cx="1213.9" cy="477" r="12.7" fill="#7b9a5e" />
<circle cx="1180.8" cy="483.8" r="5.1" fill="#c4dc9c" opacity=".45"/>
<circle cx="1173.3" cy="486.3" r="5.2" fill="#c4dc9c" opacity=".45"/>
<circle cx="1205.9" cy="479.8" r="5.2" fill="#c4dc9c" opacity=".45"/>
<ellipse cx="940" cy="872" rx="210" ry="22" fill="url(#shade)" />
<rect x="786" y="862" width="276" height="12" fill="#d4c7a0" />
<rect x="790" y="640" width="260" height="224" fill="url(#barn)" />
<path d="M790 640L920 520L1050 640Z" fill="url(#barn)" />
<line x1="803" y1="640" x2="803" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="803" y1="631" x2="803" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="829" y1="640" x2="829" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="829" y1="607" x2="829" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="855" y1="640" x2="855" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="855" y1="583" x2="855" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="881" y1="640" x2="881" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="881" y1="559" x2="881" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="907" y1="640" x2="907" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="907" y1="535" x2="907" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="933" y1="640" x2="933" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="933" y1="535" x2="933" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="959" y1="640" x2="959" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="959" y1="559" x2="959" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="985" y1="640" x2="985" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="985" y1="583" x2="985" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="1011" y1="640" x2="1011" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="1011" y1="607" x2="1011" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="1037" y1="640" x2="1037" y2="866" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<line x1="1037" y1="631" x2="1037" y2="640" stroke="#8f3b2e" stroke-width="1.2" opacity=".5"/>
<polyline points="786,646 920,524 1054,646" fill="none" stroke="#efe6cc" stroke-width="7" />
<polygon points="1050,640 1095,612 1095,850 1050,868" fill="#8e3f33" />
<line x1="1058" y1="635" x2="1058" y2="864.8" stroke="#6e2f25" stroke-width="1.2" opacity=".5"/>
<line x1="1066" y1="630" x2="1066" y2="861.6" stroke="#6e2f25" stroke-width="1.2" opacity=".5"/>
<line x1="1074" y1="625.1" x2="1074" y2="858.4" stroke="#6e2f25" stroke-width="1.2" opacity=".5"/>
<line x1="1082" y1="620.1" x2="1082" y2="855.2" stroke="#6e2f25" stroke-width="1.2" opacity=".5"/>
<line x1="1090" y1="615.1" x2="1090" y2="852" stroke="#6e2f25" stroke-width="1.2" opacity=".5"/>
<polygon points="1050,640 1095,612 1095,850 1050,868" fill="none" stroke="none"/>
<polygon points="920,520 1050,640 1095,612 965,492" fill="#6e5a4e" />
<use href="#sh" fill="#6f5a4b" transform="translate(929.9 526.4) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(939.7 520.3) scale(1)"/>
<use href="#sh" fill="#8a7464" transform="translate(949.5 514.2) scale(0.9)"/>
<use href="#sh" fill="#7a6252" transform="translate(959.3 508.1) scale(1)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(969.1 502) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(951.1 538.3) scale(0.9)"/>
<use href="#sh" fill="#8a7464" transform="translate(960.8 532.2) scale(1)"/>
<use href="#sh" fill="#8a7464" transform="translate(970.6 526.2) scale(1)"/>
<use href="#sh" fill="#8a7464" transform="translate(980.4 520.1) scale(1)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(962.4 556.4) scale(1)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(972.2 550.3) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(982 544.2) scale(0.9)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(991.8 538.1) scale(0.9)"/>
<use href="#sh" fill="#8a7464" transform="translate(1001.6 532) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(983.6 568.3) scale(1)"/>
<use href="#sh" fill="#8a7464" transform="translate(993.3 562.2) scale(0.9)"/>
<use href="#sh" fill="#7a6252" transform="translate(1003.1 556.2) scale(0.9)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(1012.9 550.1) scale(1)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(994.9 586.4) scale(0.9)"/>
<use href="#sh" fill="#94806e" transform="translate(1004.7 580.3) scale(0.9)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(1014.5 574.2) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(1024.3 568.1) scale(0.9)"/>
<use href="#sh" fill="#7a6252" transform="translate(1034.1 562) scale(0.9)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(1016.1 598.3) scale(1)"/>
<use href="#sh" fill="#6f5a4b" transform="translate(1025.8 592.2) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(1035.6 586.2) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(1045.4 580.1) scale(0.9)"/>
<use href="#sh" fill="#94806e" transform="translate(1027.4 616.4) scale(0.9)"/>
<use href="#sh" fill="#94806e" transform="translate(1037.2 610.3) scale(1)"/>
<use href="#sh" fill="#7a6252" transform="translate(1047 604.2) scale(0.9)"/>
<use href="#sh" fill="#7a6252" transform="translate(1056.8 598.1) scale(0.9)"/>
<use href="#sh" fill="#7a6252" transform="translate(1066.6 592) scale(0.9)"/>
<use href="#sh" fill="#8a7464" transform="translate(1048.6 628.3) scale(0.9)"/>
<use href="#sh" fill="#94806e" transform="translate(1058.3 622.2) scale(1)"/>
<use href="#sh" fill="#94806e" transform="translate(1068.1 616.2) scale(0.9)"/>
<use href="#sh" fill="#94806e" transform="translate(1077.9 610.1) scale(0.9)"/>
<line x1="1050" y1="640" x2="1095" y2="612" stroke="#efe6cc" stroke-width="6" />
<line x1="920" y1="520" x2="965" y2="492" stroke="#5b4b40" stroke-width="3" />
<rect x="784" y="634" width="272" height="8" fill="#efe6cc" />
<rect x="786" y="640" width="10" height="226" fill="#efe6cc" />
<rect x="1040" y="640" width="10" height="226" fill="#efe6cc" />
<rect x="896" y="552" width="48" height="4" fill="#efe6cc" />
<rect x="908" y="556" width="24" height="30" fill="#efe6cc" />
<rect x="911" y="559" width="18" height="26" fill="#5c2a22" />
<line x1="920" y1="540" x2="920" y2="552" stroke="#5a4a3a" stroke-width="1.5" />
<circle cx="920" cy="541" r="2.2" fill="#8a7a68" />
<rect x="803" y="671" width="50" height="56" fill="#efe6cc" />
<rect x="808" y="676" width="40" height="46" fill="#5b7a7a" />
<rect x="808" y="676" width="40" height="22" fill="#a9cfd9" opacity=".55"/>
<polygon points="812,698 824,698 816,720 810,720" fill="#f4eedc" opacity=".35"/>
<line x1="828" y1="676" x2="828" y2="722" stroke="#efe6cc" stroke-width="3" />
<line x1="808" y1="699" x2="848" y2="699" stroke="#efe6cc" stroke-width="3" />
<rect x="800" y="726" width="56" height="6" fill="#d8cba8" />
<rect x="803" y="666" width="50" height="5" fill="#8e3f33" opacity=".6"/>
<rect x="985" y="671" width="50" height="56" fill="#efe6cc" />
<rect x="990" y="676" width="40" height="46" fill="#5b7a7a" />
<rect x="990" y="676" width="40" height="22" fill="#a9cfd9" opacity=".55"/>
<polygon points="994,698 1006,698 998,720 992,720" fill="#f4eedc" opacity=".35"/>
<line x1="1010" y1="676" x2="1010" y2="722" stroke="#efe6cc" stroke-width="3" />
<line x1="990" y1="699" x2="1030" y2="699" stroke="#efe6cc" stroke-width="3" />
<rect x="982" y="726" width="56" height="6" fill="#d8cba8" />
<rect x="985" y="666" width="50" height="5" fill="#8e3f33" opacity=".6"/>
<rect x="874" y="694" width="92" height="174" fill="#efe6cc" />
<rect x="880" y="700" width="38" height="168" fill="#8c3b2d" />
<rect x="922" y="700" width="38" height="168" fill="#7d3427" />
<line x1="884" y1="704" x2="914" y2="864" stroke="#efe6cc" stroke-width="4" opacity=".85"/>
<line x1="914" y1="704" x2="884" y2="864" stroke="#efe6cc" stroke-width="4" opacity=".85"/>
<line x1="926" y1="704" x2="956" y2="864" stroke="#efe6cc" stroke-width="4" opacity=".85"/>
<line x1="956" y1="704" x2="926" y2="864" stroke="#efe6cc" stroke-width="4" opacity=".85"/>
<line x1="920" y1="700" x2="920" y2="868" stroke="#4f2019" stroke-width="2.5" />
<circle cx="914" cy="790" r="2.6" fill="#e8d9a8" />
<circle cx="926" cy="790" r="2.6" fill="#e8d9a8" />
<polygon points="1064,716 1084,710 1084,730 1064,736" fill="#5b4a40" />
<line x1="1064" y1="716" x2="1084" y2="710" stroke="#efe6cc" stroke-width="2" />
<rect x="790" y="640" width="260" height="5" fill="#5b2a20" opacity=".35"/>
<ellipse cx="1120" cy="882" rx="110" ry="24" fill="url(#shade)" />
<use href="#tf" fill="#6f8c4c" transform="translate(791.6 1113.7) scale(1.3)"/>
<use href="#tf" fill="#a3b56f" transform="translate(107.4 790.1) scale(0.7)"/>
<use href="#tf" fill="#8ea55e" transform="translate(284 1014.2) scale(1.1)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(1104.4 778) scale(0.7)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(269.9 792.3) scale(0.7)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(794.6 965.8) scale(1)"/>
<use href="#tf" fill="#8ea55e" transform="translate(255.9 955.3) scale(1)"/>
<use href="#tf" fill="#8ea55e" transform="translate(68.9 853.5) scale(0.8)"/>
<use href="#tf" fill="#5f7d43" transform="translate(127.2 897.4) scale(0.9)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(904.1 1061.2) scale(1.2)"/>
<use href="#tf" fill="#8ea55e" transform="translate(1008.2 1138) scale(1.3)"/>
<use href="#tf" fill="#8ea55e" transform="translate(689 950.6) scale(1)"/>
<use href="#tf" fill="#7d9652" transform="translate(413 987.7) scale(1)"/>
<use href="#tf" fill="#a3b56f" transform="translate(285.9 853.8) scale(0.8)"/>
<use href="#tf" fill="#7d9652" transform="translate(1166 906.8) scale(0.9)"/>
<use href="#tf" fill="#5f7d43" transform="translate(220 861.1) scale(0.8)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(743.5 794.2) scale(0.7)"/>
<use href="#tf" fill="#5f7d43" transform="translate(142.4 993.6) scale(1.1)"/>
<use href="#tf" fill="#5f7d43" transform="translate(1136.3 899.1) scale(0.9)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(-3 1192) scale(1.4)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(88.3 862.6) scale(0.8)"/>
<use href="#tf" fill="#a3b56f" transform="translate(250.1 619.8) scale(0.4)"/>
<use href="#tf" fill="#8ea55e" transform="translate(801.8 1064.7) scale(1.2)"/>
<use href="#tf" fill="#7d9652" transform="translate(619.4 1049.1) scale(1.1)"/>
<use href="#tf" fill="#7d9652" transform="translate(25.5 1011.5) scale(1.1)"/>
<use href="#tf" fill="#7d9652" transform="translate(1112.3 935.1) scale(1)"/>
<use href="#tf" fill="#8ea55e" transform="translate(1011.1 1137.6) scale(1.3)"/>
<use href="#tf" fill="#a3b56f" transform="translate(685 1001.1) scale(1.1)"/>
<use href="#tf" fill="#8ea55e" transform="translate(349.9 1139.7) scale(1.3)"/>
<use href="#tf" fill="#a3b56f" transform="translate(387.9 930.1) scale(1)"/>
<use href="#tf" fill="#a3b56f" transform="translate(278.8 1122.2) scale(1.3)"/>
<use href="#tf" fill="#7d9652" transform="translate(390.2 1128.5) scale(1.3)"/>
<use href="#tf" fill="#7d9652" transform="translate(487.8 1177.7) scale(1.4)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(609.1 604.6) scale(0.4)"/>
<use href="#tf" fill="#7d9652" transform="translate(161.5 932.6) scale(1)"/>
<use href="#tf" fill="#8ea55e" transform="translate(34 1193.7) scale(1.4)"/>
<use href="#tf" fill="#7d9652" transform="translate(308.9 1149.7) scale(1.3)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(1157.7 749) scale(0.6)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(856.3 1107.8) scale(1.2)"/>
<use href="#tf" fill="#5f7d43" transform="translate(122.6 1114.1) scale(1.5)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(249.1 1123.3) scale(1.3)"/>
<use href="#tf" fill="#5f7d43" transform="translate(706.8 1088) scale(1.4)"/>
<use href="#tf" fill="#5f7d43" transform="translate(29.9 1104.2) scale(1.3)"/>
<use href="#tf" fill="#5f7d43" transform="translate(866.4 1187.4) scale(1.7)"/>
<use href="#tf" fill="#7d9652" transform="translate(929.2 1108.5) scale(1.5)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(128 1124.5) scale(1.4)"/>
<use href="#tf" fill="#5f7d43" transform="translate(485.7 1171.4) scale(1.7)"/>
<use href="#tf" fill="#7d9652" transform="translate(374 1113) scale(1.1)"/>
<use href="#tf" fill="#5f7d43" transform="translate(421.5 1155.1) scale(1.6)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(30 1150) scale(1.9)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(110 1186) scale(1.6)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(1060 1184) scale(1.8)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(1170 1140) scale(1.7)"/>
<use href="#tf" fill="#6f8c4c" transform="translate(700 1190) scale(1.5)"/>
<use href="#fl" fill="#f7f2e4" transform="translate(690.9 768.7) scale(0.7)"/>
<use href="#fl" fill="#f2d65a" transform="translate(741 1077.8) scale(1.2)"/>
<use href="#fl" fill="#f0c86a" transform="translate(313 727.2) scale(0.6)"/>
<use href="#fl" fill="#f0c86a" transform="translate(712.9 859.3) scale(0.8)"/>
<use href="#fl" fill="#f7f2e4" transform="translate(1160.2 685.5) scale(0.6)"/>
<use href="#fl" fill="#f0c86a" transform="translate(231.8 1150.1) scale(1.3)"/>
<use href="#fl" fill="#e7a0b0" transform="translate(899.1 935.4) scale(1)"/>
<use href="#fl" fill="#f0c86a" transform="translate(565.2 651.1) scale(0.5)"/>
<use href="#fl" fill="#f7f2e4" transform="translate(1168.7 689.1) scale(0.6)"/>
<use href="#fl" fill="#b99ad6" transform="translate(182 1094.5) scale(1.2)"/>
<use href="#fl" fill="#f0c86a" transform="translate(342.1 942.2) scale(1)"/>
<use href="#fl" fill="#f7f2e4" transform="translate(1027.2 1174.2) scale(1.3)"/>
<use href="#fl" fill="#f0c86a" transform="translate(678.2 805) scale(0.8)"/>
<ellipse cx="220" cy="1096" rx="150" ry="22" fill="url(#shade)" />
<polygon points="96,1040 344,1040 332,1086 108,1086" fill="url(#galv)" />
<polygon points="262,1040 344,1040 332,1086 262,1086" fill="#6f8a8c" opacity=".22"/>
<rect x="92" y="1032" width="256" height="10" fill="#d9e2de" />
<ellipse cx="220" cy="1040" rx="116" ry="9" fill="#7fb1bf" />
<ellipse cx="190" cy="1039" rx="40" ry="2.5" fill="#e9f7fb" opacity=".7"/>
<line x1="112" y1="1064" x2="328" y2="1064" stroke="#768c8d" stroke-width="1.4" opacity=".5"/>
<circle cx="120" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="153" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="186" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="219" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="252" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="285" cy="1070" r="2.5" fill="#6f8584" />
<circle cx="318" cy="1070" r="2.5" fill="#6f8584" />
<ellipse cx="1040" cy="1120" rx="110" ry="22" fill="url(#shade)" />
<ellipse cx="1040" cy="1060" rx="92" ry="62" fill="url(#tyre)" />
<ellipse cx="1040" cy="1062" rx="58" ry="37" fill="#4a4640" />
<ellipse cx="1040" cy="1060" rx="54" ry="34" fill="#6d7f4e" />
<path d="M990 1032A54 34 0 0 1 1094 1040" fill="none" stroke="#2f2c28" stroke-width="6" opacity=".45"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1114 1060) rotate(90) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1102.3 1085.4) rotate(122.7) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1070.7 1102.8) rotate(155.5) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1029.5 1106.5) rotate(188.2) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(991.5 1095.5) rotate(220.9) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(969 1073.2) rotate(253.6) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(969 1046.8) rotate(286.4) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(991.5 1024.5) rotate(319.1) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1029.5 1013.5) rotate(351.8) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1070.7 1017.2) rotate(384.5) scale(1.4)"/>
<use href="#tk" stroke="#5e5850" stroke-width="3" transform="translate(1102.3 1034.6) rotate(417.3) scale(1.4)"/>
<path d="M958 1040Q1000 1002 1060 1000" fill="none" stroke="#6d665c" stroke-width="3" opacity=".6"/>`,
  stickers: [
    { id: 'barn-door', label: 'Red barn door', finish: 'vinyl', w: 190, h: 240, svg: `<defs><linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#77736d"/><stop offset="1" stop-color="#33312d"/></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient></defs>
<rect x="4" y="4" width="182" height="232" rx="2" fill="#5b2519"/>
<rect x="12" y="12" width="27" height="216" fill="#b8493a"/>
<rect x="41" y="12" width="27" height="216" fill="#c4553f"/>
<rect x="70" y="12" width="27" height="216" fill="#ad4331"/>
<rect x="99" y="12" width="27" height="216" fill="#c15a43"/>
<rect x="128" y="12" width="27" height="216" fill="#b64a38"/>
<rect x="157" y="12" width="21" height="216" fill="#c04f3c"/>
<path d="M39 12v216M68 12v216M97 12v216M126 12v216M155 12v216" stroke="#5e2519" stroke-width="2" fill="none"/>
<path d="M41 12v216M70 12v216M99 12v216M128 12v216M157 12v216" stroke="#e7957a" stroke-width="1.2" stroke-opacity=".5" fill="none"/>
<path fill="none" stroke="#7a2a1e" stroke-opacity=".5" stroke-width="1" d="M19 28c3 22-2 44 1 70s-2 60 1 96M46 40c-3 26 2 50 0 80s1 40 0 62M74 22c2 30-3 58 0 96s2 46 0 76M101 36c3 30-2 66 1 98s-1 36 1 60M131 24c-2 34 3 62 0 100s2 34-1 66M159 44c2 28-2 56 1 84s-1 34 0 62M30 180c-3 14 2 22-1 30M86 190c3 10-1 16 1 22M117 150c-2 12 1 20-1 28M145 140c2 14-1 22 1 30"/>
<ellipse cx="33" cy="96" rx="3" ry="5" fill="#7a2a1e" fill-opacity=".45"/>
<ellipse cx="88" cy="64" rx="2.5" ry="4" fill="#7a2a1e" fill-opacity=".45"/>
<ellipse cx="140" cy="210" rx="3" ry="4.5" fill="#7a2a1e" fill-opacity=".45"/>
<ellipse cx="62" cy="206" rx="2" ry="3" fill="#7a2a1e" fill-opacity=".45"/>
<ellipse cx="60" cy="160" rx="6" ry="3.5" fill="#e08a70" fill-opacity=".3"/>
<ellipse cx="138" cy="40" rx="5" ry="3" fill="#e08a70" fill-opacity=".3"/>
<ellipse cx="112" cy="150" rx="4" ry="2.5" fill="#e08a70" fill-opacity=".3"/>
<g stroke="#4a1a12" stroke-opacity=".35" stroke-width="16" transform="translate(3 3)"><line x1="12" y1="12" x2="178" y2="228"/><line x1="178" y1="12" x2="12" y2="228"/></g>
<g stroke="#e9dcc0" stroke-width="16"><line x1="12" y1="12" x2="178" y2="228"/><line x1="178" y1="12" x2="12" y2="228"/></g>
<path d="M14 14L176 226M176 14L14 226" stroke="#4a1a12" stroke-opacity=".25" stroke-width=".8" fill="none"/>
<g fill="#5c4a3a"><circle cx="46" cy="57" r="2"/><circle cx="144" cy="57" r="2"/><circle cx="46" cy="185" r="2"/><circle cx="144" cy="185" r="2"/><circle cx="95" cy="121" r="2.2"/></g>
<g fill="#d7c7ad"><circle cx="45.4" cy="56.4" r=".7"/><circle cx="143.4" cy="56.4" r=".7"/><circle cx="45.4" cy="184.4" r=".7"/><circle cx="143.4" cy="184.4" r=".7"/></g>
<rect x="12" y="46" width="72" height="7" rx="3" fill="url(#st)"/>
<circle cx="14" cy="49.5" r="5" fill="url(#st)"/>
<rect x="12" y="186" width="72" height="7" rx="3" fill="url(#st)"/>
<circle cx="14" cy="189.5" r="5" fill="url(#st)"/>
<path d="M14 46.6H82" stroke="#cfd3d1" stroke-width="1" stroke-opacity=".6"/>
<circle cx="30" cy="49.5" r="1.4" fill="#cfd3d1"/><circle cx="60" cy="49.5" r="1.4" fill="#cfd3d1"/>
<circle cx="30" cy="189.5" r="1.4" fill="#cfd3d1"/><circle cx="60" cy="189.5" r="1.4" fill="#cfd3d1"/>
<rect x="143" y="117" width="10" height="12" rx="2" fill="url(#st)"/>
<circle cx="148" cy="122" r="5" fill="url(#st)"/>
<path d="M153 122L166 118" stroke="#34322f" stroke-width="3" stroke-linecap="round"/>
<circle cx="148" cy="122" r="1.2" fill="#8d8a84"/>
<rect x="12" y="12" width="166" height="216" fill="url(#sh)"/>` },
    { id: 'hay-bale', label: 'Hay bale', finish: 'paper', w: 240, h: 170, svg: `<defs><linearGradient id="hf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc8e"/><stop offset=".6" stop-color="#e2b75e"/><stop offset="1" stop-color="#c19246"/></linearGradient><linearGradient id="ht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeab2"/><stop offset="1" stop-color="#ebc676"/></linearGradient><linearGradient id="hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98a42"/><stop offset="1" stop-color="#8e6428"/></linearGradient></defs>
<path d="M16 58Q100 54 184 54L186 158Q100 162 18 160Z" fill="url(#hf)"/>
<path d="M16 58L52 18L226 16L186 54Z" fill="url(#ht)"/>
<path d="M186 54L226 16L226 112L186 158Z" fill="url(#hs)"/>
<path d="M24 70l22-3" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M60 96l30-2" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M104 74l26 3" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M140 100l28-3" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M30 122l34 2" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M76 140l26-2" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M122 128l30 1" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M164 84l16 2" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M170 142l12-1" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M96 112l20 1" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M44 146l24-1" stroke="#fbeab0" stroke-width="1.6" stroke-opacity=".9" fill="none"/>
<path d="M40 84l18 2" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M88 60l22-2" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M150 66l24 1" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M24 108l20-2" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M66 128l18 1" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M116 90l20-1" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M134 146l22-2" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M160 118l18 3" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M100 152l18 0" stroke="#b8843a" stroke-width="1.3" fill="none"/>
<path d="M34 96l10 1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M72 84l8-1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M144 128l10-1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M108 136l9 1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M52 110l7 1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M178 96l6 1" stroke="#9c6d2c" stroke-width="1" fill="none" stroke-opacity=".7"/>
<path d="M36 52l44-24" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M72 48l52-22" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M110 44l52-20" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M150 42l46-18" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M120 50l38-12" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M60 40l20-11" stroke="#fff3c8" stroke-width="1.3" fill="none"/>
<path d="M190 66l30-18" stroke="#c4903e" stroke-width="1.3" fill="none"/>
<path d="M194 92l28-16" stroke="#c4903e" stroke-width="1.3" fill="none"/>
<path d="M192 120l30-14" stroke="#c4903e" stroke-width="1.3" fill="none"/>
<path d="M196 138l26-12" stroke="#c4903e" stroke-width="1.3" fill="none"/>
<path d="M52 56Q56 108 50 160" stroke="#7e5a2e" stroke-width="2" stroke-opacity=".7" fill="none"/>
<path d="M104 55Q108 108 103 161" stroke="#7e5a2e" stroke-width="2" stroke-opacity=".7" fill="none"/>
<path d="M154 54Q158 108 153 160" stroke="#7e5a2e" stroke-width="2" stroke-opacity=".7" fill="none"/>
<path d="M18 88Q100 84 186 84" stroke="#8b6325" stroke-width="1.2" stroke-opacity=".35" fill="none"/>
<path d="M18 124Q100 120 186 122" stroke="#8b6325" stroke-width="1.2" stroke-opacity=".35" fill="none"/>
<path d="M186 60l10-6" stroke="#e0b35a" stroke-width="1.2" fill="none"/>
<path d="M184 150l12 4" stroke="#e0b35a" stroke-width="1.2" fill="none"/>
<path d="M16 98l-6-2" stroke="#e0b35a" stroke-width="1.2" fill="none"/>
<path d="M18 156l-8 4" stroke="#e0b35a" stroke-width="1.2" fill="none"/>
<path d="M18 160Q100 162 186 158" stroke="#7a5220" stroke-width="3" stroke-opacity=".3" fill="none"/>
<path d="M24 62l8-1" stroke="#f9ecbc" stroke-width="2.4" stroke-opacity=".5" fill="none"/>
<path d="M90 102l6 1" stroke="#f9ecbc" stroke-width="2.4" stroke-opacity=".5" fill="none"/>
<path d="M170 74l6 0" stroke="#f9ecbc" stroke-width="2.4" stroke-opacity=".5" fill="none"/>
<path d="M30 92l14-1" stroke="#c9963f" stroke-width="1" fill="none"/>
<path d="M70 110l12 1" stroke="#c9963f" stroke-width="1" fill="none"/>
<path d="M112 60l10 1" stroke="#c9963f" stroke-width="1" fill="none"/>
<path d="M142 80l12-1" stroke="#c9963f" stroke-width="1" fill="none"/>
<path d="M48 132l16 2" stroke="#f7e3a0" stroke-width="1.5" fill="none"/>
<path d="M96 128l12-2" stroke="#f7e3a0" stroke-width="1.5" fill="none"/>
<path d="M134 114l14 1" stroke="#f7e3a0" stroke-width="1.5" fill="none"/>
<path d="M160 100l8 2" stroke="#a7762f" stroke-width="1" fill="none"/>
<path d="M172 134l10-2" stroke="#a7762f" stroke-width="1" fill="none"/>
<path d="M90 42l16-6" stroke="#fff6d6" stroke-width="1.2" fill="none"/>
<path d="M130 36l20-5" stroke="#fff6d6" stroke-width="1.2" fill="none"/>` },
    { id: 'bucket', label: 'Galvanised bucket', finish: 'foil', w: 160, h: 180, svg: `<defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef4f2"/><stop offset=".35" stop-color="#c3cdcb"/><stop offset=".75" stop-color="#97a4a5"/><stop offset="1" stop-color="#6f7d7e"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfd9d7"/><stop offset="1" stop-color="#8c9a9b"/></linearGradient><radialGradient id="gi" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#7c8a8b"/><stop offset="1" stop-color="#3f4b4c"/></radialGradient></defs>
<path d="M22 52C22 2 138 2 138 52" stroke="#8f9c9d" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M24 48C26 12 134 12 136 48" stroke="#f3f8f7" stroke-width="1.3" stroke-opacity=".8" fill="none"/>
<circle cx="22" cy="52" r="4" fill="#8f9c9d"/><circle cx="138" cy="52" r="4" fill="#8f9c9d"/>
<path d="M14 52L28 162Q80 178 132 162L146 52Z" fill="url(#gb)"/>
<path d="M100 56Q118 60 146 52L132 162Q116 168 96 170Z" fill="#4a5859" fill-opacity=".18"/>
<path d="M28 162Q80 178 132 162" stroke="#5e6c6d" stroke-width="3" stroke-opacity=".6" fill="none"/>
<path d="M26 157Q80 172 134 157" stroke="#e4ecea" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M42 60L52 160" stroke="#7f8d8e" stroke-width="1.2" stroke-opacity=".35" fill="none"/>
<path d="M112 58L118 158" stroke="#5e6d6e" stroke-width="1" stroke-opacity=".3" fill="none"/>
<ellipse cx="80" cy="52" rx="66" ry="12" fill="url(#gr)"/>
<ellipse cx="80" cy="51" rx="58" ry="9" fill="url(#gi)"/>
<path d="M14 52A66 12 0 0 1 146 52" stroke="#ffffff" stroke-width="1.5" stroke-opacity=".7" fill="none"/>
<g fill="#ffffff" fill-opacity=".7"><ellipse cx="48" cy="80" rx="3" ry="1.8" transform="rotate(-20 48 80)"/><ellipse cx="98" cy="96" rx="2.5" ry="1.5"/><ellipse cx="62" cy="122" rx="3.5" ry="2"/><ellipse cx="112" cy="132" rx="2.5" ry="1.6"/><ellipse cx="40" cy="140" rx="2" ry="1.3"/><ellipse cx="84" cy="70" rx="2" ry="1.2"/><ellipse cx="120" cy="86" rx="2.5" ry="1.4"/></g>
<ellipse cx="56" cy="112" rx="8" ry="5" fill="#e9f1ef" fill-opacity=".35"/>
<path d="M82 70L88 146" stroke="#e4f7d8" stroke-width="4" stroke-opacity=".4" stroke-linecap="round" fill="none"/>
<path d="M26 96L26 150" stroke="#ffffff" stroke-width="2" stroke-opacity=".5" stroke-linecap="round" fill="none"/>
<ellipse cx="72" cy="90" rx="2.4" ry="1.4" fill="#ffffff" fill-opacity=".6"/>
<ellipse cx="104" cy="112" rx="2" ry="1.2" fill="#ffffff" fill-opacity=".6"/>
<ellipse cx="60" cy="150" rx="2.2" ry="1.3" fill="#ffffff" fill-opacity=".5"/>` },
    { id: 'boot', label: 'Wellington boot', finish: 'vinyl', w: 150, h: 220, svg: `<defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f9a4c"/><stop offset=".5" stop-color="#3d6e35"/><stop offset="1" stop-color="#22451f"/></linearGradient></defs>
<path d="M36 6L102 6L104 132C112 140 138 148 142 172C146 192 138 206 118 208L30 208C22 208 20 200 22 190L26 150C28 140 34 138 36 132Z" fill="url(#rb)"/>
<path d="M86 10L102 6L104 132C112 140 138 148 142 172C146 192 138 206 118 208L110 208C122 200 124 186 118 170C112 150 96 140 86 132Z" fill="#14301a" fill-opacity=".4"/>
<path d="M34 6L104 6L105 30L33 30Z" fill="#2e5a2b"/>
<path d="M34 6L104 6" stroke="#b7dca4" stroke-width="2" stroke-opacity=".6" fill="none"/>
<path d="M33 30L105 30" stroke="#8fc27c" stroke-width="1.5" stroke-opacity=".5" fill="none"/>
<path d="M44 36L46 128" stroke="#c4e3ad" stroke-width="5" stroke-opacity=".45" stroke-linecap="round" fill="none"/>
<path d="M112 150C128 160 134 170 136 178" stroke="#c4e3ad" stroke-width="3" stroke-opacity=".4" stroke-linecap="round" fill="none"/>
<path d="M40 62q16 4 32 0M40 84q18 5 34 0M40 104q18 5 34-1M70 130q12 6 20 2" stroke="#2c5329" stroke-width="1.6" stroke-opacity=".5" fill="none"/>
<path d="M26 150C30 170 26 186 22 190" stroke="#2c5329" stroke-width="1.2" stroke-opacity=".5" fill="none"/>
<g fill="#7fb06a" fill-opacity=".35"><ellipse cx="60" cy="66" rx="2" ry="1"/><ellipse cx="80" cy="50" rx="2" ry="1"/><ellipse cx="56" cy="94" rx="2" ry="1"/><ellipse cx="88" cy="108" rx="2" ry="1"/><ellipse cx="60" cy="116" rx="2" ry="1"/><ellipse cx="96" cy="84" rx="2" ry="1"/></g>
<path d="M22 192L28 208L118 206C134 204 144 196 142 180L130 188C126 194 120 196 110 196L30 194Z" fill="#1d1d1a"/>
<path d="M30 200L118 198" stroke="#5a5a52" stroke-width="1" stroke-opacity=".6" fill="none"/>
<path d="M30 150C44 146 56 150 66 146M96 118q6 4 12 0M54 176q10 4 20 0" stroke="#2c5329" stroke-width="1.2" stroke-opacity=".45" fill="none"/>
<path d="M104 150C112 156 118 160 124 160" stroke="#2c5329" stroke-width="1" stroke-opacity=".4" fill="none"/>
<circle cx="92" cy="28" r="1.6" fill="#8fc27c" fill-opacity=".5"/>
<circle cx="46" cy="16" r="1.2" fill="#8fc27c" fill-opacity=".5"/>
<circle cx="70" cy="22" r="1.1" fill="#8fc27c" fill-opacity=".5"/>
<path d="M36 26h66" stroke="#8fc27c" stroke-width=".8" stroke-opacity=".5" stroke-dasharray="3 3" fill="none"/>
<path d="M40 199v4M52 199v4M64 199v4M76 199v4M88 199v4M100 198v4" stroke="#4a4a42" stroke-width="1.5" fill="none"/>` },
    { id: 'tractor-wheel', label: 'Tractor wheel', finish: 'vinyl', w: 200, h: 200, svg: `<defs><linearGradient id="tyre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55504a"/><stop offset="1" stop-color="#2e2a26"/></linearGradient><radialGradient id="rim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#7fae5a"/><stop offset=".6" stop-color="#4a7b3a"/><stop offset="1" stop-color="#2a4a24"/></radialGradient><linearGradient id="hub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2e5df"/><stop offset="1" stop-color="#7d827c"/></linearGradient></defs>
<g transform="translate(100 100)">
<circle r="96" fill="url(#tyre)"/>
<circle r="80" fill="none" stroke="#3b3733" stroke-width="4"/>
<path d="M-88 0A88 88 0 0 1 0 -88" stroke="#8a8378" stroke-width="3" stroke-opacity=".6" fill="none" stroke-linecap="round"/>
<g fill="#26231f"><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(0)"/><rect x="-7.7" y="-98" width="15.5" height="21" rx="3" transform="rotate(24)"/><rect x="-9" y="-98" width="18" height="21" rx="3" transform="rotate(45)"/><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(69)"/><rect x="-7.7" y="-98" width="15.5" height="21" rx="3" transform="rotate(90)"/><rect x="-9" y="-98" width="18" height="21" rx="3" transform="rotate(114)"/><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(135)"/><rect x="-7.7" y="-98" width="15.5" height="21" rx="3" transform="rotate(159)"/><rect x="-9" y="-98" width="18" height="21" rx="3" transform="rotate(180)"/><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(204)"/><rect x="-7.7" y="-98" width="15.5" height="21" rx="3" transform="rotate(225)"/><rect x="-9" y="-98" width="18" height="21" rx="3" transform="rotate(249)"/><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(270)"/><rect x="-7.7" y="-98" width="15.5" height="21" rx="3" transform="rotate(294)"/><rect x="-9" y="-98" width="18" height="21" rx="3" transform="rotate(315)"/><rect x="-6.5" y="-98" width="13" height="21" rx="3" transform="rotate(339)"/></g>
<circle r="60" fill="url(#rim)"/>
<circle r="60" fill="none" stroke="#24401f" stroke-width="2"/>
<g fill="#1f2e18"><path d="M30.4 -9.9L49.5 -16.1A52 52 0 0 1 49.5 16.1L30.4 9.9A32 32 0 0 0 30.4 -9.9Z"/><path d="M18.8 25.9L30.6 42.1A52 52 0 0 1 0 52L0 32A32 32 0 0 0 18.8 25.9Z"/><path d="M-18.8 25.9L-30.6 42.1A52 52 0 0 1 -49.5 16.1L-30.4 9.9A32 32 0 0 0 -18.8 25.9Z"/><path d="M-30.4 -9.9L-49.5 -16.1A52 52 0 0 1 -30.6 -42.1L-18.8 -25.9A32 32 0 0 0 -30.4 -9.9Z"/><path d="M0 -32L0 -52A52 52 0 0 1 30.6 -42.1L18.8 -25.9A32 32 0 0 0 0 -32Z"/></g>
<circle r="26" fill="url(#hub)"/>
<circle r="8" fill="#5d625c"/>
<path d="M-47 -17.1A50 50 0 0 1 -17.1 -47" stroke="#d8e8c8" stroke-width="2" stroke-opacity=".35" fill="none" stroke-linecap="round"/>
<circle cx="17" cy="0" r="2.8" fill="#3d423d"/><circle cx="16.2" cy="-0.8" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="12" cy="12" r="2.8" fill="#3d423d"/><circle cx="11.2" cy="11.2" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="0" cy="17" r="2.8" fill="#3d423d"/><circle cx="-0.8" cy="16.2" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="-12" cy="12" r="2.8" fill="#3d423d"/><circle cx="-12.8" cy="11.2" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="-17" cy="0" r="2.8" fill="#3d423d"/><circle cx="-17.8" cy="-0.8" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="-12" cy="-12" r="2.8" fill="#3d423d"/><circle cx="-12.8" cy="-12.8" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="0" cy="-17" r="2.8" fill="#3d423d"/><circle cx="-0.8" cy="-17.8" r=".9" fill="#fff" fill-opacity=".6"/><circle cx="12" cy="-12" r="2.8" fill="#3d423d"/><circle cx="11.2" cy="-12.8" r=".9" fill="#fff" fill-opacity=".6"/>
</g>` },
    { id: 'sunflower', label: 'Sunflower', finish: 'vinyl', w: 190, h: 240, svg: `<defs><g id="pt"><path d="M0-26C11-36 14-58 0-68C-14-58-11-36 0-26Z"/><path d="M0-30L0-56" stroke="#b97a10" stroke-width=".8" stroke-opacity=".4" fill="none"/></g>
<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fae55"/><stop offset="1" stop-color="#3f6b2a"/></linearGradient>
<linearGradient id="leaf2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cbc62"/><stop offset="1" stop-color="#4d7a33"/></linearGradient>
<radialGradient id="disc" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6a4420"/><stop offset="1" stop-color="#2c1a0b"/></radialGradient></defs>
<path d="M98 206C72 180 42 178 18 168C36 204 66 222 98 206Z" fill="url(#leaf)"/>
<path d="M100 226C120 212 148 208 170 214C152 232 124 238 100 226Z" fill="url(#leaf2)"/>
<path d="M98 206Q64 190 22 170M102 226Q132 220 168 214" stroke="#c9e3a0" stroke-width="1.2" stroke-opacity=".6" fill="none"/>
<path d="M80 196l-8-12M66 190l-10-4M56 182l-6-10M74 196l-6 10M60 192l-2 12" stroke="#3f6b2a" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M96 160C94 186 100 206 98 232" stroke="#5f8a3a" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M94 162C92 186 97 206 96 230" stroke="#9cc57a" stroke-width="2.5" stroke-opacity=".6" stroke-linecap="round" fill="none"/>
<use href="#pt" transform="translate(95 92) rotate(0) scale(0.92)" fill="#f5c22e"/><use href="#pt" transform="translate(95 92) rotate(22) scale(0.95)" fill="#f0b020"/><use href="#pt" transform="translate(95 92) rotate(44) scale(0.98)" fill="#f8d24e"/><use href="#pt" transform="translate(95 92) rotate(61) scale(1.01)" fill="#e8a418"/><use href="#pt" transform="translate(95 92) rotate(83) scale(1.04)" fill="#f5c22e"/><use href="#pt" transform="translate(95 92) rotate(100) scale(1.07)" fill="#f0b020"/><use href="#pt" transform="translate(95 92) rotate(122) scale(0.93)" fill="#f8d24e"/><use href="#pt" transform="translate(95 92) rotate(144) scale(0.96)" fill="#e8a418"/><use href="#pt" transform="translate(95 92) rotate(161) scale(0.99)" fill="#f5c22e"/><use href="#pt" transform="translate(95 92) rotate(183) scale(1.02)" fill="#f0b020"/><use href="#pt" transform="translate(95 92) rotate(200) scale(1.05)" fill="#f8d24e"/><use href="#pt" transform="translate(95 92) rotate(222) scale(1.08)" fill="#e8a418"/><use href="#pt" transform="translate(95 92) rotate(244) scale(0.94)" fill="#f5c22e"/><use href="#pt" transform="translate(95 92) rotate(261) scale(0.97)" fill="#f0b020"/><use href="#pt" transform="translate(95 92) rotate(283) scale(1.00)" fill="#f8d24e"/><use href="#pt" transform="translate(95 92) rotate(300) scale(1.03)" fill="#e8a418"/><use href="#pt" transform="translate(95 92) rotate(322) scale(1.06)" fill="#f5c22e"/><use href="#pt" transform="translate(95 92) rotate(344) scale(0.92)" fill="#f0b020"/>
<circle cx="95" cy="92" r="32" fill="url(#disc)"/>
<path d="M91.1 94.1a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M93.8 87.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M96.7 96.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M87.3 90.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M99.2 88.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M91.4 99.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M89.6 84.7a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M101.6 95a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M84.8 95.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M97.5 83.1a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M96.5 101.8a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M84.1 86.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M104.3 89.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M86.7 101.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M91.8 80.1a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M102.9 100a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M80.6 92.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M102.7 82.7a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M92.8 105.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M84.5 81.4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M107.5 93.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M81.5 100.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M96.6 77.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M101 105.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M78.6 87.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M107.7 85.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M87.2 106.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M87.8 76.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M108.2 99.7a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M77 96.4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M102.7 77.4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M96.4 109.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M79.3 81.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M111.4 90.4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M81 105.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M93.4 73.4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M106.1 105.9a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M74.4 90.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M108.8 80.2a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M90 111.3a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0" fill="#8f6b34"/>
<path d="M91.6 93.5a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M94.3 87a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M97.2 95.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M87.8 90.3a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M99.7 87.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M91.9 98.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M90.1 84.1a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M102.1 94.4a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M85.3 95a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M98 82.5a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M97 101.2a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M84.6 86a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M104.8 89a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M87.2 100.9a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M92.3 79.5a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M103.4 99.4a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M81.1 92a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M103.2 82.1a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M93.3 104.9a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M85 80.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M108 93.3a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M82 99.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M97.1 76.9a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M101.5 104.6a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M79.1 86.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M108.2 84.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M87.7 106.3a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M88.3 76a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M108.7 99.1a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M77.5 95.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M103.2 76.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M96.9 108.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M79.8 80.6a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M111.9 89.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M81.5 104.9a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M93.9 72.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M106.6 105.3a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M74.9 89.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M109.3 79.6a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0M90.5 110.7a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0" fill="#c79a58"/>` },
    { id: 'hen', label: 'Brown hen', finish: 'puffy', w: 230, h: 200, svg: `<defs><radialGradient id="hb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d88a55"/><stop offset=".6" stop-color="#a4502c"/><stop offset="1" stop-color="#6e3119"/></radialGradient><radialGradient id="hh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d9784a"/><stop offset="1" stop-color="#8f3f1d"/></radialGradient><linearGradient id="hw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a4d24"/><stop offset="1" stop-color="#5e2a14"/></linearGradient></defs>
<g fill="#3f2a1d"><ellipse cx="0" cy="-34" rx="9" ry="30" transform="translate(164 112) rotate(10)"/></g>
<ellipse cx="0" cy="-34" rx="9" ry="30" transform="translate(164 112) rotate(24)" fill="#55382a"/>
<ellipse cx="0" cy="-34" rx="9" ry="30" transform="translate(164 112) rotate(38)" fill="#2f2017"/>
<ellipse cx="0" cy="-34" rx="9" ry="30" transform="translate(164 112) rotate(52)" fill="#4a3024"/>
<path d="M164 112L170 74M164 112L190 84M164 112L200 100" stroke="#7a5238" stroke-width="1" stroke-opacity=".5" fill="none"/>
<ellipse cx="106" cy="118" rx="64" ry="42" fill="url(#hb)"/>
<path d="M42 82C36 96 42 108 58 114L88 106C86 94 82 82 74 72Z" fill="#b4592e"/><path d="M46 92C52 102 62 106 74 104C64 98 58 92 56 84Z" fill="#8f3f1d" fill-opacity=".6"/><path d="M44 98l-7 3M50 106l-7 4M58 112l-5 4M66 112l-3 5M76 80l-6 -2M80 90l-7 0" stroke="#8f3f1d" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M50 80C56 74 66 74 74 78" stroke="#e7986a" stroke-width="2" stroke-opacity=".5" stroke-linecap="round" fill="none"/>
<circle cx="62" cy="62" r="18" fill="url(#hh)"/>
<path d="M52 50C50 40 54 36 58 42C60 34 68 34 68 42C72 36 78 40 76 50Z" fill="#d42e22"/>
<path d="M44 70C40 76 42 86 48 86C52 84 52 74 48 70Z" fill="#c9281e"/>
<path d="M45 56L30 60L45 66Z" fill="#e8a33b"/>
<circle cx="56" cy="58" r="4.2" fill="#d8862c"/>
<circle cx="56" cy="58" r="4.2" fill="none" stroke="#5a2a10" stroke-width=".8"/>
<circle cx="56.5" cy="58.5" r="2.2" fill="#1b1410"/>
<circle cx="55" cy="56.6" r=".9" fill="#ffffff"/>
<ellipse cx="66" cy="66" rx="6" ry="3.5" fill="#e8a06a" fill-opacity=".35"/>
<path d="M86 102C112 80 150 86 162 116C152 140 118 146 92 130C86 122 84 110 86 102Z" fill="url(#hw)"/>
<path d="M104 110q8-4 14 6M116 96q6-2 12 8M124 124q6-2 12-4M96 126q8-2 12 4M142 102q6 2 8 10" stroke="#4a2010" stroke-width="1.4" stroke-opacity=".7" fill="none"/>
<path d="M92 130q6-2 12 6q8-6 14 2q8-4 12 2q8-2 10-6" stroke="#4a2010" stroke-width="1.2" stroke-opacity=".6" fill="none"/>
<ellipse cx="76" cy="112" rx="18" ry="22" fill="#f0a165" fill-opacity=".35"/>
<path d="M70 150C100 166 150 160 166 140C150 156 110 162 70 150Z" fill="#4a1d0c" fill-opacity=".35"/>
<path d="M70 88C90 74 120 72 136 82" stroke="#f2b080" stroke-width="3" stroke-opacity=".35" stroke-linecap="round" fill="none"/>
<path d="M64 124q6-4 10 2M58 136q6-4 10 2M78 140q6-4 10 2M100 144q6-4 10 2" stroke="#6e3119" stroke-width="1.2" stroke-opacity=".5" fill="none"/>
<path d="M98 156L96 186M124 152L128 186" stroke="#e0ae3a" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M96 186L86 190M96 186L104 190M96 186L96 191M128 186L118 190M128 186L138 190M128 186L128 191" stroke="#d69c2c" stroke-width="2.4" stroke-linecap="round" fill="none"/>` },
    { id: 'watering-can', label: 'Watering can', finish: 'glitter', w: 200, h: 180, svg: `<defs><linearGradient id="wc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fbf6a"/><stop offset=".5" stop-color="#3b8a46"/><stop offset="1" stop-color="#1f5a2c"/></linearGradient></defs>
<path d="M126 64C124 14 170 6 172 60C172 80 160 96 140 104" stroke="#2a6434" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M124 62C122 16 166 10 168 58" stroke="#a6dc98" stroke-width="2" stroke-opacity=".6" fill="none" stroke-linecap="round"/>
<path d="M74 134L26 42" stroke="#2f6e3a" stroke-width="2" fill="none"/>
<polygon points="82.8,121.7 26.2,37.3 17.8,42.7 69.2,130.3" fill="#3b8a46"/>
<path d="M72 62L140 62L146 150Q106 160 66 150Z" fill="url(#wc)"/>
<path d="M82 70L88 146" stroke="#e4f7d8" stroke-width="4" stroke-opacity=".4" stroke-linecap="round" fill="none"/>
<path d="M78 76L84 150" stroke="#1f5a2c" stroke-opacity=".25" stroke-width="1.5" fill="none"/>
<path d="M104 70L105 156" stroke="#9fd892" stroke-width="1.5" stroke-opacity=".3" fill="none"/>
<ellipse cx="106" cy="62" rx="34" ry="7" fill="#2f6e3a"/>
<ellipse cx="106" cy="61" rx="28" ry="4.5" fill="#183b20"/>
<ellipse cx="106" cy="150" rx="40" ry="8" fill="#2b6835"/>
<path d="M66 150Q106 164 146 150" stroke="#1f4f27" stroke-width="2" fill="none"/>
<ellipse cx="18" cy="36" rx="12" ry="9" transform="rotate(-40 18 36)" fill="#2f6e3a"/>
<g fill="#16361c"><circle cx="12" cy="32" r="1.2"/><circle cx="18" cy="30" r="1.2"/><circle cx="24" cy="34" r="1.2"/><circle cx="14" cy="40" r="1.2"/></g>
<g fill="#dff4ff"><circle cx="12" cy="56" r="2.2"/><circle cx="5" cy="72" r="1.8"/><circle cx="22" cy="62" r="1.6"/><circle cx="34" cy="58" r="1.4"/></g>
<g fill="#ffffff"><circle cx="11.4" cy="55.4" r=".8"/><circle cx="4.5" cy="71.4" r=".6"/><circle cx="21.5" cy="61.6" r=".5"/></g>
<g fill="#fffbe0"><path d="M92 93l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M128 82l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M116 124l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M60 110l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/></g>` },
    { id: 'milk-churn', label: 'Milk churn', finish: 'foil', w: 130, h: 200, svg: `<defs><linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f8f7"/><stop offset=".3" stop-color="#c7d1d0"/><stop offset=".7" stop-color="#8e9c9d"/><stop offset="1" stop-color="#5f6d6e"/></linearGradient></defs>
<path d="M40 26C40 4 90 4 90 26" stroke="#7f8c8d" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M42 24C43 8 88 8 88 24" stroke="#f5faf9" stroke-width="1.2" stroke-opacity=".8" fill="none"/>
<path d="M42 46C24 56 14 66 14 82L14 176Q14 190 28 190L102 190Q116 190 116 176L116 82C116 66 106 56 88 46Z" fill="url(#ch)"/>
<path d="M92 60C106 68 116 76 116 90L116 178Q116 190 104 190L96 190Q104 180 104 170L104 80Z" fill="#3d4a4b" fill-opacity=".25"/>
<rect x="42" y="28" width="46" height="18" fill="url(#ch)"/>
<ellipse cx="65" cy="28" rx="32" ry="7" fill="#dfe7e6"/>
<ellipse cx="65" cy="28" rx="32" ry="7" fill="none" stroke="#eef4f2" stroke-width="2"/>
<circle cx="65" cy="27" r="2" fill="#7f8d8e"/>
<rect x="14" y="84" width="102" height="6" fill="#7e8d8e"/>
<path d="M14 84H116" stroke="#e8f1ef" stroke-width="1" stroke-opacity=".7" fill="none"/>
<rect x="14" y="160" width="102" height="7" fill="#6f7e7f"/>
<path d="M14 160H116" stroke="#e8f1ef" stroke-width="1" stroke-opacity=".7" fill="none"/>
<g fill="#e4ecea"><circle cx="30" cy="163.5" r="1.4"/><circle cx="50" cy="163.5" r="1.4"/><circle cx="70" cy="163.5" r="1.4"/><circle cx="90" cy="163.5" r="1.4"/><circle cx="106" cy="163.5" r="1.4"/></g>
<path d="M28 190L102 190L104 196L26 196Z" fill="#4f5c5d"/>
<path d="M26 96L26 150" stroke="#ffffff" stroke-width="5" stroke-opacity=".55" stroke-linecap="round" fill="none"/>
<path d="M30 64C24 70 22 76 22 84" stroke="#ffffff" stroke-width="2" stroke-opacity=".7" fill="none"/>
<ellipse cx="74" cy="122" rx="6" ry="3" fill="#ffffff" fill-opacity=".25"/>
<ellipse cx="90" cy="146" rx="4" ry="2" fill="#3d4a4b" fill-opacity=".2"/>
<path d="M98 58L100 186" stroke="#4b5859" stroke-width=".8" stroke-opacity=".3" fill="none"/>
<path d="M22 70L24 76M104 110L104 118" stroke="#ffffff" stroke-width="1" stroke-opacity=".5" fill="none"/>` },
    { id: 'gate', label: 'Fence post and gate', finish: 'vinyl', w: 230, h: 196, svg: `<defs><linearGradient id="pst" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9875d"/><stop offset="1" stop-color="#6b4f33"/></linearGradient><linearGradient id="iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b8285"/><stop offset="1" stop-color="#383d3f"/></linearGradient></defs>
<rect x="8" y="8" width="28" height="180" rx="2" fill="url(#pst)"/>
<rect x="194" y="8" width="28" height="180" rx="2" fill="url(#pst)"/>
<rect x="6" y="6" width="32" height="10" rx="2" fill="#b89468"/>
<rect x="192" y="6" width="32" height="10" rx="2" fill="#b89468"/>
<path d="M14 30V180M24 40V176M30 28V170M204 30V180M214 40V176M200 28V170" stroke="#5a3d24" stroke-width=".8" stroke-opacity=".4" fill="none"/>
<path d="M16 18V178" stroke="#e9d3ae" stroke-width="2.5" stroke-opacity=".35" stroke-linecap="round" fill="none"/>
<rect x="8" y="180" width="28" height="8" fill="#3e2a1a" fill-opacity=".4"/>
<rect x="36" y="40" width="25" height="128" fill="#9f7d56"/>
<rect x="62" y="40" width="25" height="128" fill="#a98760"/>
<rect x="88" y="40" width="25" height="128" fill="#94724e"/>
<rect x="114" y="40" width="25" height="128" fill="#a48160"/>
<rect x="140" y="40" width="25" height="128" fill="#9a7753"/>
<rect x="166" y="40" width="28" height="128" fill="#ab8a64"/>
<path d="M61 40V168M87 40V168M113 40V168M139 40V168M165 40V168" stroke="#3f2b1a" stroke-width="1.5" fill="none"/>
<path d="M44 60l4 30M68 80q4 30 0 60M96 50l3 36M120 100q3 20 0 40M146 56l2 40M172 110q2 20 0 40" stroke="#5b4026" stroke-width=".8" stroke-opacity=".35" fill="none"/>
<ellipse cx="74" cy="96" rx="2.5" ry="4" fill="#5b4026" fill-opacity=".5"/>
<ellipse cx="126" cy="62" rx="2" ry="3" fill="#5b4026" fill-opacity=".5"/>
<ellipse cx="152" cy="132" rx="2.5" ry="3.5" fill="#5b4026" fill-opacity=".5"/>
<rect x="36" y="40" width="158" height="12" fill="#b0885f"/>
<path d="M36 40.5H194" stroke="#d8b68a" stroke-width="1.2" fill="none"/>
<rect x="36" y="150" width="158" height="12" fill="#a07a52"/>
<path d="M36 162.5H194" stroke="#4a3320" stroke-width="1" fill="none"/>
<path d="M42 160L190 50" stroke="#4a2e18" stroke-opacity=".35" stroke-width="10" transform="translate(2 3)"/>
<path d="M40 158L190 50" stroke="#8a6642" stroke-width="9"/>
<path d="M44 154L188 52" stroke="#b28c5f" stroke-width="1.2" stroke-opacity=".6"/>
<g fill="#2e3335"><circle cx="46" cy="46" r="1.1"/><circle cx="90" cy="46" r="1.1"/><circle cx="134" cy="46" r="1.1"/><circle cx="178" cy="46" r="1.1"/><circle cx="46" cy="156" r="1.1"/><circle cx="90" cy="156" r="1.1"/><circle cx="134" cy="156" r="1.1"/><circle cx="178" cy="156" r="1.1"/></g>
<rect x="30" y="60" width="40" height="5" rx="2" fill="url(#iron)"/>
<rect x="30" y="138" width="40" height="5" rx="2" fill="url(#iron)"/>
<circle cx="30" cy="62.5" r="4" fill="#3d4345"/>
<circle cx="30" cy="140.5" r="4" fill="#3d4345"/>
<rect x="180" y="94" width="20" height="6" rx="2" fill="url(#iron)"/>
<circle cx="194" cy="97" r="3.5" fill="none" stroke="#4f5557" stroke-width="2"/>` },
    { id: 'scarecrow-hat', label: 'Straw hat', finish: 'paper', w: 190, h: 130, svg: `<defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eedb9f"/><stop offset="1" stop-color="#b99552"/></linearGradient><linearGradient id="sc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3e0a4"/><stop offset=".6" stop-color="#dcbc74"/><stop offset="1" stop-color="#b8924e"/></linearGradient></defs>
<ellipse cx="95" cy="90" rx="88" ry="22" fill="#9c7a3e" fill-opacity=".35"/>
<ellipse cx="95" cy="86" rx="90" ry="23" fill="url(#sb)"/>
<ellipse cx="95" cy="86" rx="89" ry="23" fill="none" stroke="#a98240" stroke-width="1.2" stroke-opacity=".8"/>
<path d="M135.5 86L182.3 86" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M134.1 88.8L179.3 92" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M130.1 91.4L170.6 97.6" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M123.6 93.6L156.7 102.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M115.3 95.4L138.7 106.2" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M105.5 96.4L117.6 108.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M95 96.8L95 109.3" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M84.5 96.4L72.4 108.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M74.8 95.4L51.4 106.2" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M66.4 93.6L33.3 102.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M59.9 91.4L19.4 97.6" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M55.9 88.8L10.7 92" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M54.5 86L7.7 86" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M55.9 83.2L10.7 80" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M59.9 80.6L19.4 74.4" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M66.4 78.4L33.3 69.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M74.7 76.6L51.3 65.8" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M84.5 75.6L72.4 63.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M95 75.2L95 62.7" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M105.5 75.6L117.6 63.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M115.3 76.6L138.7 65.8" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M123.6 78.4L156.7 69.5" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M130.1 80.6L170.6 74.4" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M134.1 83.2L179.3 80" stroke="#b8914f" stroke-width="1" stroke-opacity=".5" fill="none"/>
<path d="M6 84Q95 56 184 84" stroke="#fff3cf" stroke-width="1.6" stroke-opacity=".7" fill="none"/>
<path d="M50 80L54 22C72 30 118 30 136 22L140 80C120 90 70 90 50 80Z" fill="url(#sc)"/>
<ellipse cx="95" cy="21" rx="43" ry="11" fill="#d8b66e"/>
<path d="M54 22C72 30 118 30 136 22L134 34C116 40 74 40 56 34Z" fill="#e9d193" fill-opacity=".6"/>
<path d="M50 60C70 67 120 67 140 60L141 74C120 81 70 81 49 74Z" fill="#8c2f2a"/>
<path d="M52 62C72 68 118 68 138 62" stroke="#c85a4d" stroke-width="1.2" stroke-opacity=".8" fill="none"/>
<path d="M49 74C70 81 120 81 141 74" stroke="#4e1814" stroke-width=".9" fill="none"/>
<path d="M52 44C72 50 118 50 138 44" stroke="#b08a4a" stroke-width="1" stroke-opacity=".45" fill="none"/>
<path d="M51 56C71 62 119 62 139 56" stroke="#b08a4a" stroke-width="1" stroke-opacity=".45" fill="none"/>
<path d="M55 36C74 42 116 42 135 36" stroke="#b08a4a" stroke-width="1" stroke-opacity=".45" fill="none"/>
<path d="M60 74l4-22" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<path d="M80 70l2-18" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<path d="M110 74l-3-20" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<path d="M128 76l2-24" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<path d="M96 80l1-22" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<path d="M142 66l1-14" stroke="#b08a4a" stroke-width=".9" stroke-opacity=".5" fill="none"/>
<g fill="#b08a4a" fill-opacity=".5"><ellipse cx="66" cy="38" rx="2" ry=".8"/><ellipse cx="120" cy="34" rx="2" ry=".8"/><ellipse cx="90" cy="28" rx="1.6" ry=".7"/></g>
<path d="M4 88l-4 3" stroke="#c9a35c" stroke-width="1.2" fill="none"/>
<path d="M186 86l5 3" stroke="#c9a35c" stroke-width="1.2" fill="none"/>
<path d="M182 96l5 1" stroke="#c9a35c" stroke-width="1.2" fill="none"/>
<path d="M8 98l-4 1" stroke="#c9a35c" stroke-width="1.2" fill="none"/>` },
    { id: 'pumpkin', label: 'Pumpkin', finish: 'puffy', w: 200, h: 170, svg: `<defs><radialGradient id="pk" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#ffc06a"/><stop offset=".55" stop-color="#f08a24"/><stop offset="1" stop-color="#b9520f"/></radialGradient><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7aa84a"/><stop offset="1" stop-color="#3e6e2a"/></linearGradient></defs>
<ellipse cx="46" cy="100" rx="36" ry="56" fill="url(#pk)"/><ellipse cx="73" cy="100" rx="36" ry="56" fill="url(#pk)"/><ellipse cx="100" cy="100" rx="36" ry="56" fill="url(#pk)"/><ellipse cx="127" cy="100" rx="36" ry="56" fill="url(#pk)"/><ellipse cx="154" cy="100" rx="36" ry="56" fill="url(#pk)"/>
<path d="M46 44A36 56 0 0 0 46 156" stroke="#a4420c" stroke-width="2.2" stroke-opacity=".5" fill="none"/><path d="M73 44A36 56 0 0 0 73 156" stroke="#a4420c" stroke-width="2.2" stroke-opacity=".5" fill="none"/><path d="M100 44A36 56 0 0 0 100 156" stroke="#a4420c" stroke-width="2.2" stroke-opacity=".5" fill="none"/><path d="M127 44A36 56 0 0 0 127 156" stroke="#a4420c" stroke-width="2.2" stroke-opacity=".5" fill="none"/><path d="M154 44A36 56 0 0 0 154 156" stroke="#a4420c" stroke-width="2.2" stroke-opacity=".5" fill="none"/>
<ellipse cx="70" cy="76" rx="9" ry="18" transform="rotate(-8 70 76)" fill="#fff" fill-opacity=".22"/>
<path d="M73 100q-2 10 0 20M99 92q-2 10 0 20M126 100q-2 10 0 20M46 104q-2 8 0 16M154 104q-2 8 0 16M180 96" stroke="#b9520f" stroke-width="1" stroke-opacity=".35" fill="none"/>
<ellipse cx="60" cy="140" rx="4" ry="2" fill="#c25a12" fill-opacity=".35"/>
<ellipse cx="116" cy="150" rx="3" ry="1.5" fill="#c25a12" fill-opacity=".35"/>
<ellipse cx="150" cy="126" rx="3" ry="2" fill="#c25a12" fill-opacity=".35"/>
<path d="M100 46C98 34 102 26 110 18" stroke="#6a4a22" stroke-width="10" stroke-linecap="round" fill="none"/>
<path d="M97 44C95 34 99 26 107 16" stroke="#b08a52" stroke-width="2.5" stroke-opacity=".5" stroke-linecap="round" fill="none"/>
<ellipse cx="110" cy="18" rx="5" ry="3" fill="#8a6a3a"/>
<path d="M108 30C118 20 130 22 128 32C126 40 116 38 120 30" stroke="#5f7a2a" stroke-width="2.2" stroke-linecap="round" fill="none"/>
<path d="M118 34C134 14 158 14 170 24C160 42 138 46 118 34Z" fill="url(#lf)"/>
<path d="M120 36Q144 28 168 24" stroke="#c9e3a0" stroke-width="1" stroke-opacity=".6" fill="none"/>
<path d="M122 30q6 6 12 4M138 28q4 6 10 6" stroke="#3e6e2a" stroke-width="1" stroke-opacity=".5" fill="none"/>
<ellipse cx="46" cy="132" rx="3" ry="2" fill="#c25a12" fill-opacity=".3"/>
<ellipse cx="178" cy="110" rx="3" ry="2" fill="#c25a12" fill-opacity=".3"/>
<path d="M55 60q6-6 14-4" stroke="#ffe2a0" stroke-width="2" stroke-opacity=".5" stroke-linecap="round" fill="none"/>` }
  ]
});
