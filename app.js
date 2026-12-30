(() => {
  const KEY = 'bookd_demo_v1';
  const services = [
    { id: 's1', name: 'Signature Cut & Blow-Dry', cat: 'Haircuts', dur: 60, price: 85, desc: 'Tailored wash, precision cut, and styled finish.' },
    { id: 's2', name: 'Executive Skin Fade & Style', cat: 'Grooming', dur: 45, price: 52, desc: 'Clipper fade, scissor work, hot towel finish.' },
    { id: 's3', name: 'Lived-In Balayage & Gloss', cat: 'Colour', dur: 120, price: 185, desc: 'Hand-painted highlights with toning gloss.' },
    { id: 's4', name: 'Beard Sculpt & Hot Towel Shave', cat: 'Grooming', dur: 30, price: 38, desc: 'Straight-razor line-up with cedar oil.' },
    { id: 's5', name: 'Keratin Smoothing Treatment', cat: 'Treatments', dur: 75, price: 140, desc: 'Frizz-reducing botanical infusion.' },
    { id: 's6', name: 'Botanical Scalp Detox', cat: 'Treatments', dur: 30, price: 45, desc: 'Exfoliating steam massage and mask.' }
  ];
  const stylists = [
    { id: 'st1', name: 'Hannah Brooks', role: 'Creative Director', rating: '4.9 (142)', color: '#B88954', init: 'HB' },
    { id: 'st2', name: 'Marcus Reid', role: 'Master Barber', rating: '5.0 (98)', color: '#44403C', init: 'MR' },
    { id: 'st3', name: 'Chloe Sutton', role: 'Senior Colourist', rating: '4.9 (116)', color: '#78716C', init: 'CS' },
    { id: 'st4', name: 'Devon Patel', role: 'Style Specialist', rating: '4.8 (74)', color: '#854D0E', init: 'DP' }
  ];
  const dates = [
    { id: '2026-12-31', dow: 'Thu', day: '31 Dec' },
    { id: '2027-01-02', dow: 'Sat', day: '2 Jan' },
    { id: '2027-01-03', dow: 'Sun', day: '3 Jan' },
    { id: '2027-01-04', dow: 'Mon', day: '4 Jan' },
    { id: '2027-01-05', dow: 'Tue', day: '5 Jan' },
    { id: '2027-01-06', dow: 'Wed', day: '6 Jan' }
  ];
  const slots = ['09:30', '10:30', '11:30', '13:00', '14:00', '15:30', '16:30', '17:30'];
  const bookedMap = { '2026-12-31': ['10:30', '14:00'], '2027-01-02': ['09:30', '13:00', '16:30'] };

  let step = 1;
  let svcCat = 'All';
  let selServices = ['s1'];
  let selStylist = 'st1';
  let selDate = dates[0].id;
  let selTime = '11:30';
  let myBookings = loadBookings();

  function loadBookings() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch {}
    return [{ code: 'BKD-4821', client: 'Oliver Hayes', services: ['Executive Skin Fade & Style'], stylist: 'Marcus Reid', date: '2027-01-04', time: '14:00', total: 52 }];
  }
  function saveBookings() { try { localStorage.setItem(KEY, JSON.stringify(myBookings)); } catch {} }

  function setStep(n) {
    step = n;
    document.querySelectorAll('.step-pane').forEach(p => p.classList.remove('active'));
    document.getElementById(n === 'done' ? 'pane-done' : 'pane-' + n).classList.add('active');
    document.querySelectorAll('#stepper .step').forEach(li => {
      const sn = Number(li.dataset.step);
      li.classList.toggle('active', sn === n);
      li.classList.toggle('done', typeof n === 'number' && sn < n);
    });
    renderSummary();
  }

  function renderServices() {
    const list = services.filter(s => svcCat === 'All' || s.cat === svcCat);
    document.getElementById('svc-list').innerHTML = list.map(s => {
      const on = selServices.includes(s.id);
      return `<div class="svc-item ${on ? 'selected' : ''}" data-svc="${s.id}" role="button" tabindex="0">
        <div><h3>${s.name}</h3><p>${s.desc}</p></div>
        <div class="svc-right"><span class="svc-price">$${s.price}</span><span class="svc-dur">${s.dur} min · ${on ? 'Selected ✓' : 'Select'}</span></div>
      </div>`;
    }).join('');
  }

  function renderStylists() {
    document.getElementById('stylist-grid').innerHTML = stylists.map(st => `<button class="stylist-card ${selStylist === st.id ? 'selected' : ''}" data-st="${st.id}">
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26" fill="${st.color}"/><text x="26" y="31" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">${st.init}</text></svg>
      <div><strong>${st.name}</strong><span>${st.role}</span><div class="rating">★ ${st.rating}</div></div>
    </button>`).join('');
  }

  function renderDateTime() {
    document.getElementById('date-strip').innerHTML = dates.map(d => `<button class="date-btn ${selDate === d.id ? 'selected' : ''}" data-date="${d.id}"><span>${d.dow}</span><strong>${d.day}</strong></button>`).join('');
    const taken = bookedMap[selDate] || [];
    document.getElementById('slot-grid').innerHTML = slots.map(t => {
      const dis = taken.includes(t);
      return `<button class="slot-btn ${selTime === t && !dis ? 'selected' : ''}" data-time="${t}" ${dis ? 'disabled' : ''}>${t}</button>`;
    }).join('');
  }

  function renderSummary() {
    const chosen = services.filter(s => selServices.includes(s.id));
    const st = stylists.find(x => x.id === selStylist);
    const total = chosen.reduce((a, b) => a + b.price, 0);
    const dur = chosen.reduce((a, b) => a + b.dur, 0);
    document.getElementById('summary-body').innerHTML = `
      ${chosen.length ? chosen.map(s => `<div class="sum-row"><span>${s.name}</span><strong>$${s.price}</strong></div>`).join('') : '<p class="lead">Select a service to begin.</p>'}
      <div class="sum-row"><span>Stylist</span><strong>${st ? st.name : '—'}</strong></div>
      <div class="sum-row"><span>Date &amp; Time</span><strong>${selDate} · ${selTime}</strong></div>
      <div class="sum-row"><span>Duration</span><strong>${dur} min</strong></div>
      <div class="sum-total"><span>Estimated Total</span><span>$${total}</span></div>
    `;
    document.getElementById('my-count').textContent = myBookings.length;
  }

  function renderMyBookings() {
    document.getElementById('bookings-list').innerHTML = myBookings.length ? myBookings.map(b => `<article class="booking-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="ticket-code" style="margin:0">${b.code}</span>
        <strong>$${b.total}</strong>
      </div>
      <h3 style="margin:12px 0 4px">${b.services.join(' + ')}</h3>
      <p class="lead" style="margin-bottom:12px">${b.date} at ${b.time} with ${b.stylist}</p>
      <button class="btn btn-outline" data-cancel="${b.code}" style="padding:7px 14px;font-size:0.8rem">Cancel Booking</button>
    </article>`).join('') : '<p class="lead">No upcoming bookings yet.</p>';
  }

  // Listeners
  document.querySelectorAll('.top-tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.top-tab').forEach(x => x.classList.toggle('active', x === b));
    document.getElementById('mode-book').classList.toggle('active', b.dataset.mode === 'book');
    document.getElementById('mode-mine').classList.toggle('active', b.dataset.mode === 'mine');
    renderMyBookings();
  }));
  document.getElementById('svc-cats').addEventListener('click', (e) => {
    const t = e.target.closest('.cat-tab'); if (!t) return;
    svcCat = t.dataset.cat;
    document.querySelectorAll('.cat-tab').forEach(x => x.classList.toggle('active', x === t));
    renderServices();
  });
  document.getElementById('svc-list').addEventListener('click', (e) => {
    const item = e.target.closest('[data-svc]'); if (!item) return;
    const id = item.dataset.svc;
    selServices = selServices.includes(id) ? selServices.filter(x => x !== id) : [...selServices, id];
    if (!selServices.length) selServices = [id];
    renderServices(); renderSummary();
  });
  document.getElementById('stylist-grid').addEventListener('click', (e) => {
    const c = e.target.closest('[data-st]'); if (!c) return;
    selStylist = c.dataset.st;
    renderStylists(); renderSummary();
  });
  document.getElementById('date-strip').addEventListener('click', (e) => {
    const d = e.target.closest('[data-date]'); if (!d) return;
    selDate = d.dataset.date;
    const taken = bookedMap[selDate] || [];
    if (taken.includes(selTime)) selTime = slots.find(s => !taken.includes(s)) || '11:30';
    renderDateTime(); renderSummary();
  });
  document.getElementById('slot-grid').addEventListener('click', (e) => {
    const s = e.target.closest('[data-time]'); if (!s || s.disabled) return;
    selTime = s.dataset.time;
    renderDateTime(); renderSummary();
  });
  document.getElementById('next-1').addEventListener('click', () => setStep(2));
  document.getElementById('next-2').addEventListener('click', () => setStep(3));
  document.getElementById('next-3').addEventListener('click', () => setStep(4));
  document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.back))));

  document.getElementById('confirm-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = services.filter(s => selServices.includes(s.id));
    const st = stylists.find(x => x.id === selStylist);
    const booking = {
      code: 'BKD-' + Math.floor(1000 + Math.random() * 9000),
      client: document.getElementById('c-name').value.trim(),
      services: chosen.map(s => s.name),
      stylist: st.name,
      date: selDate,
      time: selTime,
      total: chosen.reduce((a, b) => a + b.price, 0)
    };
    myBookings.unshift(booking);
    saveBookings();
    document.getElementById('confirm-ticket').innerHTML = `
      <p style="font-size:2rem;margin:0">✓</p>
      <h1 style="margin:6px 0">Appointment Confirmed</h1>
      <span class="ticket-code">${booking.code}</span>
      <p class="lead">We look forward to welcoming you, <strong>${booking.client}</strong>.<br/>${booking.services.join(' + ')} with ${booking.stylist} on ${booking.date} at ${booking.time}.</p>
      <button class="btn btn-gold" id="book-another">Book Another Visit</button>
    `;
    document.getElementById('book-another').addEventListener('click', () => { document.getElementById('confirm-form').reset(); setStep(1); });
    setStep('done');
  });

  document.getElementById('bookings-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cancel]'); if (!btn) return;
    myBookings = myBookings.filter(b => b.code !== btn.dataset.cancel);
    saveBookings(); renderMyBookings(); renderSummary();
  });

  renderServices(); renderStylists(); renderDateTime(); renderSummary();
})();
