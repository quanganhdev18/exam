<template>
  <div class="village" aria-hidden="true">
    <svg class="landscape" width="100%" height="140">
      <defs>
        <g id="pine">
          <path fill="#60372e" d="M-4 74h8v22h-8z"/>
          <path fill="#08483e" d="M0 0 -17 34h7l-15 25h10l-18 25Q0 96 33 84L15 59h10L10 34h7Z"/>
          <path fill="#16715c" d="M0 2v86l-27-6 17-25h-10l15-25h-8Z"/>
          <path fill="#f3fcff" d="M0 0 -17 34l10-4 6 3 7-6 11 7ZM-10 34l-15 25 11-5 7 3 8-6 9 5 6-3 9 6-15-25 6 13Q0 39-16 48ZM-15 59l-18 25 15-5 6 4 9-8 12 6 5-5 19 8-18-25 6 11Q0 61-21 71Z"/>
        </g>
        <g id="window">
          <rect width="14" height="17" fill="#ffda76" stroke="#fff4ce" stroke-width="2"/>
          <path stroke="#a24a2d" d="M7 0v17M0 8h14"/>
        </g>
        <g id="cottage">
          <path fill="#752634" d="M7 39h101v44H7zM76 11h11v27H76z"/>
          <path fill="#c23a3d" d="M7 39 36 7l30 32v44H7z"/>
          <path fill="#482637" d="M36 7h47l33 36H67Z"/>
          <path fill="#c4e4f1" d="M36 7h47l29 30H62Z"/>
          <path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="8" d="M2 42 36 6l32 36h45M36 6h48l29 34M74 10h15"/>
          <use href="#window" x="16" y="50"/><use href="#window" x="80" y="52"/>
          <path fill="#174239" d="M39 83V54a9 9 0 0 1 18 0v29Z"/>
          <circle cx="36" cy="31" r="6" fill="#ffda76" stroke="#fff3cf" stroke-width="2"/>
          <circle cx="48" cy="59" r="5" fill="none" stroke="#daa24a" stroke-width="3"/>
          <path stroke="#fff2a9" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8" d="M70 47h42"/>
        </g>
        <g id="tree">
          <use href="#pine"/>
          <path fill="none" stroke="#ffe391" stroke-width="2" d="M-12 24Q2 32 13 24M-20 51Q0 63 21 51M-26 74Q0 86 26 74"/>
          <path fill="#ffd35e" d="M0-11 3-4 11-4 5 1 7 9 0 5-7 9-5 1-11-4-3-4Z"/>
          <g fill="#fa3943" stroke="#ffdf93">
            <circle cx="-5" cy="27" r="3.5"/><circle cx="9" cy="44" r="4"/>
            <circle cx="-13" cy="54" r="4"/><circle cx="-3" cy="68" r="4"/><circle cx="18" cy="78" r="4"/>
          </g>
        </g>
        <pattern id="forest" width="155" height="74" patternUnits="userSpaceOnUse" y="66">
          <path fill="#316378" d="M0 74V50l14-27 13 24L47 5l22 48 12-27 9 18 15-31 20 42 13-25 17 20v24Z"/>
          <path fill="#153f50" d="M0 74V60l10-18 13 17 14-24 14 21 17-36 17 38 12-18 15 22 19-39 24 37v14Z"/>
        </pattern>
      </defs>
      <rect y="66" width="100%" height="74" fill="url(#forest)"/>
      <svg width="100%" height="140" viewBox="0 0 400 140" preserveAspectRatio="xMinYMax meet">
        <use href="#pine" transform="translate(8 12) scale(1.3)"/>
        <use href="#pine" transform="translate(64 53) scale(.92)"/>
        <use href="#cottage" transform="translate(85 58) scale(.88)"/>
        <use href="#tree" transform="translate(198 21) scale(1.18)"/>
        <use href="#pine" transform="translate(255 72) scale(.68)"/>
      </svg>
      <svg width="100%" height="140" viewBox="0 0 400 140" preserveAspectRatio="xMaxYMax meet">
        <use href="#pine" transform="translate(84 74) scale(.65)"/>
        <use href="#cottage" transform="translate(103 74) scale(.7)"/>
        <use href="#pine" transform="translate(186 39) scale(1.05)"/>
        <use href="#cottage" transform="translate(203 42) scale(1.12)"/>
        <use href="#tree" transform="translate(337 23) scale(1.18)"/>
        <use href="#pine" transform="translate(390 62) scale(.84)"/>
      </svg>
      <svg width="100%" height="140" viewBox="0 0 1000 140" preserveAspectRatio="none">
        <path fill="#d4e7f1" d="M0 115Q120 137 260 118T570 125T850 115L1000 125V140H0Z"/>
        <path fill="#fffaf0" d="M0 126Q105 110 260 130T610 126T875 128L1000 118V140H0Z"/>
      </svg>
    </svg>
    <span v-for="n in 52" :key="n" :style="{left:(n*37%100)+'%',animationDelay:-(n%13)+'s',animationDuration:(7+n%7)+'s'}"/>
  </div>
</template>

<style scoped>
.village { position:absolute; inset:0; pointer-events:none; overflow:hidden }
.landscape { position:absolute; bottom:0; left:0 }
.landscape > svg { height:100% }
.village::before {
  content:""; position:absolute; top:52px; right:24%; width:46px; height:46px;
  border-radius:50%; background:#fff4cc; box-shadow:0 0 24px #ffe6a880,0 0 65px #ffdf8566;
}
span { position:absolute; width:3px; height:3px; border-radius:50%; background:#fff; opacity:.75; animation:snow linear infinite }
span:nth-child(4n) { width:5px; height:5px; opacity:.45 }
@keyframes snow {
  from { top:-5%; transform:translateX(-12px) }
  50% { transform:translateX(12px) }
  to { top:100%; transform:translateX(-5px) }
}
@media(max-width:950px) {
  .landscape { height:92px }
  .village::before { width:28px; height:28px; right:19% }
}
@media(max-width:650px) { .landscape { height:68px } }
@media(prefers-reduced-motion:reduce) { span { display:none } }
</style>
