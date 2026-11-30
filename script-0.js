

document.addEventListener('DOMContentLoaded',()=>{
 const icons={
  tabSetting:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg>',
  tabDuel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 4 7l3 3M17 4l3 3-3 3M4 7h5a3 3 0 0 1 3 3v4a3 3 0 0 0 3 3h5M20 17l-3-3m3 3-3 3"/></svg>',
  tabFlat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/><path d="M16 6h3v3"/></svg>',
  generateTroop:'<svg viewBox="0 0 24 24"><path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8"/><circle cx="12" cy="12" r="4"/></svg>',
  saveConfig:'<svg viewBox="0 0 24 24"><path d="M5 3h12l4 4v14H3V3h2Z"/><path d="M7 3v6h10V3M7 21v-8h10v8"/></svg>',
  loadConfig:'<svg viewBox="0 0 24 24"><path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/></svg>',
  loginAll:'<svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>',
  logoutAll:'<svg viewBox="0 0 24 24"><path d="M14 17l-5-5 5-5M9 12h12M12 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"/></svg>',
  loginBank:'<svg viewBox="0 0 24 24"><path d="M3 10h18M5 10V7l7-4 7 4v3M6 10v9m4-9v9m4-9v9m4-9v9M3 21h18"/></svg>',
  flatButton:'<svg viewBox="0 0 24 24"><path d="M4 18V6m0 12h16M7 14l4-4 3 3 5-6"/></svg>',
  evenOutTroopButton:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 17h16M8 4 4 7l4 3m8 4 4 3-4 3"/></svg>',
  enterAll:'<svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>',
  leaveAll:'<svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6"/></svg>',
  listRoom:'<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  clearTarget:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg>',
  resetCountdown:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/></svg>',
  headerLogout:'<svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></svg>'
 };
 Object.entries(icons).forEach(([id,svg])=>{
  const el=document.getElementById(id);
  if(!el || el.querySelector('svg')) return;
  el.insertAdjacentHTML('afterbegin',svg);
 });
 document.querySelectorAll('.tab-btn').forEach((el,i)=>{
  const ids=['tabSetting','tabDuel','tabFlat'];
  if(el.id!==ids[i]) return;
  el.setAttribute('aria-label',el.textContent.trim());
 });
 const labels={
  setPass:'key','saveSet':'save','loadSet':'download','kickAll':'zap',
  loginAll:'login','logoutAll':'logout','loginBank':'bank','logoutBank':'logout',
  flatButton:'chart','evenOutTroopButton':'balance','enterAll':'enter','leaveAll':'exit','listRoom':'users'
 };
 const simple={
  key:'<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-4 4 3 3m-6-1 3 3"/></svg>',
  save:'<svg viewBox="0 0 24 24"><path d="M5 3h12l4 4v14H3V3h2Z"/><path d="M7 3v6h10V3M7 21v-8h10v8"/></svg>',
  download:'<svg viewBox="0 0 24 24"><path d="M12 3v13m-5-5 5 5 5-5M4 20h16"/></svg>',
  zap:'<svg viewBox="0 0 24 24"><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/></svg>',
  login:'<svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3M12 3h6v18h-6"/></svg>',
  logout:'<svg viewBox="0 0 24 24"><path d="M14 17l-5-5 5-5M9 12h12M12 3H6v18h6"/></svg>',
  bank:'<svg viewBox="0 0 24 24"><path d="M3 10h18M5 10V7l7-4 7 4v3M6 10v9m4-9v9m4-9v9m4-9v9M3 21h18"/></svg>',
  chart:'<svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/></svg>',
  balance:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 17h16M8 4 4 7l4 3m8 4 4 3-4 3"/></svg>',
  enter:'<svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>',
  exit:'<svg viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6"/></svg>',
  users:'<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-3a4 4 0 0 1 0 7m5 6v-2a4 4 0 0 0-3-3.87"/></svg>'
 };
 Object.entries(labels).forEach(([id,key])=>{
  const el=document.getElementById(id);
  if(el && !el.querySelector('svg') && simple[key]) el.insertAdjacentHTML('afterbegin',simple[key]);
 });
})();

