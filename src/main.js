import './style.css'

/* ==================================================================
   WEDDING DETAILS — edit here
   ================================================================== */
const COUPLE = 'Shailesh & Dhanashri'
const MAPS = 'https://maps.app.goo.gl/VeT883jgqnajNbaD7'
const MAP_EMBED = 'https://maps.google.com/maps?q=' +
  encodeURIComponent('Shri Mallayya (Mallikarjuna) Swamy Temple, Adi, Karnataka 591215') + '&z=14&output=embed'
const VENUE = 'Shri Mallikarjun Temple Karyalay, On the Hill, Adi, Tal. Nipani, Dist. Belagavi'
const MUHURTHAM = new Date('2026-12-12T12:21:00+05:30')

// Family lines for the blessing card. Leave '' to hide.
const GROOM_PARENTS = ''   // e.g. 'S/o. Shri ____ & Smt. ____'
const BRIDE_PARENTS = ''   // e.g. 'D/o. Shri ____ & Smt. ____'

// RSVP replies go to this WhatsApp number (with 91). Leave '' to let the guest choose a chat.
const RSVP_WHATSAPP = ''

// Photos: put files in /public/photos/ and list them here, e.g. ['photos/1.jpg', 'photos/2.jpg']
// The first photo is also used (in black & white) on the "Tap to Enter" screen.
const PHOTOS = []

const EVENTS = [
  { name: 'Devkarya', day: 'Thursday', date: '10th Dec 2026', start: '2026-12-10T12:00:00+05:30', hours: 2,
    info: ["Veer Utsav", "At the groom's house"], time: '12:00 PM', map: false },
  { name: 'Haldi', day: 'Friday', date: '11th Dec 2026', start: '2026-12-11T18:00:00+05:30', hours: 3,
    info: ['Shri Mallikarjun Temple Karyalay, Adi'], time: '6:00 PM Onwards', map: true },
  { name: 'Muhurtham', day: 'Saturday', date: '12th Dec 2026', start: '2026-12-12T11:00:00+05:30', hours: 4,
    info: ['Akshataropana', 'Lunch · 11:00 AM onwards'], time: '12:21 PM', map: true, main: true }
]

/* ================================================================== */
const $ = (s) => document.querySelector(s)
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const utc = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
const calLink = (title, start, hours, details = '') => {
  const s = new Date(start), e = new Date(+s + hours * 3600e3)
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) +
    '&dates=' + utc(s) + '/' + utc(e) + '&location=' + encodeURIComponent(VENUE) +
    '&details=' + encodeURIComponent(details + '\nLocation: ' + MAPS)
}
const istDay = (d) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

/* ---------- guest greeting: ?to=Rahul+Sharma ---------- */
const q = new URLSearchParams(location.search)
const guest = (q.get('to') || q.get('name') || '').replace(/[-_+]+/g, ' ').trim().slice(0, 60)
if (guest) {
  $('#guest').textContent = `Dear ${guest}, you are warmly invited`
  $('#introGuest').textContent = `Dear ${guest}`
}
if (GROOM_PARENTS) $('#groomParents').textContent = GROOM_PARENTS
if (BRIDE_PARENTS) $('#brideParents').textContent = BRIDE_PARENTS

/* ---------- intro photo ---------- */
if (PHOTOS.length) {
  $('#introBg').innerHTML = `<img src="${esc(PHOTOS[0])}" alt="" />`
}

/* ---------- event arch cards ---------- */
const archSVG = `<svg viewBox="0 0 200 296" preserveAspectRatio="none" aria-hidden="true">
  <path d="M100 4q10 10 22 14q22 4 34 18q12 14 30 18q8 2 8 10v40q-6 8-6 18v140q0 6 6 10v14q0 6-6 6H12q-6 0-6-6v-14q6-4 6-10V122q0-10-6-18V64q0-8 8-10q18-4 30-18q12-14 34-18q12-4 22-14z" fill="#fff6ee" stroke="#c9974b" stroke-width="3"/>
  <path d="M100 16q8 8 18 11q20 5 31 17q12 13 28 17q5 1 5 6v34q-5 8-5 17v140q0 4 4 7v7q0 3-3 3H22q-3 0-3-3v-7q4-3 4-7V118q0-9-5-17V67q0-5 5-6q16-4 28-17q11-12 31-17q10-3 18-11z" fill="none" stroke="#e3c288" stroke-width="1.4"/>
  <g stroke="#c9974b" stroke-width=".9" stroke-linecap="round"><path d="M100 272v-34M100 272l-14-30M100 272l14-30M100 272l-26-22M100 272l26-22M100 272l-34-12M100 272l34-12M100 272l-7-33M100 272l7-33M100 272l-20-27M100 272l20-27"/><path d="M36 272h128"/></g>
  <circle cx="100" cy="4" r="3" fill="#c9974b"/><path d="M60 40l3-3 3 3-3 3zM134 40l3-3 3 3-3 3z" fill="#c9974b"/>
</svg>`
const now = new Date()
$('#evGrid').innerHTML = EVENTS.map((ev, i) => {
  const s = new Date(ev.start), e = new Date(+s + ev.hours * 3600e3)
  const tag = now > e ? '<span class="ev-tag">Completed</span>' : istDay(now) === istDay(s) ? '<span class="ev-tag">Today</span>' : ''
  const wide = EVENTS.length % 2 === 1 && i === EVENTS.length - 1
  return `<article class="ev-card reveal${wide ? ' wide' : ''}">
    ${archSVG}
    <div class="ev-in">
      <h3 class="ev-name">${esc(ev.name)}</h3>
      <p class="ev-date">${esc(ev.date)}, ${esc(ev.day)}</p>
      ${ev.info.map((t) => `<p class="ev-info">${esc(t)}</p>`).join('')}
      <p class="ev-time">${esc(ev.time)}</p>
      ${tag}
      <a href="${calLink(`${ev.name} · ${COUPLE}`, ev.start, ev.hours)}" target="_blank" rel="noopener">Add to calendar</a>
    </div>
  </article>`
}).join('')

/* ---------- scalloped frame ---------- */
{
  const N = 30, cx = 200, cy = 230, rx = 186, ry = 216
  const pts = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  pts.forEach((_, i) => { const [x, y] = pts[(i + 1) % N]; const [px, py] = pts[i]; const r = Math.hypot(x - px, y - py) * 0.58; d += `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}` })
  document.querySelector('.scallop-bg').innerHTML = `<path d="${d}Z" fill="#fff6ee" stroke="#d6aa6a" stroke-width="2" vector-effect="non-scaling-stroke"/>`
}

/* ---------- gallery slider ---------- */
if (PHOTOS.length > 1) {
  const slider = $('#slider'), dots = $('#dots')
  $('#gallery').hidden = false
  slider.innerHTML = PHOTOS.map((p, i) => `<figure class="slide"><img src="${esc(p)}" alt="Shailesh and Dhanashri, photo ${i + 1}" loading="lazy" /></figure>`).join('')
  dots.innerHTML = PHOTOS.map(() => '<i></i>').join('')
  let idx = 0
  const go = (n) => { idx = (n + PHOTOS.length) % PHOTOS.length; slider.children[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }) }
  $('#prev').onclick = () => go(idx - 1)
  $('#next').onclick = () => go(idx + 1)
  slider.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(idx - 1); if (e.key === 'ArrowRight') go(idx + 1) })
  const sio = new IntersectionObserver((en) => en.forEach((x) => {
    if (x.isIntersecting) { idx = [...slider.children].indexOf(x.target); [...dots.children].forEach((d, j) => d.classList.toggle('on', j === idx)) }
  }), { root: slider, threshold: 0.6 })
  ;[...slider.children].forEach((c) => sio.observe(c))
  let auto = setInterval(() => go(idx + 1), 4000)
  slider.addEventListener('pointerdown', () => clearInterval(auto), { once: true })
}

/* ---------- map ---------- */
const mapObs = new IntersectionObserver((en) => {
  if (en[0].isIntersecting) { $('#mapFrame').src = MAP_EMBED; mapObs.disconnect() }
}, { rootMargin: '400px' })
mapObs.observe($('#mapFrame'))
$('#copyAddr').addEventListener('click', async (e) => {
  const b = e.currentTarget
  try { await navigator.clipboard.writeText(VENUE); b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 1800) } catch { /* ignore */ }
})

/* ---------- RSVP ---------- */
const dd = $('#dd'), ddBtn = $('#ddBtn'), ddList = $('#ddList')
ddList.innerHTML = EVENTS.map((ev) => `<label><input type="checkbox" value="${esc(ev.name)}" /> ${esc(ev.name)}</label>`).join('')
const people = $('#rPeople')
people.innerHTML += Array.from({ length: 20 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('')
const picked = () => [...ddList.querySelectorAll('input:checked')].map((i) => i.value)
const syncDD = () => {
  const p = picked()
  ddBtn.textContent = p.length ? (p.length === 1 ? p[0] : `${p.length} Selected`) : 'Select Event'
  ddBtn.classList.toggle('ph', !p.length)
}
syncDD()
ddBtn.addEventListener('click', () => { const o = dd.classList.toggle('open'); ddBtn.setAttribute('aria-expanded', o) })
ddList.addEventListener('change', syncDD)
document.addEventListener('click', (e) => { if (!dd.contains(e.target)) { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false') } })
$('#rsvp').addEventListener('submit', (e) => {
  e.preventDefault()
  const name = $('#rName').value.trim(), ev = picked(), n = people.value
  const err = $('#rErr')
  if (!name) { err.textContent = 'Please enter your name'; $('#rName').focus(); return }
  if (!ev.length) { err.textContent = 'Please select at least one event'; return }
  if (!n) { err.textContent = 'Please choose the number of people'; people.focus(); return }
  err.textContent = ''
  const msg = `🙏 RSVP — ${COUPLE}'s Wedding\n\nName: ${name}\nAttending: ${ev.join(', ')}\nNo. of people: ${n}\n\nWe will be there to bless the couple!`
  window.open(`https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
})

/* ---------- countdown ---------- */
const cd = $('#cd'), pad = (n) => String(n).padStart(2, '0')
let cdTimer
const tick = () => {
  const s = Math.floor((MUHURTHAM - new Date()) / 1000)
  if (s <= 0) {
    clearInterval(cdTimer)
    $('#cdTitle').innerHTML = 'Shubh Vivah'
    $('#cdSub').textContent = 'Thank you for your love and blessings.'
    cd.innerHTML = '<p class="done">Happily married</p>'
    return
  }
  const v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
  cd.innerHTML = ['Days', 'Hours', 'Minutes', 'Seconds'].map((l, i) => `<div><b>${pad(v[i])}</b><span>${l}</span></div>`).join('')
}
tick(); cdTimer = setInterval(tick, 1000)
$('#cal').href = calLink(`Wedding · ${COUPLE}`, '2026-12-12T11:00:00+05:30', 4, 'Muhurtham 12:21 PM (Akshataropana). Lunch from 11:00 AM.')

/* ---------- share ---------- */
const siteUrl = location.origin + location.pathname
$('#share').href = 'https://wa.me/?text=' + encodeURIComponent(`॥ श्री गणेशाय नमः ॥\nYou are invited to the wedding of Shailesh & Dhanashri\nSaturday, 12 December 2026 · Muhurtham 12:21 PM\nShri Mallikarjun Temple Karyalay, Adi, Nipani\n\n${siteUrl}`)
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget
  try { await navigator.clipboard.writeText(siteUrl); b.textContent = 'Copied ✓' } catch { b.textContent = siteUrl }
  setTimeout(() => (b.textContent = 'Copy link'), 2500)
})

/* ---------- music: tanpura drone + gentle melody ---------- */
const musicBtn = $('#music')
let ac, master, loop, step = 0, playing = false
const SA = 246.94, sc = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4]
const tune = [0, 1, 2, 3, 2, 1, 2, 0, 3, 4, 5, 4, 3, 2, 1, 0, 2, 3, 4, 6, 5, 4, 3, 2, 3, 2, 1, 0, -1, -1, 0, -1]
const tone = (f, t, d, v, type = 'sine') => {
  const o = ac.createOscillator(), g = ac.createGain()
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  o.connect(g).connect(master); o.start(t); o.stop(t + d + 0.1)
}
const beat = () => {
  const t = ac.currentTime + 0.02
  if (step % 8 === 0) { tone(SA / 2, t, 5, 0.05); tone((SA * 3) / 4, t + 1.2, 4, 0.03); tone(SA / 2, t + 2.4, 4, 0.04) }
  const n = tune[step % tune.length]
  if (n >= 0) { tone(SA * sc[n], t, 1.1, 0.06, 'triangle'); tone(SA * sc[n] * 2, t, 0.6, 0.012) }
  step++
}
const setMusic = (on) => {
  try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination) }
    if (on) { ac.resume(); beat(); loop = setInterval(beat, 560) } else { clearInterval(loop); ac.suspend() }
    playing = on
    musicBtn.setAttribute('aria-pressed', String(on))
    musicBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music')
  } catch { /* no audio */ }
}
musicBtn.addEventListener('click', () => setMusic(!playing))

/* ---------- enter ---------- */
const intro = $('#intro')
$('#enter').addEventListener('click', () => {
  intro.classList.add('out')
  document.body.classList.remove('locked')
  $('.hero').classList.add('ready')
  if (!playing) setMusic(true)
  setTimeout(() => intro.classList.add('gone'), 1200)
})

/* ---------- petals, reveal, parallax ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
if (!reduce) {
  const col = ['#e9557f', '#f28fae', '#f2a516', '#f7c6d4', '#e2731f']
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i')
    p.className = 'petal'
    p.style.left = `calc(50% - 240px + ${Math.random() * 480}px)`
    p.style.background = col[i % col.length]
    p.style.animationDuration = 10 + Math.random() * 9 + 's'
    p.style.animationDelay = -Math.random() * 19 + 's'
    document.body.appendChild(p)
  }
  const title = $('.hero-title'), mtn = $('.layer-mtn'), trees = $('.layer-trees'), temple = $('.layer-temple')
  let raf = 0
  addEventListener('scroll', () => {
    if (raf) return
    raf = requestAnimationFrame(() => {
      raf = 0
      const y = Math.min(scrollY, 900)
      title.style.transform = `translateY(${y * 0.35}px)`
      title.style.opacity = String(Math.max(0, 1 - y / 500))
      mtn.style.transform = `translateY(${y * 0.12}px)`
      trees.style.transform = `translateY(${y * 0.06}px)`
      temple.style.transform = `translate(240px, ${y * 0.08}px)`
    })
  }, { passive: true })
}
const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
