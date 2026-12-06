import './style.css'

/* ------------------------------------------------------------------
   Wedding details
------------------------------------------------------------------- */
const COUPLE = 'Shailesh & Dhanashri'
const MAPS = 'https://maps.app.goo.gl/VeT883jgqnajNbaD7'
const VENUE = 'Shri Mallikarjun Temple Karyalay, On the Hill, Adi, Tal. Nipani, Dist. Belagavi'
const MUHURTHAM = new Date('2026-12-12T12:21:00+05:30')

const ICONS = {
  kalash: '<svg viewBox="0 0 32 32" fill="none" stroke="#b8893a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14q-3 6 2 11h10q5-5 2-11z" fill="#b8893a22"/><path d="M11 14h10M12 11h8l-1 3h-6z"/><path d="M16 11q-3-4-6-4q2 3 6 4q4-1 6-4q-3 0-6 4z" fill="#3f7d4a55" stroke="#3f7d4a"/><circle cx="16" cy="6" r="2" fill="#e2731f" stroke="#e2731f"/><path d="M12 19h8"/></svg>',
  haldi: '<svg viewBox="0 0 32 32" fill="none" stroke="#b8893a" stroke-width="1.6" stroke-linecap="round"><path d="M5 16h22q-1 9-11 9T5 16z" fill="#f2b63244"/><ellipse cx="16" cy="16" rx="11" ry="2.5" fill="#f2b632" stroke="#d99a1a"/><path d="M20 12q4-6 8-6" stroke="#7a5a3a"/><circle cx="9" cy="9" r="1.5" fill="#f2b632" stroke="none"/><circle cx="13" cy="6" r="1.2" fill="#f2b632" stroke="none"/></svg>',
  rings: '<svg viewBox="0 0 32 32" fill="none" stroke="#f1cf86" stroke-width="1.8"><circle cx="12" cy="19" r="7"/><circle cx="20" cy="19" r="7"/><path d="M18 8l2-3 2 3-2 2z" fill="#f1cf86"/></svg>'
}
const I = {
  time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" stroke-linejoin="round"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 13h18a9 9 0 0 1-18 0z"/><path d="M8 9q1-2 0-4M12 9q1-2 0-4M16 9q1-2 0-4"/></svg>'
}

const EVENTS = [
  {
    name: 'Devkarya', icon: 'kalash',
    day: 'Thursday', date: '10 December 2026',
    start: '2026-12-10T12:00:00+05:30', hours: 2,
    facts: [['star', 'Veer Utsav'], ['time', '12:00 PM'], ['pin', "At the groom's house"]],
    map: false
  },
  {
    name: 'Haldi', icon: 'haldi',
    day: 'Friday', date: '11 December 2026',
    start: '2026-12-11T18:00:00+05:30', hours: 3,
    facts: [['time', '6:00 PM onwards'], ['pin', 'Shri Mallikarjun Temple Karyalay, On the Hill, Adi, Tal. Nipani']],
    map: true
  },
  {
    name: 'Muhurtham', icon: 'rings', main: true, sub: 'Akshataropana',
    day: 'Saturday', date: '12 December 2026',
    start: '2026-12-12T11:00:00+05:30', hours: 4, time: '12:21 PM',
    facts: [['food', 'Lunch · 11:00 AM onwards'], ['pin', VENUE]],
    map: true
  }
]

/* ------------------------------------------------------------------
   Helpers
------------------------------------------------------------------- */
const $ = (s) => document.querySelector(s)
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const utc = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
const calLink = (title, start, hours, details = '') => {
  const s = new Date(start)
  const e = new Date(+s + hours * 3600e3)
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    '&text=' + encodeURIComponent(title) +
    '&dates=' + utc(s) + '/' + utc(e) +
    '&location=' + encodeURIComponent(VENUE) +
    '&details=' + encodeURIComponent(details + '\nLocation: ' + MAPS)
}
const sameIstDay = (a, b) => a.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }) === b.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

/* ------------------------------------------------------------------
   Personal greeting: site-url/?to=Rahul+Sharma  (or #Rahul-Sharma)
------------------------------------------------------------------- */
const params = new URLSearchParams(location.search)
let guest = params.get('to') || params.get('name') || ''
if (!guest && location.hash.length > 1) {
  const h = decodeURIComponent(location.hash.slice(1))
  if (!['top', 'countdown', 'events', 'venue'].includes(h)) guest = h
}
guest = guest.replace(/[-_+]+/g, ' ').trim().slice(0, 60)
if (guest) {
  $('#guest').textContent = `Dear ${guest}, you are warmly invited`
  $('#doorGuest').textContent = `Dear ${guest}`
}

/* ------------------------------------------------------------------
   Events timeline
------------------------------------------------------------------- */
const now = new Date()
$('#timeline').innerHTML = EVENTS.map((ev) => {
  const start = new Date(ev.start)
  const end = new Date(+start + ev.hours * 3600e3)
  const tag = now > end ? '<span class="ev-tag past">Completed</span>'
    : sameIstDay(now, start) ? '<span class="ev-tag">Today</span>' : ''
  const facts = ev.facts.map(([k, t]) => `<li>${I[k]}<span>${esc(t)}</span></li>`).join('')
  const links = [
    `<a href="${calLink(`${ev.name} · ${COUPLE}`, ev.start, ev.hours, ev.sub || '')}" target="_blank" rel="noopener">Add to calendar</a>`,
    ev.map ? `<a href="${MAPS}" target="_blank" rel="noopener">Directions</a>` : ''
  ].join('')
  return `<li class="ev reveal${ev.main ? ' main' : ''}">
    <div class="ev-dot">${ICONS[ev.icon]}</div>
    <div class="ev-card">
      <div class="ev-top"><h3>${esc(ev.name)}</h3>${tag}</div>
      ${ev.sub ? `<p class="ev-sub">${esc(ev.sub)}</p>` : ''}
      <p class="ev-date">${esc(ev.day)} · ${esc(ev.date)}</p>
      ${ev.time ? `<span class="ev-time-big">${esc(ev.time)}</span>` : ''}
      <ul class="ev-facts">${facts}</ul>
      <div class="ev-links">${links}</div>
    </div>
  </li>`
}).join('')

$('#calMain').href = calLink(`Wedding · ${COUPLE}`, '2026-12-12T11:00:00+05:30', 4, 'Muhurtham at 12:21 PM (Akshataropana). Lunch from 11:00 AM.')

/* ------------------------------------------------------------------
   Countdown
------------------------------------------------------------------- */
const cd = $('#cd')
const pad = (n) => String(n).padStart(2, '0')
let cdTimer
const tick = () => {
  const s = Math.floor((MUHURTHAM - new Date()) / 1000)
  if (s <= 0) {
    clearInterval(cdTimer)
    cd.classList.add('done')
    $('#cdTitle').textContent = 'Shubh Vivah'
    cd.innerHTML = '<p>Happily married</p>'
    $('#cdNote').textContent = 'Thank you for your love and blessings.'
    return
  }
  const v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
  cd.innerHTML = ['Days', 'Hours', 'Minutes', 'Seconds'].map((l, i) => `<div><b>${pad(v[i])}</b><span>${l}</span></div>`).join('')
}
tick()
cdTimer = setInterval(tick, 1000)

/* ------------------------------------------------------------------
   Share
------------------------------------------------------------------- */
const siteUrl = location.origin + location.pathname
const shareText = `With the blessings of Shree Ganesha, you are invited to the wedding of Shailesh & Dhanashri — Saturday, 12 December 2026, Muhurtham 12:21 PM at Shri Mallikarjun Temple Karyalay, Adi, Nipani.\n\n${siteUrl}`
$('#share').href = 'https://wa.me/?text=' + encodeURIComponent(shareText)
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget
  try {
    await navigator.clipboard.writeText(siteUrl)
    b.textContent = 'Link copied ✓'
  } catch {
    b.textContent = siteUrl
  }
  setTimeout(() => (b.textContent = 'Copy invite link'), 2500)
})

/* ------------------------------------------------------------------
   Music — soft tanpura drone and a gentle melody, made in the browser
------------------------------------------------------------------- */
const musicBtn = $('#music')
let ac, master, loopTimer, step = 0, playing = false
const SA = 246.94 // B3
const scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4]
const tune = [0, 1, 2, 3, 2, 1, 2, 0, 3, 4, 5, 4, 3, 2, 1, 0, 2, 3, 4, 6, 5, 4, 3, 2, 3, 2, 1, 0, -1, -1, 0, -1]

function tone(freq, t, dur, vol, type = 'sine') {
  const o = ac.createOscillator()
  const g = ac.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.06)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur + 0.1)
}
function beat() {
  const t = ac.currentTime + 0.02
  if (step % 8 === 0) {
    tone(SA / 2, t, 5, 0.05)
    tone((SA * 3) / 4, t + 1.2, 4, 0.03)
    tone(SA / 2, t + 2.4, 4, 0.04)
  }
  const n = tune[step % tune.length]
  if (n >= 0) {
    tone(SA * scale[n], t, 1.1, 0.06, 'triangle')
    tone(SA * scale[n] * 2, t, 0.6, 0.012)
  }
  step++
}
function setMusic(on) {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)()
      master = ac.createGain()
      master.gain.value = 0.9
      master.connect(ac.destination)
    }
    if (on) { ac.resume(); beat(); loopTimer = setInterval(beat, 560) }
    else { clearInterval(loopTimer); ac.suspend() }
    playing = on
    musicBtn.setAttribute('aria-pressed', String(on))
    musicBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music')
  } catch { /* audio not available */ }
}
musicBtn.addEventListener('click', () => setMusic(!playing))

/* ------------------------------------------------------------------
   Doors
------------------------------------------------------------------- */
const doors = $('#doors')
document.body.classList.add('locked')
$('#seal').addEventListener('click', () => {
  doors.classList.add('open')
  document.body.classList.remove('locked')
  if (!playing) setMusic(true)
  setTimeout(() => doors.classList.add('gone'), 1700)
})

/* ------------------------------------------------------------------
   Petals & scroll reveal
------------------------------------------------------------------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
if (!reduce) {
  const colours = ['#e9557f', '#f28fae', '#f2a516', '#f7c6d4', '#e2731f']
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('i')
    p.className = 'petal'
    p.style.left = Math.random() * 100 + 'vw'
    p.style.background = colours[i % colours.length]
    p.style.animationDuration = 9 + Math.random() * 9 + 's'
    p.style.animationDelay = -Math.random() * 18 + 's'
    document.body.appendChild(p)
  }
}
document.querySelectorAll('.band > *, .venue, .footer > *').forEach((el) => el.classList.add('reveal'))
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
