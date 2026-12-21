/* The Cheet Sheet: every sheet, rule and live example.
   Each example: h = the mini UI's HTML, s = a timeline of steps that loops every L ms.
   A step is [ms, selector, action]:
     'cls'  adds a class     '-cls' removes it
     '=txt' sets the text    '~txt' types the text
     {..}   sets inline styles
   The stage resets to h at the start of every loop. */

const ln = (w, c = '') => `<i class="ln ${c}" style="width:${w}%"></i>`;
const lines = (...ws) => ws.map(w => ln(w)).join('');
const F = '<i class="f"></i>';
const tap = (t, x, y, sel) => {
  const s = [[t, '.f', { left: x, top: y }], [t + 620, '.f', 'pr'], [t + 800, '.f', '-pr']];
  if (sel) s.push([t + 620, sel, 'pr'], [t + 800, sel, '-pr']);
  return s;
};
const away = t => [[t, '.f', { left: '118%', top: '118%' }]];

window.SHEETS = [
/* ───────────────────────── SPACING ───────────────────────── */
{
  id: 'spacing', name: 'Spacing & layout',
  intro: 'Space tells people what belongs together. Get it right and most layouts fix themselves.',
  rules: [
    {
      t: 'Labels hug their fields',
      r: 'Put a label closer to its own field than to the field above it.',
      x: { h: `<div class="ui"><span class="lb l1">Email</span><div class="in" style="margin:10px 0">you@mail.com</div><span class="lb l2">Phone</span><div class="in" style="margin-top:10px"></div></div>`,
           s: [[600, '.l2', 'wig'], [2400, '.l2', '-wig']] },
      o: { h: `<div class="ui"><span class="lb">Email</span><div class="in g1" style="margin:2px 0 16px">you@mail.com</div><span class="lb">Phone</span><div class="in g2" style="margin-top:2px"></div></div>`,
           s: [[600, '.g1', 'gp'], [1800, '.g1', '-gp'], [1800, '.g2', 'gp'], [3000, '.g2', '-gp']] },
    },
    {
      t: 'One spacing scale',
      r: 'Pick every gap from one scale, such as 4, 8, 16, 24, 32.',
      x: { h: `<div class="ui">${[7, 13, 22, 29].map(v => `<div class="row"><i class="ln d j" style="width:${v * 2}%;transition:.4s"></i><span class="hint">${v}px</span></div>`).join('')}</div>`,
           s: [[700, '.j', { width: '34%' }], [1400, '.j', { width: '18%' }], [2100, '.j', { width: '50%' }]], L: 3200 },
      o: { h: `<div class="ui">${[8, 16, 24, 32].map(v => `<div class="row"><i class="ln d" style="width:${v * 2}%;background:var(--u-acc)"></i><span class="hint">${v}px</span></div>`).join('')}</div>` },
    },
    {
      t: 'Group with gaps',
      r: 'Leave more space between groups than inside them.',
      x: { h: `<div class="ui" style="gap:9px">${ln(50, 'd h')}${lines(90, 70)}${ln(45, 'd h')}${lines(85, 60)}</div>` },
      o: { h: `<div class="ui" style="gap:0">${ln(50, 'd h')}<i class="sp1" style="height:5px;transition:.6s"></i>${lines(90)}<i style="height:5px"></i>${lines(70)}<i class="gap" style="height:5px;transition:.6s"></i>${ln(45, 'd h')}<i style="height:5px"></i>${lines(85)}<i style="height:5px"></i>${lines(60)}</div>`,
           s: [[700, '.gap', { height: '24px' }]] },
    },
    {
      t: 'One edge',
      r: 'Line text, inputs and buttons up on one left edge.',
      x: { h: `<div class="ui c" style="align-items:stretch">${ln(55, 'd h')}<i class="ln" style="width:70%;margin-left:18%"></i><i class="ln" style="width:50%;margin-left:6%"></i><span class="b" style="align-self:center">Start</span></div>` },
      o: { h: `<div class="ui">${ln(55, 'd h')}${lines(70, 50)}<span class="b" style="align-self:flex-start">Start</span><i class="guide" style="position:absolute;left:11px;top:12px;width:2px;height:0;background:var(--no);transition:height 1s"></i></div>`,
           s: [[500, '.guide', { height: '146px' }]] },
    },
    {
      t: 'Room to breathe',
      r: 'Pad cards with at least 16px so text never touches the edge.',
      x: { h: `<div class="ui"><div class="card-u" style="padding:2px">${ln(60, 'd h')}<div style="height:6px"></div>${lines(95, 80)}</div></div>` },
      o: { h: `<div class="ui"><div class="card-u pd" style="padding:2px;transition:padding .8s;display:flex;flex-direction:column;gap:6px">${ln(60, 'd h')}${lines(95, 80)}</div></div>`,
           s: [[600, '.pd', { padding: '16px' }]] },
    },
    {
      t: 'Nested corners',
      r: 'Inner radius equals outer radius minus the padding between them.',
      x: { h: `<div class="ui c"><div style="border-radius:20px;padding:10px;background:var(--u-bar);width:70%"><div style="height:70px;border-radius:20px;background:var(--u-bg)"></div></div><span class="hint">20 inside 20</span></div>` },
      o: { h: `<div class="ui c"><div class="ou" style="border-radius:20px;padding:10px;background:var(--u-bar);width:70%;transition:padding .7s"><div class="iu" style="height:70px;border-radius:10px;background:var(--u-bg);transition:border-radius .7s"></div></div><span class="hint t">20 − 10 = 10</span></div>`,
           s: [[900, '.ou', { padding: '4px' }], [900, '.iu', { borderRadius: '16px' }], [900, '.t', '=20 − 4 = 16'], [2400, '.ou', { padding: '14px' }], [2400, '.iu', { borderRadius: '6px' }], [2400, '.t', '=20 − 14 = 6']], L: 3800 },
    },
  ],
},
/* ───────────────────────── BUTTONS ───────────────────────── */
{
  id: 'buttons', name: 'Buttons',
  intro: 'A button is a promise. Make it easy to find, easy to hit and honest about what happens next.',
  rules: [
    {
      t: 'One main action',
      r: 'Give each view one filled primary button. Make the rest quieter.',
      x: { h: `<div class="ui c"><span class="b a1">Save</span><span class="b a2" style="background:#0f9d63">Share</span><span class="b a3" style="background:#e5372b">Export</span>${F}</div>`,
           s: [[300, '.f', { left: '50%', top: '22%' }], [900, '.f', { left: '50%', top: '78%' }], [1500, '.f', { left: '50%', top: '50%' }], [2100, '.f', { left: '50%', top: '22%' }], ...away(2900)] },
      o: { h: `<div class="ui c"><span class="b a1">Save</span><span class="b g">Share</span><span class="b t">Export</span>${F}</div>`,
           s: [...tap(300, '50%', '27%', '.a1'), ...away(1800)], L: 3000 },
    },
    {
      t: 'Big enough to hit',
      r: 'Make buttons at least 44px tall, with the whole area clickable.',
      x: { h: `<div class="ui c"><span class="b sm s1">Continue</span>${F}</div>`,
           s: [...tap(300, '64%', '58%'), [920, '.s1', 'shake'], [1500, '.s1', '-shake'], ...away(1900)] },
      o: { h: `<div class="ui c"><span class="b s1" style="height:44px;padding:0 26px;font-size:15px">Continue</span>${F}</div>`,
           s: [...tap(300, '60%', '56%', '.s1'), ...away(1700)] },
    },
    {
      t: 'Say what happens',
      r: 'Use a verb and a noun, like "Save draft", not "OK" or "Submit".',
      x: { h: `<div class="ui"><span class="lb">Your post</span>${lines(90, 70)}<div class="row" style="justify-content:flex-end"><span class="b g">Cancel</span><span class="b">OK</span></div></div>` },
      o: { h: `<div class="ui"><span class="lb">Your post</span>${lines(90, 70)}<div class="row" style="justify-content:flex-end"><span class="b g">Save draft</span><span class="b p1">Publish post</span></div>${F}<div class="toast">Post published</div></div>`,
           s: [...tap(400, '80%', '76%', '.p1'), [1100, '.toast', 'on'], ...away(1300)] },
    },
    {
      t: 'Show it working',
      r: 'Show progress inside the button and lock it while it works.',
      x: { h: `<div class="ui c"><span class="b p1">Pay $49</span><span class="hint n">&nbsp;</span>${F}</div>`,
           s: [...tap(300, '50%', '46%', '.p1'), ...tap(1100, '52%', '46%', '.p1'), ...tap(1800, '49%', '47%', '.p1'), [2200, '.n', '=Charged 3 times'], [2200, '.n', 'err-t'], ...away(2400)], L: 4000 },
      o: { h: `<div class="ui c"><span class="b p1" style="min-width:110px"><i class="sp"></i><span class="tx">Pay $49</span></span><span class="hint n">&nbsp;</span>${F}</div>`,
           s: [...tap(300, '50%', '46%', '.p1'), [1000, '.sp', 'on'], [1000, '.tx', '=Paying…'], [1000, '.p1', { opacity: .8 }], ...away(1200), [2500, '.sp', '-on'], [2500, '.tx', '=✓ Paid'], [2500, '.p1', { opacity: 1, background: '#0f9d63' }]], L: 4000 },
    },
    {
      t: 'Explain disabled',
      r: 'If a button is disabled, say what unlocks it.',
      x: { h: `<div class="ui"><span class="lb">Email</span><div class="in"></div><span class="b x d1" style="align-self:flex-start">Create account</span>${F}</div>`,
           s: [...tap(400, '30%', '73%'), [1020, '.d1', 'shake'], ...tap(1500, '32%', '73%'), [2120, '.d1', '-shake'], ...away(2600)] },
      o: { h: `<div class="ui"><span class="lb">Email</span><div class="in e"></div><span class="b x d1" style="align-self:flex-start">Create account</span><span class="hint h1">Add your email to continue</span></div>`,
           s: [[900, '.e', 'foc'], [1000, '.e', '~sam@mail.com'], [2000, '.d1', '-x'], [2000, '.e', '-foc'], [2000, '.h1', 'gone']], L: 4000 },
    },
    {
      t: 'Keep Delete apart',
      r: 'Keep destructive actions away from the main one, and make them look different.',
      x: { h: `<div class="ui"><div class="card-u it" style="transition:.4s">${ln(60, 'd')}<div style="height:6px"></div>${ln(80)}</div><div class="row" style="justify-content:flex-end;gap:4px"><span class="b dl">Delete</span><span class="b">Save</span></div>${F}</div>`,
           s: [[300, '.f', { left: '88%', top: '76%' }], [900, '.f', { left: '62%', top: '76%' }], [1500, '.f', 'pr'], [1500, '.dl', 'pr'], [1700, '.f', '-pr'], [1700, '.dl', '-pr'], [1800, '.it', { opacity: 0, transform: 'scale(.9)' }], ...away(2300)] },
      o: { h: `<div class="ui"><div class="card-u">${ln(60, 'd')}<div style="height:6px"></div>${ln(80)}</div><div class="row" style="justify-content:space-between"><span class="b t" style="color:var(--no)">Delete</span><span class="b sv">Save</span></div>${F}<div class="toast">Saved</div></div>`,
           s: [...tap(300, '84%', '76%', '.sv'), [1000, '.toast', 'on'], ...away(1300)] },
    },
  ],
},
/* ───────────────────────── FORMS ───────────────────────── */
{
  id: 'forms', name: 'Forms',
  intro: 'Every field is a question. Ask fewer, ask clearly, and help people fix mistakes in place.',
  rules: [
    {
      t: 'One column',
      r: 'Stack fields in one column so the eye moves straight down.',
      x: { h: `<div class="ui"><div class="row"><div class="in" style="flex:1"></div><div class="in" style="flex:1"></div></div><div class="row"><div class="in" style="flex:1"></div><div class="in" style="flex:1"></div></div><div class="row"><div class="in" style="flex:1"></div><div class="in" style="flex:1"></div></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:12px;width:calc(100% - 24px);height:calc(100% - 24px)"><path class="pt" d="M25 22 L75 22 L25 50 L75 50 L25 78 L75 78" fill="none" stroke="#e5372b" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="400" stroke-dashoffset="400" style="transition:stroke-dashoffset 2s"/></svg></div>`,
           s: [[300, '.pt', { strokeDashoffset: 0 }]] },
      o: { h: `<div class="ui">${'<div class="in"></div>'.repeat(4)}<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:12px;width:calc(100% - 24px);height:calc(100% - 24px)"><path class="pt" d="M50 10 L50 90" fill="none" stroke="#0f9d63" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="200" stroke-dashoffset="200" style="transition:stroke-dashoffset 1s"/></svg></div>`,
           s: [[300, '.pt', { strokeDashoffset: 0 }]] },
    },
    {
      t: 'Labels that stay',
      r: 'Keep a visible label above the field. Placeholder text vanishes once people type.',
      x: { h: `<div class="ui"><div class="in i1"><span class="ph">Card holder name</span></div><div class="in"><span class="ph">Billing ZIP</span></div><div class="pop q" style="right:10px;top:12px">Wait, what was this?</div></div>`,
           s: [[600, '.i1', 'foc'], [600, '.i1', '=' ], [700, '.i1', '~Sam Rivera'], [2000, '.q', 'on']] },
      o: { h: `<div class="ui" style="gap:4px"><span class="lb">Card holder name</span><div class="in i1"></div><span class="lb" style="margin-top:6px">Billing ZIP</span><div class="in"></div></div>`,
           s: [[600, '.i1', 'foc'], [700, '.i1', '~Sam Rivera']] },
    },
    {
      t: 'Size to the answer',
      r: 'Make a field as wide as the answer it expects.',
      x: { h: `<div class="ui" style="gap:4px"><span class="lb">ZIP code</span><div class="in z"></div><span class="lb" style="margin-top:6px">CVC</span><div class="in"></div></div>`,
           s: [[600, '.z', '~94110']] },
      o: { h: `<div class="ui" style="gap:4px"><span class="lb">ZIP code</span><div class="in z" style="width:40%"></div><span class="lb" style="margin-top:6px">CVC</span><div class="in" style="width:24%"></div></div>`,
           s: [[600, '.z', '~94110']] },
    },
    {
      t: 'Fixable errors',
      r: 'Show the error next to the field and say how to fix it.',
      x: { h: `<div class="ui"><div class="ban hide" style="background:var(--no);color:#fff;border-radius:6px;padding:4px 8px;font-size:13px">Error 422: invalid input</div><span class="lb">Password</span><div class="in p">••••</div><span class="b" style="align-self:flex-start">Sign up</span></div>`,
           s: [[900, '.ban', '-hide']] },
      o: { h: `<div class="ui" style="gap:5px"><span class="lb">Password</span><div class="in p">••••</div><span class="err-t e hide">Use 8 or more characters</span><span class="b" style="align-self:flex-start">Sign up</span></div>`,
           s: [[900, '.p', 'err'], [900, '.e', '-hide'], [2000, '.p', '-err'], [2000, '.p', 'foc'], [2100, '.p', '=••••••••'], [2200, '.e', '=✓ Looks good'], [2200, '.e', { color: '#0f9d63' }]], L: 4000 },
    },
    {
      t: 'Mark the optional',
      r: 'Mark the few optional fields instead of starring every required one.',
      x: { h: `<div class="ui" style="gap:3px">${['Name *', 'Email *', 'Company *', 'Phone'].map(n => `<span class="lb">${n}</span><div class="in" style="height:20px"></div>`).join('')}</div>` },
      o: { h: `<div class="ui" style="gap:3px">${['Name', 'Email', 'Company', 'Phone <span class="hint">(optional)</span>'].map(n => `<span class="lb">${n}</span><div class="in" style="height:20px"></div>`).join('')}</div>` },
    },
    {
      t: 'Show the password',
      r: 'Use one password field with a Show button, not a second "confirm" field.',
      x: { h: `<div class="ui" style="gap:4px"><span class="lb">Password</span><div class="in a">••••••••</div><span class="lb">Confirm password</span><div class="in b2"></div><span class="err-t m hide">Passwords don't match</span></div>`,
           s: [[600, '.b2', 'foc'], [700, '.b2', '~•••••••'], [1600, '.b2', 'err'], [1600, '.m', '-hide']] },
      o: { h: `<div class="ui" style="gap:4px"><span class="lb">Password</span><div class="in" style="justify-content:space-between"><span class="v">••••••••</span><span class="b t sh">Show</span></div>${F}</div>`,
           s: [...tap(400, '84%', '55%', '.sh'), [1020, '.v', '=sunny-dog7'], [1020, '.sh', '=Hide'], ...away(1400)] },
    },
  ],
},
/* ───────────────────────── COLOR ───────────────────────── */
{
  id: 'color', name: 'Color',
  intro: 'Color is a signal. Spend it on meaning, check it for contrast, and never let it work alone.',
  rules: [
    {
      t: 'One accent for actions',
      r: 'Save your accent color for things people can click.',
      x: { h: `<div class="ui c"><div class="row"><span class="tg" style="background:#ffd400">New</span><span class="tg" style="background:#ff7ad9">Hot</span><span class="tg" style="background:#5ee3c1">Top</span></div>${ln(70, 'd h')}<div class="row"><span class="b" style="background:#ff8a00">Buy</span><span class="b" style="background:#9b51e0">Save</span></div><i class="eye" style="position:absolute;width:14px;height:14px;border-radius:50%;background:var(--no);left:20%;top:30%;transition:.4s"></i></div>`,
           s: [[400, '.eye', { left: '70%', top: '30%' }], [900, '.eye', { left: '30%', top: '70%' }], [1400, '.eye', { left: '62%', top: '68%' }], [1900, '.eye', { left: '44%', top: '30%' }], [2400, '.eye', { left: '30%', top: '68%' }]], L: 3000 },
      o: { h: `<div class="ui c"><div class="row"><span class="tg" style="background:var(--u-bar)">New</span><span class="tg" style="background:var(--u-bar)">Hot</span></div>${ln(70, 'd h')}<div class="row"><span class="b">Buy</span><span class="b g" style="color:var(--u-ink);box-shadow:inset 0 0 0 1.5px var(--u-bd)">Save</span></div><i class="eye" style="position:absolute;width:14px;height:14px;border-radius:50%;background:#0f9d63;left:20%;top:30%;transition:.6s"></i></div>`,
           s: [[400, '.eye', { left: '38%', top: '68%' }]], L: 3000 },
    },
    {
      t: 'Never color alone',
      r: 'Pair color with an icon or words, so the meaning survives without it.',
      x: { h: `<div class="ui w" style="transition:filter .6s"><span class="lb">Email</span><div class="in" style="border-color:#e5372b">sam@mail</div><span class="lb">Name</span><div class="in" style="border-color:#0f9d63">Sam</div><span class="hint m">&nbsp;</span></div>`,
           s: [[1200, '.w', { filter: 'grayscale(1)' }], [1200, '.m', '=Seen without color: which is wrong?']], L: 3600 },
      o: { h: `<div class="ui w" style="transition:filter .6s;gap:5px"><span class="lb">Email</span><div class="in" style="border-color:#e5372b">sam@mail</div><span class="err-t">⚠ Add the end, like .com</span><span class="lb">Name</span><div class="in" style="border-color:#0f9d63;justify-content:space-between">Sam <span class="chk">✓</span></div></div>`,
           s: [[1200, '.w', { filter: 'grayscale(1)' }]], L: 3600 },
    },
    {
      t: 'Check contrast',
      r: 'Body text needs 4.5:1 against its background. Large text needs 3:1.',
      x: { h: `<div class="ui c" style="background:#fff;color:#bbb"><span class="b" style="background:#ffd400;color:#fff">Get started</span><span style="font-size:13px">Light gray on white</span><span class="tg" style="background:#fff0f0;color:#e5372b;border:1px solid">1.6:1 and 1.9:1</span></div>` },
      o: { h: `<div class="ui c" style="background:#fff;color:#2b2d35"><span class="b" style="background:#ffd400;color:#121318">Get started</span><span style="font-size:13px">Dark gray on white</span><span class="tg" style="background:#ecf8f1;color:#0f7a4c;border:1px solid">13:1 and 13.6:1</span></div>` },
    },
    {
      t: 'One color, one meaning',
      r: 'If red means danger, don\'t also use it for sales and badges.',
      x: { h: `<div class="ui"><div class="row"><span class="tg" style="background:#e5372b;color:#fff">SALE</span><span class="tg" style="background:#e5372b;color:#fff">NEW</span></div>${ln(80, 'd')}<div class="row"><span class="b red">Add to cart</span><span class="b red">Delete</span></div></div>` },
      o: { h: `<div class="ui"><div class="row"><span class="tg" style="background:#ffd400;color:#121318">Sale</span><span class="tg" style="background:var(--u-bar)">New</span></div>${ln(80, 'd')}<div class="row"><span class="b">Add to cart</span><span class="b t" style="color:var(--no)">Delete</span></div></div>` },
    },
    {
      t: 'Tints for big areas',
      r: 'Use soft tints for large surfaces and strong color for small accents.',
      x: { h: `<div class="ui" style="background:#3b4cff;color:#fff"><span class="lb" style="font-size:15px">Welcome back</span>${'<i class="ln" style="width:80%;background:#9aa3ff"></i>'.repeat(2)}<span class="b" style="background:#ff2d8a;align-self:flex-start">Open</span></div>` },
      o: { h: `<div class="ui" style="background:light-dark(#eef0ff,#23264a)"><span class="lb" style="font-size:15px">Welcome back</span>${lines(80, 80)}<span class="b" style="align-self:flex-start">Open</span></div>` },
    },
    {
      t: 'Dark mode isn\'t inverted',
      r: 'In dark mode use dark gray, raise surfaces with lighter shades and soften saturated colors.',
      x: { h: `<div class="ui" style="background:#000;color:#fff"><div style="border:1px solid #fff;padding:8px;border-radius:8px;display:flex;flex-direction:column;gap:6px"><span class="lb">Plans</span><i class="ln" style="width:70%;background:#fff"></i><span class="b" style="background:#0000ff;align-self:flex-start">Upgrade</span></div></div>` },
      o: { h: `<div class="ui" style="background:#18191e;color:#e8e9ee"><div style="background:#26282f;padding:8px;border-radius:8px;display:flex;flex-direction:column;gap:6px"><span class="lb">Plans</span><i class="ln" style="width:70%;background:#4a4d59"></i><span class="b" style="background:#8c96ff;color:#14162b;align-self:flex-start">Upgrade</span></div></div>` },
    },
  ],
},
/* ───────────────────────── TYPOGRAPHY ───────────────────────── */
{
  id: 'type', name: 'Typography',
  intro: 'Most of an interface is words. Set them so reading takes no effort at all.',
  rules: [
    {
      t: 'Comfortable line length',
      r: 'Keep body text around 45 to 75 characters a line.',
      x: { h: `<div class="ui" style="gap:3px;padding:12px 6px">${'<i class="ln" style="width:100%"></i>'.repeat(4)}<i class="eye" style="position:absolute;width:10px;height:10px;border-radius:50%;background:var(--no);left:6px;top:73px;transition:left 1.4s linear,top .3s"></i></div>`,
           s: [[300, '.eye', { left: '95%' }], [1800, '.eye', { left: '6px', top: '83px' }], [2200, '.eye', { left: '30%' }], [2400, '.eye', 'blink']], L: 3600 },
      o: { h: `<div class="ui" style="gap:5px;padding-inline:20%">${'<i class="ln" style="width:100%"></i>'.repeat(5)}<i class="eye" style="position:absolute;width:10px;height:10px;border-radius:50%;background:#0f9d63;left:20%;top:60px;transition:left .7s linear,top .2s"></i></div>`,
           s: [[300, '.eye', { left: '78%' }], [1000, '.eye', { left: '20%', top: '72px' }], [1200, '.eye', { left: '78%' }], [1900, '.eye', { left: '20%', top: '84px' }], [2100, '.eye', { left: '78%' }]], L: 3200 },
    },
    {
      t: 'Generous line height',
      r: 'Give body text a line height of 1.4 to 1.6.',
      x: { h: `<div class="ui"><p style="margin:0;line-height:1;font-size:13px">Small changes to spacing make long passages far easier to read and to scan quickly.</p></div>` },
      o: { h: `<div class="ui"><p class="p" style="margin:0;line-height:1;font-size:13px;transition:line-height .8s">Small changes to spacing make long passages far easier to read and to scan quickly.</p></div>`,
           s: [[600, '.p', { lineHeight: 1.55 }]] },
    },
    {
      t: 'Clear hierarchy',
      r: 'Make each level obvious through size and weight.',
      x: { h: `<div class="ui" style="font-size:13px"><span>Account settings</span><span>Notifications</span><span>Choose how we reach you about orders.</span></div>` },
      o: { h: `<div class="ui"><span class="a" style="font:800 13px 'DM Sans',sans-serif;transition:font-size .6s">Account settings</span><span class="lb">Notifications</span><span class="hint">Choose how we reach you about orders.</span></div>`,
           s: [[500, '.a', { fontSize: '20px' }]] },
    },
    {
      t: 'Two typefaces at most',
      r: 'Use one or two families and get variety from weight and size.',
      x: { h: `<div class="ui"><span style="font:700 17px fantasy">Big summer</span><span style="font:italic 14px Georgia,serif">Up to half off</span><span style="font:13px 'Comic Sans MS',cursive">Free returns</span><span style="font:13px monospace">Code: SUN50</span></div>` },
      o: { h: `<div class="ui"><span style="font:800 18px 'DM Sans',sans-serif">Big summer</span><span style="font:600 14px 'DM Sans',sans-serif">Up to half off</span><span style="font:400 13px 'DM Sans',sans-serif">Free returns</span><span style="font:600 13px 'DM Sans',sans-serif;color:var(--u-acc)">Code SUN50</span></div>` },
    },
    {
      t: 'Easy on the caps',
      r: 'Keep all caps for short labels. Sentences read faster in sentence case.',
      x: { h: `<div class="ui"><p style="margin:0;text-transform:uppercase;font-size:13px;letter-spacing:.02em">Your order has shipped and should arrive in three to five days.</p></div>` },
      o: { h: `<div class="ui"><span class="tg" style="align-self:flex-start;background:var(--u-bar);text-transform:uppercase;letter-spacing:.08em">Shipped</span><p style="margin:0;font-size:13px">Your order has shipped and should arrive in three to five days.</p></div>` },
    },
    {
      t: 'Left-align long text',
      r: 'Left-align paragraphs. Centered or justified text makes the eye hunt for each line.',
      x: { h: `<div class="ui" style="text-align:justify"><p style="margin:0;font-size:13px;text-align:center">We ship to most countries. Returns are free within thirty days of delivery for any reason.</p></div>` },
      o: { h: `<div class="ui"><p style="margin:0;font-size:13px">We ship to most countries. Returns are free within thirty days of delivery for any reason.</p></div>` },
    },
  ],
},
/* ───────────────────────── MOBILE ───────────────────────── */
{
  id: 'mobile', name: 'Mobile & touch',
  intro: 'Fingers are big, thumbs are lazy and screens are small. Design for the hand that holds the phone.',
  rules: [
    {
      t: 'Space your targets',
      r: 'Keep at least 8px between tap targets so a thumb hits only one.',
      x: { h: `<div class="ui c"><div class="row" style="gap:1px"><span class="b sm a">Like</span><span class="b sm b2">Reply</span><span class="b sm red c2">Report</span></div>${F}</div>`,
           s: [...tap(400, '50%', '50%'), [1020, '.b2', 'pr'], [1020, '.c2', 'pr'], [1250, '.c2', '-pr'], [1250, '.b2', '-pr'], [1300, '.c2', '=Reported!'], ...away(1700)] },
      o: { h: `<div class="ui c"><div class="row" style="gap:12px"><span class="b g">Like</span><span class="b b2">Reply</span></div><span class="b t" style="color:var(--no)">Report</span>${F}</div>`,
           s: [...tap(400, '58%', '40%', '.b2'), ...away(1500)] },
    },
    {
      t: 'Thumb zone',
      r: 'Put the main action at the bottom, where the thumb already rests.',
      x: { h: `<div class="phone"><div style="padding:6px"><span class="b" style="height:22px;width:100%;font-size:13px">Book</span></div></div><i class="th" style="position:absolute;width:34px;height:60px;border-radius:18px;background:#e8b08c;left:62%;top:80%;transition:top .9s,left .9s;transform:rotate(-20deg)"></i>`,
           s: [[500, '.th', { top: '6%', left: '52%' }], [1600, '.th', 'wig']], L: 3600 },
      o: { h: `<div class="phone"><div style="padding:6px;position:absolute;bottom:34px;left:0;right:0"><span class="b" style="height:22px;width:100%;font-size:13px">Book</span></div></div><i class="th" style="position:absolute;width:34px;height:60px;border-radius:18px;background:#e8b08c;left:62%;top:80%;transition:top .6s,left .6s;transform:rotate(-20deg)"></i>`,
           s: [[500, '.th', { top: '58%', left: '56%' }]], L: 3000 },
    },
    {
      t: 'No surprise zoom',
      r: 'Set input text to 16px or more so phones don\'t zoom in on focus.',
      x: { h: `<div class="ui z" style="transition:transform .5s;transform-origin:30% 45%"><span class="lb">Search</span><div class="in s" style="font-size:12px"></div>${ln(70)}${ln(50)}</div>`,
           s: [[600, '.s', 'foc'], [800, '.z', { transform: 'scale(1.8)' }], [1000, '.s', '~boots']] },
      o: { h: `<div class="ui"><span class="lb">Search</span><div class="in s" style="font-size:16px;height:36px"></div>${ln(70)}${ln(50)}</div>`,
           s: [[600, '.s', 'foc'], [800, '.s', '~boots']] },
    },
    {
      t: 'The right keyboard',
      r: 'Show the keyboard that fits: numbers for codes, email for email.',
      x: { h: `<div class="ui top"><span class="lb">Verification code</span><div class="in s"></div></div><div class="kb" style="grid-template-columns:repeat(10,1fr)">${'qwertyuiopasdfghjklzxcvbnm,.!?'.split('').map(k => `<i>${k}</i>`).join('')}</div>`,
           s: [[500, '.s', 'foc'], [600, '.kb', 'on']] },
      o: { h: `<div class="ui top"><span class="lb">Verification code</span><div class="in s"></div></div><div class="kb" style="grid-template-columns:repeat(3,1fr)">${'123456789 0⌫'.split('').map(k => `<i style="height:12px">${k}</i>`).join('')}</div>`,
           s: [[500, '.s', 'foc'], [600, '.kb', 'on'], [1100, '.s', '~482 913']] },
    },
    {
      t: 'Nothing behind hover',
      r: 'Touch screens can\'t hover, so keep key actions visible.',
      x: { h: `<div class="ui">${[1, 2, 3].map(i => `<div class="row card-u" style="padding:6px"><i class="av"></i>${ln(50)}</div>`).join('')}${F}<div class="pop q" style="right:8px;top:8px">How do I delete this?</div></div>`,
           s: [...tap(400, '60%', '50%'), ...tap(1100, '80%', '50%'), [1800, '.q', 'on'], ...away(2000)] },
      o: { h: `<div class="ui">${[1, 2, 3].map(i => `<div class="row card-u" style="padding:6px;justify-content:space-between"><i class="av"></i>${ln(40)}<span class="b t m${i}" style="height:20px;font-size:16px">⋯</span></div>`).join('')}${F}</div>`,
           s: [...tap(400, '88%', '50%', '.m2'), ...away(1300)] },
    },
    {
      t: 'Bottom sheets',
      r: 'On phones, slide choices up from the bottom instead of a tiny centered popup.',
      x: { h: `<div class="ui c">${ln(80)}${ln(60)}</div><div class="dim"></div><div class="modal" style="width:60%;font-size:13px;padding:6px"><b>Share to</b><div class="row" style="gap:2px;font-size:13px"><u>Mail</u><u>Copy</u><u>More</u></div></div>${F}`,
           s: [[400, '.dim', 'on'], [400, '.modal', 'on'], ...tap(1000, '45%', '56%'), ...tap(1600, '58%', '58%'), ...away(2300)] },
      o: { h: `<div class="ui c">${ln(80)}${ln(60)}</div><div class="dim"></div><div class="sheet-u"><b>Share to</b>${['Mail', 'Copy link', 'More'].map(x => `<div class="in" style="height:30px;border:0;background:var(--bg)">${x}</div>`).join('')}</div>`,
           s: [[400, '.dim', 'on'], [400, '.sheet-u', 'on']] },
    },
  ],
},
/* ───────────────────────── NAVIGATION ───────────────────────── */
{
  id: 'nav', name: 'Navigation',
  intro: 'People should always know where they are, where they can go and how to get back.',
  rules: [
    {
      t: 'Show where I am',
      r: 'Mark the current page clearly in the navigation.',
      x: { h: `<div class="ui top"><div class="row" style="justify-content:space-around;font-weight:600">${['Home', 'Shop', 'Help'].map(x => `<span>${x}</span>`).join('')}</div>${ln(60, 'd h')}${lines(90, 70)}<div class="pop on" style="right:8px;bottom:8px;top:auto">Which page is this?</div></div>` },
      o: { h: `<div class="ui top"><div class="row" style="justify-content:space-around;font-weight:600;position:relative"><span>Home</span><span style="color:var(--u-acc)">Shop</span><span>Help</span><i class="u" style="position:absolute;bottom:-4px;height:3px;width:24%;left:4%;background:var(--u-acc);border-radius:2px;transition:left .5s"></i></div>${ln(60, 'd h')}${lines(90, 70)}</div>`,
           s: [[600, '.u', { left: '38%' }]] },
    },
    {
      t: 'Three to five tabs',
      r: 'Keep a bottom tab bar to three to five destinations.',
      x: { h: `<div class="ui">${lines(80, 60, 70)}</div><div class="row" style="position:absolute;left:0;right:0;bottom:0;border-top:1px solid var(--u-bd);justify-content:space-around;padding:8px 2px;font-size:13px">${'⌂☆♡✉⚙☰◎'.split('').map(x => `<span>${x}</span>`).join('')}</div>` },
      o: { h: `<div class="ui">${lines(80, 60, 70)}</div><div class="row" style="position:absolute;left:0;right:0;bottom:0;border-top:1px solid var(--u-bd);justify-content:space-around;padding:6px 2px">${[['⌂', 'Home'], ['⌕', 'Search'], ['♡', 'Saved'], ['◎', 'You']].map(([i, t], k) => `<span style="display:grid;place-items:center;font-size:13px;line-height:1.1${k == 0 ? ';color:var(--u-acc)' : ''}"><b>${i}</b>${t}</span>`).join('')}</div>` },
    },
    {
      t: 'Label your icons',
      r: 'Pair navigation icons with words. Few icons are understood on their own.',
      x: { h: `<div class="ui c"><div class="row" style="gap:18px;font-size:20px"><span>⧉</span><span class="q">⟲</span><span>⚑</span></div>${F}<div class="pop p" style="left:20%;top:16px">Copy? Sync? Undo?</div></div>`,
           s: [...tap(400, '50%', '50%'), [1100, '.p', 'on'], ...away(1400)] },
      o: { h: `<div class="ui c"><div class="row" style="gap:12px">${[['⧉', 'Duplicate'], ['⟲', 'Undo'], ['⚑', 'Report']].map(([i, t]) => `<span style="display:grid;place-items:center;font-size:13px"><b style="font-size:20px">${i}</b>${t}</span>`).join('')}</div></div>` },
    },
    {
      t: 'A way back',
      r: 'In deep hierarchies, show breadcrumbs so people can jump up a level.',
      x: { h: `<div class="ui top"><span class="lb t">Shop</span><div class="pg" style="display:flex;flex-direction:column;gap:6px;transition:.4s">${lines(90, 70, 80)}</div></div>`,
           s: [[800, '.t', '=Boots'], [800, '.pg', { opacity: .4 }], [1100, '.pg', { opacity: 1 }], [1800, '.t', '=Trail boots, size 9'], [1800, '.pg', { opacity: .4 }], [2100, '.pg', { opacity: 1 }]], L: 3600 },
      o: { h: `<div class="ui top"><span class="hint bc">Shop</span><span class="lb t">Shop</span><div class="pg" style="display:flex;flex-direction:column;gap:6px">${lines(90, 70, 80)}</div></div>`,
           s: [[800, '.t', '=Boots'], [800, '.bc', '=Shop › Boots'], [1800, '.t', '=Trail boots, size 9'], [1800, '.bc', '=Shop › Boots › Trail']], L: 3600 },
    },
    {
      t: 'Visible on desktop',
      r: 'On wide screens, show the main links instead of hiding them in a menu.',
      x: { h: `<div class="ui top"><div class="row" style="justify-content:space-between"><b>Acme</b><span style="font-size:18px">☰</span></div><div style="flex:1;background:var(--u-bar);border-radius:8px;opacity:.5"></div></div>` },
      o: { h: `<div class="ui top"><div class="row" style="justify-content:space-between;font-size:13px"><b>Acme</b><span>Products</span><span>Pricing</span><span>Docs</span></div><div style="flex:1;background:var(--u-bar);border-radius:8px;opacity:.5"></div></div>` },
    },
    {
      t: 'Search in plain sight',
      r: 'If people come to find things, show a search field, not just an icon.',
      x: { h: `<div class="ui top"><div class="row" style="justify-content:space-between"><b>Recipes</b><span style="font-size:15px">⌕</span></div>${lines(90, 70, 80, 60)}</div>` },
      o: { h: `<div class="ui top"><b>Recipes</b><div class="in s"><span class="ph">⌕&nbsp;</span></div><div class="res" style="display:flex;flex-direction:column;gap:6px">${lines(90, 70, 80)}</div></div>`,
           s: [[500, '.s', 'foc'], [600, '.s', '~⌕ lemon tart']] },
    },
  ],
},
/* ───────────────────────── STATES ───────────────────────── */
{
  id: 'states', name: 'Feedback & states',
  intro: 'Empty, loading, done, broken. The in-between screens are where trust is won or lost.',
  rules: [
    {
      t: 'Empty states lead somewhere',
      r: 'Turn an empty screen into the first step, with one clear action.',
      x: { h: `<div class="ui c"><span class="hint">No data</span></div>` },
      o: { h: `<div class="ui c"><svg width="54" height="40" viewBox="0 0 54 40" class="bob"><rect x="4" y="8" width="46" height="30" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 16h46" stroke="currentColor" stroke-width="2"/><circle cx="27" cy="27" r="5" fill="#3b4cff"/></svg><b>No projects yet</b><span class="b">New project</span></div>` },
    },
    {
      t: 'Errors that help',
      r: 'Say what went wrong and what to do next, in plain words.',
      x: { h: `<div class="ui c"><span style="font-size:22px">⚠</span><b>Error 500</b><span class="hint">ERR_UPSTREAM_TIMEOUT</span></div>` },
      o: { h: `<div class="ui c"><b>We couldn't save your changes</b><span class="hint">Your connection dropped. Nothing was lost.</span><span class="b t2">Try again</span>${F}<div class="toast">Saved</div></div>`,
           s: [...tap(500, '50%', '74%', '.t2'), [1200, '.toast', 'on'], ...away(1400)] },
    },
    {
      t: 'Skeletons, not spinners',
      r: 'While content loads, show its shape so nothing jumps around.',
      x: { h: `<div class="ui c"><i class="sp on l" style="border-color:var(--u-bar);border-top-color:var(--u-acc);width:22px;height:22px"></i><div class="ct hide" style="width:100%;display:flex;flex-direction:column;gap:6px"><div class="row"><i class="av"></i>${ln(50, 'd')}</div>${lines(90, 70)}</div></div>`,
           s: [[1600, '.l', 'hide'], [1600, '.ct', '-hide']], L: 3400 },
      o: { h: `<div class="ui"><div class="row"><i class="av sk"></i><i class="ln sk d1" style="width:50%"></i></div><i class="ln sk" style="width:90%"></i><i class="ln sk" style="width:70%"></i></div>`,
           s: [[1600, '.sk', '-sk'], [1600, '.av', { background: '#ff9f6e' }], [1600, '.d1', 'd']], L: 3400 },
    },
    {
      t: 'Confirm success',
      r: 'Tell people an action worked, right where they made it.',
      x: { h: `<div class="ui"><span class="lb">Display name</span><div class="in">Sam R.</div><span class="b s" style="align-self:flex-start">Save</span>${F}<div class="pop q" style="right:8px;top:10px">Did that work?</div></div>`,
           s: [...tap(400, '22%', '68%', '.s'), [1500, '.q', 'on'], ...away(1500)] },
      o: { h: `<div class="ui"><span class="lb">Display name</span><div class="in">Sam R.</div><div class="row"><span class="b s">Save</span><span class="chk ok gone" style="transition:.3s">✓ Saved</span></div>${F}</div>`,
           s: [...tap(400, '22%', '68%', '.s'), [1050, '.ok', '-gone'], ...away(1300)] },
    },
    {
      t: 'Undo beats "Are you sure?"',
      r: 'For reversible actions, act at once and offer Undo.',
      x: { h: `<div class="ui">${[1, 2, 3].map(i => `<div class="row card-u" style="padding:6px">${ln(60)}</div>`).join('')}</div><div class="dim"></div><div class="modal"><b>Are you sure?</b><span class="hint">This will archive the item.</span><div class="row" style="justify-content:flex-end"><span class="b g">No</span><span class="b">Yes</span></div></div>`,
           s: [[500, '.dim', 'on'], [500, '.modal', 'on']] },
      o: { h: `<div class="ui">${[1, 2, 3].map(i => `<div class="row card-u r${i}" style="padding:6px;transition:.4s">${ln(60)}</div>`).join('')}</div><div class="toast">Archived <u>Undo</u></div>`,
           s: [[500, '.r2', { opacity: 0, transform: 'translateX(40%)' }], [900, '.r2', 'hide'], [900, '.toast', 'on']] },
    },
    {
      t: 'Progress you can read',
      r: 'For anything over a few seconds, show progress and what\'s happening.',
      x: { h: `<div class="ui c"><i class="sp on" style="border-color:var(--u-bar);border-top-color:var(--u-acc);width:22px;height:22px"></i><span class="hint">Please wait…</span></div>`, L: 4000 },
      o: { h: `<div class="ui"><b class="t">Uploading 1 of 4</b><div style="height:8px;border-radius:4px;background:var(--u-bar)"><i class="pb" style="display:block;height:100%;width:5%;background:var(--u-acc);border-radius:4px;transition:width .8s"></i></div><span class="hint m">About 20 seconds left</span></div>`,
           s: [[400, '.pb', { width: '30%' }], [1200, '.t', '=Uploading 2 of 4'], [1400, '.pb', { width: '55%' }], [1400, '.m', '=About 12 seconds left'], [2200, '.t', '=Uploading 3 of 4'], [2400, '.pb', { width: '80%' }], [3000, '.t', '=Uploading 4 of 4'], [3200, '.pb', { width: '100%' }], [3200, '.m', '=Almost done']], L: 4200 },
    },
  ],
},
/* ───────────────────────── ACCESSIBILITY ───────────────────────── */
{
  id: 'a11y', name: 'Accessibility',
  intro: 'Up to one in four US adults has a disability (CDC). Designing for them makes products better for everyone.',
  rules: [
    {
      t: 'Keep focus visible',
      r: 'Never remove the focus outline. Keyboard users need to see where they are.',
      x: { h: `<div class="ui"><div class="in">Email</div><div class="in">Password</div><span class="b" style="align-self:flex-start">Log in</span><span class="hint">⇥ Tab pressed… where am I?</span></div>` },
      o: { h: `<div class="ui"><div class="in a">Email</div><div class="in b2">Password</div><span class="b c2" style="align-self:flex-start;transition:box-shadow .2s">Log in</span><span class="hint">⇥ Tab</span></div>`,
           s: [[300, '.a', 'foc'], [1100, '.a', '-foc'], [1100, '.b2', 'foc'], [1900, '.b2', '-foc'], [1900, '.c2', { boxShadow: '0 0 0 3px var(--u-bg),0 0 0 5px #3b4cff' }]], L: 3000 },
    },
    {
      t: 'Describe images',
      r: 'Write alt text that says what the image shows and why it\'s there.',
      x: { h: `<div class="ui"><div style="height:70px;border-radius:8px;background:linear-gradient(#7cc4ff,#cdeeff 60%,#7ed37a 60%)"></div><span class="hint"><b>Screen reader:</b> <span class="s"></span></span></div>`,
           s: [[500, '.s', '~"IMG underscore 0042 dot jpeg"']] },
      o: { h: `<div class="ui"><div style="height:70px;border-radius:8px;background:linear-gradient(#7cc4ff,#cdeeff 60%,#7ed37a 60%)"></div><span class="hint"><b>Screen reader:</b> <span class="s"></span></span></div>`,
           s: [[500, '.s', '~"Clear sky over the picnic field"']] },
    },
    {
      t: 'Links that make sense alone',
      r: 'Screen reader users jump between links. "Click here" tells them nothing.',
      x: { h: `<div class="ui"><span class="hint">Links on this page:</span>${['Click here', 'Click here', 'Read more'].map((t, i) => `<span class="k${i}" style="color:var(--u-acc);text-decoration:underline;transition:.2s">${t}</span>`).join('')}</div>`,
           s: [[400, '.k0', { background: 'rgb(59 76 255/.15)' }], [1000, '.k1', { background: 'rgb(59 76 255/.15)' }], [1600, '.k2', { background: 'rgb(59 76 255/.15)' }]] },
      o: { h: `<div class="ui"><span class="hint">Links on this page:</span>${['Download the 2026 price list', 'Compare plans', 'Read the refund policy'].map((t, i) => `<span class="k${i}" style="color:var(--u-acc);text-decoration:underline;transition:.2s">${t}</span>`).join('')}</div>`,
           s: [[400, '.k0', { background: 'rgb(59 76 255/.15)' }], [1000, '.k1', { background: 'rgb(59 76 255/.15)' }], [1600, '.k2', { background: 'rgb(59 76 255/.15)' }]] },
    },
    {
      t: 'Let text grow',
      r: 'Layouts must hold when people enlarge text to 200%.',
      x: { h: `<div class="ui"><div class="card-u z" style="height:62px;overflow:hidden;font-size:13px;transition:font-size .6s;white-space:nowrap">Delivery on Tuesday, 9 to 11 AM</div><span class="hint">Text size</span></div>`,
           s: [[700, '.z', { fontSize: '24px' }]] },
      o: { h: `<div class="ui"><div class="card-u z" style="font-size:13px;transition:font-size .6s">Delivery on Tuesday, 9 to 11 AM</div><span class="hint">Text size</span></div>`,
           s: [[700, '.z', { fontSize: '20px' }]] },
    },
    {
      t: 'Respect reduced motion',
      r: 'When someone asks their device for less motion, swap big moves for fades.',
      x: { h: `<div class="ui c"><span class="hint">Reduce motion: <b>On</b></span><div class="m" style="width:50px;height:50px;border-radius:12px;background:var(--u-acc);transition:transform .8s cubic-bezier(.5,-0.6,.5,1.6)"></div></div>`,
           s: [[300, '.m', { transform: 'translateX(60%) rotate(200deg) scale(1.3)' }], [1300, '.m', { transform: 'translateX(-60%) rotate(-160deg)' }], [2300, '.m', { transform: 'none' }]], L: 3200 },
      o: { h: `<div class="ui c"><span class="hint">Reduce motion: <b>On</b></span><div class="m" style="width:50px;height:50px;border-radius:12px;background:var(--u-acc);transition:opacity .6s"></div></div>`,
           s: [[300, '.m', { opacity: .3 }], [1300, '.m', { opacity: 1 }]], L: 3200 },
    },
    {
      t: 'Caption video',
      r: 'Add captions to video and transcripts to audio.',
      x: { h: `<div class="ui" style="background:#14151a;color:#fff;align-items:center"><span style="font-size:26px">▶</span><div class="row" style="gap:2px">${[8, 14, 6, 18, 10, 16, 7].map((h, i) => `<i class="bob" style="width:3px;height:${h}px;background:#fff;animation-delay:${i * .1}s"></i>`).join('')}</div></div>` },
      o: { h: `<div class="ui" style="background:#14151a;color:#fff;align-items:center"><span style="font-size:26px">▶</span><span class="cap" style="position:absolute;bottom:10px;left:10px;right:10px;background:rgb(0 0 0/.75);padding:3px 6px;border-radius:4px;font-size:13px;text-align:center"></span></div>`,
           s: [[300, '.cap', '~Welcome back, everyone.'], [2000, '.cap', '=Let\'s look at the numbers.']], L: 3400 },
    },
  ],
},
/* ───────────────────────── MOTION ───────────────────────── */
{
  id: 'motion', name: 'Motion',
  intro: 'Good motion is quick, purposeful and almost unnoticed. It explains where things came from and where they went.',
  rules: [
    {
      t: 'Quick transitions',
      r: 'Keep most UI transitions between 150 and 300ms.',
      x: { h: `<div class="ui top"><span class="b o" style="align-self:flex-start">Menu</span><div class="card-u m" style="transition:all 1.6s ease;opacity:0;transform:translateY(-10px)">${lines(80, 60, 70)}</div><span class="hint t" style="position:absolute;right:10px;top:16px">1600ms</span></div>`,
           s: [[400, '.m', { opacity: 1, transform: 'none' }]], L: 3200 },
      o: { h: `<div class="ui top"><span class="b o" style="align-self:flex-start">Menu</span><div class="card-u m" style="transition:all .2s ease-out;opacity:0;transform:translateY(-10px)">${lines(80, 60, 70)}</div><span class="hint t" style="position:absolute;right:10px;top:16px">200ms</span></div>`,
           s: [[400, '.m', { opacity: 1, transform: 'none' }]], L: 3200 },
    },
    {
      t: 'Natural easing',
      r: 'Ease out when things arrive and ease in when they leave. Linear looks robotic.',
      x: { h: `<div class="ui"><div style="height:2px;background:var(--u-bar)"></div><i class="d" style="position:absolute;left:12px;top:calc(50% - 12px);width:24px;height:24px;border-radius:50%;background:var(--no);transition:left 1s linear"></i><span class="hint" style="position:absolute;bottom:10px">linear</span></div>`,
           s: [[300, '.d', { left: 'calc(100% - 36px)' }]], L: 2400 },
      o: { h: `<div class="ui"><div style="height:2px;background:var(--u-bar)"></div><i class="d" style="position:absolute;left:12px;top:calc(50% - 12px);width:24px;height:24px;border-radius:50%;background:#0f9d63;transition:left 1s cubic-bezier(.16,1,.3,1)"></i><span class="hint" style="position:absolute;bottom:10px">ease out</span></div>`,
           s: [[300, '.d', { left: 'calc(100% - 36px)' }]], L: 2400 },
    },
    {
      t: 'Motion with a purpose',
      r: 'Animate to show cause and effect, not to decorate.',
      x: { h: `<div class="ui c"><div class="row"><span class="b wig">Buy</span><span class="bob" style="font-size:20px">★</span><span class="wig" style="font-size:20px">♥</span></div><span class="hint bob">Everything moves, nothing explains</span></div>` },
      o: { h: `<div class="ui top"><div class="row" style="justify-content:space-between"><b>Shop</b><span class="cart tg" style="background:var(--u-bar)">Cart <b class="n">0</b></span></div><div class="row"><div class="it" style="width:44px;height:44px;border-radius:8px;background:#ff9f6e;position:relative;transition:transform .7s cubic-bezier(.5,0,.2,1),opacity .7s"></div><span class="b a">Add</span></div>${F}</div>`,
           s: [...tap(300, '50%', '52%', '.a'), [900, '.it', { transform: 'translate(260%,-110%) scale(.3)', opacity: 0 }], [1600, '.n', '=1'], [1600, '.cart', 'shake'], ...away(1200)], L: 3200 },
    },
    {
      t: 'Grow from the source',
      r: 'Open menus and popovers from the thing that opened them.',
      x: { h: `<div class="ui top"><span class="b g" style="align-self:flex-end">Sort ▾</span><div class="card-u m" style="position:absolute;left:20%;top:45%;width:60%;background:var(--u-bg);opacity:0;transform:scale(.6);transition:.35s">${lines(70, 50, 60)}</div>${F}</div>`,
           s: [...tap(300, '80%', '20%'), [1000, '.m', { opacity: 1, transform: 'scale(1)' }], ...away(1200)] },
      o: { h: `<div class="ui top"><span class="b g" style="align-self:flex-end">Sort ▾</span><div class="card-u m" style="position:absolute;right:12px;top:50px;width:60%;background:var(--u-bg);opacity:0;transform:scale(.3);transform-origin:top right;transition:.25s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;gap:6px">${lines(70, 50, 60)}</div>${F}</div>`,
           s: [...tap(300, '80%', '20%'), [1000, '.m', { opacity: 1, transform: 'scale(1)' }], ...away(1200)] },
    },
    {
      t: 'Light staggers',
      r: 'Stagger list items by 20 to 50ms, so the list lands as one.',
      x: { h: `<div class="ui">${[0, 1, 2, 3].map(i => `<div class="card-u q${i}" style="padding:5px;opacity:0;transform:translateY(10px);transition:.4s">${ln(60)}</div>`).join('')}</div>`,
           s: [0, 1, 2, 3].map(i => [300 + i * 700, '.q' + i, { opacity: 1, transform: 'none' }]), L: 3800 },
      o: { h: `<div class="ui">${[0, 1, 2, 3].map(i => `<div class="card-u q${i}" style="padding:5px;opacity:0;transform:translateY(10px);transition:.3s ease-out">${ln(60)}</div>`).join('')}</div>`,
           s: [0, 1, 2, 3].map(i => [300 + i * 40, '.q' + i, { opacity: 1, transform: 'none' }]), L: 3800 },
    },
    {
      t: 'Small distances',
      r: 'Move things a short way. A small rise and fade feels calmer than a fly-in.',
      x: { h: `<div class="ui c"><div class="card-u m" style="width:70%;transform:translate(-200%,80%) rotate(-25deg);transition:transform .9s cubic-bezier(.3,1.6,.5,1)">${lines(80, 60)}</div></div>`,
           s: [[300, '.m', { transform: 'none' }]], L: 2800 },
      o: { h: `<div class="ui c"><div class="card-u m" style="width:70%;opacity:0;transform:translateY(8px);transition:.3s ease-out;display:flex;flex-direction:column;gap:6px">${lines(80, 60)}</div></div>`,
           s: [[300, '.m', { opacity: 1, transform: 'none' }]], L: 2800 },
    },
  ],
},
/* ───────────────────────── WRITING ───────────────────────── */
{
  id: 'writing', name: 'UX writing',
  intro: 'Words are the interface. Short, specific and kind beats clever every time.',
  rules: [
    {
      t: 'Talk like a person',
      r: 'Say it the way you would out loud. Drop the jargon.',
      x: { h: `<div class="ui"><div class="card-u" style="border-color:var(--no)"><b>Authentication failure</b><br><span class="hint">Credentials could not be validated (code 401).</span></div></div>` },
      o: { h: `<div class="ui"><div class="card-u" style="border-color:var(--no)"><b>That password doesn't match</b><br><span class="hint">Try again or reset it by email.</span></div></div>` },
    },
    {
      t: 'Key words first',
      r: 'Start with what matters. People read the first two words and skip the rest.',
      x: { h: `<div class="ui"><span class="s" style="font-size:13px"></span></div>`,
           s: [[300, '.s', '~In order to keep using all features of your account, please verify your email.']], L: 4400 },
      o: { h: `<div class="ui"><span class="s" style="font-size:13px"></span><span class="b" style="align-self:flex-start">Verify email</span></div>`,
           s: [[300, '.s', '~Verify your email to keep using your account.']], L: 4400 },
    },
    {
      t: 'One name per thing',
      r: 'Pick one word for each action and use it everywhere.',
      x: { h: `<div class="ui">${['Remove', 'Delete', 'Trash', 'Discard'].map(w => `<div class="row card-u" style="padding:5px;justify-content:space-between">${ln(40)}<span class="b t" style="height:20px;color:var(--no)">${w}</span></div>`).join('')}</div>` },
      o: { h: `<div class="ui">${['Delete', 'Delete', 'Delete', 'Delete'].map(w => `<div class="row card-u" style="padding:5px;justify-content:space-between">${ln(40)}<span class="b t" style="height:20px;color:var(--no)">${w}</span></div>`).join('')}</div>` },
    },
    {
      t: 'Buttons answer the question',
      r: 'Make dialog buttons echo the choice, not "OK" and "Cancel".',
      x: { h: `<div class="ui"><b>Discard your changes?</b><span class="hint">You can't get them back.</span><div class="row" style="justify-content:flex-end"><span class="b g">Cancel</span><span class="b">OK</span></div><div class="pop on" style="left:10px;bottom:6px;top:auto">OK to discard? Or OK to keep?</div></div>` },
      o: { h: `<div class="ui"><b>Discard your changes?</b><span class="hint">You can't get them back.</span><div class="row" style="justify-content:flex-end"><span class="b g">Keep editing</span><span class="b red">Discard</span></div></div>` },
    },
    {
      t: 'Don\'t blame the user',
      r: 'Explain the fix instead of pointing out the mistake.',
      x: { h: `<div class="ui"><span class="lb">Birthday</span><div class="in err">31/31/1990</div><span class="err-t">You entered an invalid date.</span></div>` },
      o: { h: `<div class="ui"><span class="lb">Birthday</span><div class="in err">31/31/1990</div><span class="err-t">Use day/month/year, like 21/03/1990</span></div>` },
    },
    {
      t: 'Sentence case',
      r: 'Write labels and buttons in sentence case. It\'s calmer and faster to read.',
      x: { h: `<div class="ui c"><b style="font-size:15px">Create Your New Account Today</b><span class="b">Get Started Now</span></div>` },
      o: { h: `<div class="ui c"><b style="font-size:15px">Create your account</b><span class="b">Get started</span></div>` },
    },
  ],
},
/* ───────────────────────── DATA ───────────────────────── */
{
  id: 'data', name: 'Tables & charts',
  intro: 'Numbers should be honest and quick to compare. Strip everything that slows the eye down.',
  rules: [
    {
      t: 'Right-align numbers',
      r: 'Right-align numbers with tabular figures so place values line up.',
      x: { h: `<div class="ui" style="gap:4px">${[['Rent', '1,250.00'], ['Food', '412.5'], ['Travel', '87.20'], ['Gifts', '1,040']].map(([a, b]) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--u-bd);padding-bottom:2px"><span>${a}</span><span style="flex:1;text-align:center">${b}</span></div>`).join('')}</div>` },
      o: { h: `<div class="ui" style="gap:4px;font-variant-numeric:tabular-nums">${[['Rent', '1,250.00'], ['Food', '412.50'], ['Travel', '87.20'], ['Gifts', '1,040.00']].map(([a, b]) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--u-bd);padding-bottom:2px"><span>${a}</span><span>${b}</span></div>`).join('')}</div>` },
    },
    {
      t: 'Bars start at zero',
      r: 'Start bar charts at zero, or small differences look huge.',
      x: { h: `<div class="ui" style="flex-direction:row;align-items:flex-end;gap:14px;padding:16px 20px 26px">${[[98, 30], [100, 90], [99, 60]].map(([v, h], i) => `<div style="flex:1;display:grid;justify-items:center;gap:2px"><span class="hint">${v}</span><i class="b${i}" style="width:100%;height:0;background:var(--no);border-radius:4px 4px 0 0;transition:height .8s"></i></div>`).join('')}<span class="hint" style="position:absolute;left:6px;bottom:6px">axis starts at 97</span></div>`,
           s: [[300, '.b0', { height: '30px' }], [300, '.b1', { height: '100px' }], [300, '.b2', { height: '64px' }]] },
      o: { h: `<div class="ui" style="flex-direction:row;align-items:flex-end;gap:14px;padding:16px 20px 26px">${[98, 100, 99].map((v, i) => `<div style="flex:1;display:grid;justify-items:center;gap:2px"><span class="hint">${v}</span><i class="b${i}" style="width:100%;height:0;background:#0f9d63;border-radius:4px 4px 0 0;transition:height .8s"></i></div>`).join('')}<span class="hint" style="position:absolute;left:6px;bottom:6px">axis starts at 0</span></div>`,
           s: [[300, '.b0', { height: '98px' }], [300, '.b1', { height: '100px' }], [300, '.b2', { height: '99px' }]] },
    },
    {
      t: 'Label lines directly',
      r: 'Put labels at the end of each line instead of in a legend.',
      x: { h: `<div class="ui"><svg viewBox="0 0 100 60" style="width:100%;height:100px"><path d="M2 50 L30 40 L60 30 L98 12" stroke="#3b4cff" stroke-width="2" fill="none"/><path d="M2 40 L30 42 L60 36 L98 34" stroke="#ff8a00" stroke-width="2" fill="none"/><path d="M2 54 L30 50 L60 50 L98 46" stroke="#9b51e0" stroke-width="2" fill="none"/></svg><div class="row" style="gap:8px;font-size:13px"><span style="color:#3b4cff">■ A</span><span style="color:#ff8a00">■ B</span><span style="color:#9b51e0">■ C</span></div></div>` },
      o: { h: `<div class="ui"><svg viewBox="0 0 100 60" style="width:100%;height:120px;overflow:visible"><path d="M2 50 L30 40 L60 30 L80 12" stroke="#3b4cff" stroke-width="2" fill="none"/><path d="M2 40 L30 42 L60 36 L80 34" stroke="#ff8a00" stroke-width="2" fill="none"/><path d="M2 54 L30 50 L60 50 L80 46" stroke="#9b51e0" stroke-width="2" fill="none"/><text x="82" y="14" font-size="7" fill="#3b4cff">Web</text><text x="82" y="36" font-size="7" fill="#ff8a00">iOS</text><text x="82" y="48" font-size="7" fill="#9b51e0">Android</text></svg></div>` },
    },
    {
      t: 'Bars over busy pies',
      r: 'Past three or four slices, a sorted bar chart is far easier to read.',
      x: { h: `<div class="ui c"><div class="pie" style="width:100px;height:100px;border-radius:50%;background:conic-gradient(#3b4cff 0 17%,#ff8a00 0 31%,#9b51e0 0 44%,#0f9d63 0 56%,#e5372b 0 67%,#ffd400 0 77%,#5ee3c1 0 86%,#ff7ad9 0 94%,#888 0);transition:transform 1.5s"></div></div>`,
           s: [[300, '.pie', { transform: 'rotate(180deg)' }]] },
      o: { h: `<div class="ui" style="gap:4px">${[['Rent', 17], ['Food', 14], ['Travel', 13], ['Health', 12], ['Fun', 11]].map(([n, v], i) => `<div class="row"><span style="width:44px;font-size:13px">${n}</span><i class="w${i}" style="height:10px;border-radius:3px;background:var(--u-acc);width:0;transition:width .7s ${i * .05}s"></i><span class="hint">${v}%</span></div>`).join('')}</div>`,
           s: [[17, 14, 13, 12, 11].map((v, i) => [300, '.w' + i, { width: v * 3.6 + '%' }])].flat() },
    },
    {
      t: 'Quiet table lines',
      r: 'Use light row dividers and white space instead of a heavy grid.',
      x: { h: `<div class="ui" style="padding:10px"><div style="display:grid;grid-template-columns:repeat(3,1fr);border:2px solid var(--u-ink)">${['Name', 'Plan', 'Seats', 'Ana', 'Pro', '12', 'Ben', 'Team', '40', 'Cy', 'Free', '1'].map(t => `<span style="border:1.5px solid var(--u-ink);padding:2px 4px;font-size:13px">${t}</span>`).join('')}</div></div>` },
      o: { h: `<div class="ui" style="padding:10px"><div style="display:grid;grid-template-columns:repeat(3,1fr)">${['Name', 'Plan', 'Seats', 'Ana', 'Pro', '12', 'Ben', 'Team', '40', 'Cy', 'Free', '1'].map((t, i) => `<span style="border-bottom:1px solid var(--u-bd);padding:4px;font-size:13px;${i < 3 ? 'font-weight:700;' : ''}${i % 3 == 2 ? 'text-align:right' : ''}">${t}</span>`).join('')}</div></div>` },
    },
    {
      t: 'Highlight the point',
      r: 'Gray out the context and color only the one thing that matters.',
      x: { h: `<div class="ui" style="flex-direction:row;align-items:flex-end;gap:8px;padding:20px">${[40, 55, 48, 90, 60, 52].map((h, i) => `<i style="flex:1;height:${h}%;background:${['#3b4cff', '#ff8a00', '#9b51e0', '#0f9d63', '#e5372b', '#ffd400'][i]};border-radius:3px"></i>`).join('')}</div>` },
      o: { h: `<div class="ui" style="flex-direction:row;align-items:flex-end;gap:8px;padding:20px 20px 12px">${[40, 55, 48, 90, 60, 52].map((h, i) => `<i class="${i == 3 ? 'hi' : ''}" style="flex:1;height:${h}%;background:${i == 3 ? 'var(--u-acc)' : 'var(--u-bar)'};border-radius:3px;position:relative"></i>`).join('')}<span class="pop p" style="left:42%;top:4px">April: +64%</span></div>`,
           s: [[500, '.p', 'on']] },
    },
  ],
},
/* ───────────────────────── DIALOGS ───────────────────────── */
{
  id: 'overlays', name: 'Dialogs & overlays',
  intro: 'Interruptions are expensive. Use them rarely, make them easy to leave and keep people in context.',
  rules: [
    {
      t: 'Easy to close',
      r: 'Let people close with a visible ×, Esc and a click outside.',
      x: { h: `<div class="ui">${lines(80, 60)}</div><div class="dim on"></div><div class="modal on"><b>Join our newsletter</b><div class="in"></div><span class="b">Subscribe</span><span class="hint" style="font-size:13px;text-align:center;opacity:.5">no thanks</span></div>${F}`,
           s: [...tap(300, '10%', '12%'), ...tap(1000, '90%', '90%'), ...tap(1700, '88%', '12%'), ...away(2400)] },
      o: { h: `<div class="ui">${lines(80, 60)}</div><div class="dim on"></div><div class="modal on m"><div class="row" style="justify-content:space-between"><b>Join our newsletter</b><b class="x">×</b></div><div class="in"></div><span class="b">Subscribe</span></div>${F}`,
           s: [...tap(400, '88%', '26%'), [1020, '.m', '-on'], [1020, '.dim', '-on'], ...away(1300)] },
    },
    {
      t: 'Don\'t interrupt on arrival',
      r: 'Let people see the page before asking for anything.',
      x: { h: `<div class="ui top"><b>Lemon tart recipe</b>${lines(90, 80)}</div><div class="dim"></div><div class="modal"><b>Allow notifications?</b><div class="row" style="justify-content:flex-end"><span class="b g">No</span><span class="b">Yes</span></div></div>`,
           s: [[200, '.dim', 'on'], [200, '.modal', 'on']] },
      o: { h: `<div class="ui top"><b>Lemon tart recipe</b>${lines(90, 80, 70)}<div class="card-u ask" style="opacity:0;transition:.4s;display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px">Get new recipes weekly?</span><span class="b sm">Yes</span></div></div>`,
           s: [[2000, '.ask', { opacity: 1 }]] },
    },
    {
      t: 'Toasts that wait',
      r: 'Keep messages up long enough to read, about 4 to 6 seconds, or until dismissed.',
      x: { h: `<div class="ui">${lines(80, 60, 70)}</div><div class="toast t">Couldn't send. Saved to drafts.</div>`,
           s: [[600, '.t', 'on'], [1100, '.t', '-on']] },
      o: { h: `<div class="ui">${lines(80, 60, 70)}</div><div class="toast t">Couldn't send. Saved to drafts. <u>Retry</u></div>`,
           s: [[600, '.t', 'on']] },
    },
    {
      t: 'Tooltips are extras',
      r: 'Never hide essential information in a tooltip.',
      x: { h: `<div class="ui"><span class="lb">Username <span class="q">ⓘ</span></span><div class="in err">sam r</div>${F}<div class="pop p" style="left:10px;top:12px">No spaces, 3 to 20 letters</div></div>`,
           s: [[400, '.f', { left: '45%', top: '34%' }], [1000, '.p', 'on'], [1600, '.f', { left: '80%', top: '80%' }], [1700, '.p', '-on']] },
      o: { h: `<div class="ui" style="gap:5px"><span class="lb">Username</span><div class="in err">sam r</div><span class="err-t">No spaces. Use 3 to 20 letters or numbers.</span></div>` },
    },
    {
      t: 'Keep the context',
      r: 'Use a side panel for details so the list stays in view.',
      x: { h: `<div class="ui top lst">${[1, 2, 3, 4].map(i => `<div class="row card-u" style="padding:5px">${ln(50)}</div>`).join('')}</div><div class="ui top pg" style="background:var(--u-bg);transform:translateX(100%);transition:.4s"><span class="hint">← Back</span><b>Order 2</b>${lines(80, 60)}</div>`,
           s: [[600, '.pg', { transform: 'none' }]] },
      o: { h: `<div class="ui top" style="right:40%">${[1, 2, 3, 4].map(i => `<div class="row card-u ${i == 2 ? 'sel' : ''}" style="padding:5px${i == 2 ? ';border-color:var(--u-acc)' : ''}">${ln(70)}</div>`).join('')}</div><div class="ui top pg" style="left:60%;border-left:1px solid var(--u-bd);transform:translateX(100%);transition:.4s"><b>Order 2</b>${lines(90, 60)}</div>`,
           s: [[600, '.pg', { transform: 'none' }]] },
    },
    {
      t: 'One dialog at a time',
      r: 'Never stack a dialog on top of another dialog.',
      x: { h: `<div class="ui">${lines(80, 60)}</div><div class="dim on"></div><div class="modal on" style="top:40%"><b>Edit profile</b><div class="in"></div></div><div class="modal m2" style="top:62%;width:70%"><b>Upload photo</b><span class="b">Choose</span></div>`,
           s: [[700, '.m2', 'on']] },
      o: { h: `<div class="ui">${lines(80, 60)}</div><div class="dim on"></div><div class="modal on"><b class="t">Edit profile</b><div class="row"><i class="av"></i><span class="b g sm">Change photo</span></div><div class="in"></div></div>` },
    },
  ],
},
];
