const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});const errs=[];
const gantt=async p=>{await p.click('[data-v=gantt]');await p.waitForTimeout(250)};// das Diagramm zeichnet sich nach dem Einblenden einmal neu
p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-01-01T17:00:00')});
await p.route(/fonts\.g/,r=>r.abort());
await p.goto('file://'+__dirname+'/index.html');
const flat=()=>{const s=JSON.parse(localStorage.kochkaskade1);return{...s,tasks:s.recipes.find(r=>r.id===s.cur).tasks}};const st=()=>p.evaluate(flat);const T=async id=>(await st()).tasks.find(t=>t.id===id);
const el=async s=>{await p.clock.pauseAt(new Date(new Date('2026-01-01T17:00:00').getTime()+s*1000));await p.waitForTimeout(700)};
const poke=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
await p.clock.pauseAt(new Date('2026-01-01T17:00:01'));
await p.screenshot({path:process.argv[2]+'/a.png',fullPage:true});
assert.equal(await p.textContent('#big'),'53:00');
await p.click('#go');const t0=1;
// nächster Schritt groß, Gesamtzeit klein
const head=()=>p.evaluate(()=>['big','what','next'].map(i=>document.getElementById(i).textContent));
await el(t0+60);await poke();{const[x,y,z]=await head();assert.equal(x,'7:00');assert.match(y,/ (starten|fertig)$/);assert.match(z,/^Gesamt noch 52:00, alles fertig um 17:53\.$/)}
await p.screenshot({path:process.argv[2]+'/a2.png'});
await p.click('#go');assert.equal(await p.textContent('#next'),'Pausiert. Gesamt noch 52:00.');assert.equal(await p.textContent('#big'),'7:00');await p.click('#go');
await el(t0+481);await poke();assert.equal((await T('b')).began,480);// Ende->Start
assert.deepEqual((await st()).alerts.map(a=>a.k).sort(),['e','s']);
await p.screenshot({path:process.argv[2]+'/b.png'});
await p.click('#off');assert.equal((await st()).alerts.length,0);
await p.click('li[data-id=b] [data-a=more]');
await el(t0+3000);await poke();
assert.equal((await T('d')).began,54*60-540);// Ende->Ende inkl. +1
assert.equal((await T('c')).began,54*60-540-720);// Ende->Start (SF)
assert.equal((await T('e')).began,(await T('d')).began);// Start->Start
await p.reload();assert.ok((await T('d')).began);
await p.click('#off');await p.click('#go');await el(t0+9000);await poke();assert.ok(!(await T('d')).done);// Pause
await p.click('#reset');assert.equal((await T('b')).dur,2700);assert.equal(await p.textContent('#big'),'53:00');
await p.click('li[data-id=d] .t');assert.deepEqual(await p.$$eval('#fr option',o=>o.map(x=>x.value)),['','$end','a','b','c','e']);// direkt Abhängige lassen sich umdrehen
await p.screenshot({path:process.argv[2]+'/c.png'});
await p.click('#del');assert.equal(await p.textContent('#big'),'53:00');assert.equal((await T('c')).off,1920);
await p.click('#toast button');assert.equal((await st()).tasks.length,5);
await p.click('#add');await p.fill('#fn','<b>Käse</b>');await p.click('#f .main');assert.equal(await p.textContent('li:last-child b'),'<b>Käse</b>');
await p.click('#test');await p.click('#awake');await p.waitForTimeout(500);console.log(await p.textContent('#wmsg'));
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

// Rückwärtsplanung: Ziel 20:00, Dauer 53 min
const q=await b.newPage({viewport:{width:390,height:844}});q.on('pageerror',e=>errs.push(e.message));await q.route(/fonts\.g/,r=>r.abort());
await q.clock.install({time:new Date('2026-01-01T18:00:00')});await q.goto('file://'+__dirname+'/index.html');await q.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const Q=()=>q.evaluate(flat),go=async h=>{await q.clock.pauseAt(new Date('2026-01-01T'+h));await q.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))};
await q.fill('#goal','18:30');assert.match(await q.textContent('#next'),/^18:30 ist nicht mehr zu schaffen.*18:53/);
await q.fill('#goal','17:00');assert.match(await q.textContent('#next'),/Für morgen 17:00 um 16:07/);
await q.fill('#goal','20:00');assert.match(await q.textContent('#next'),/Für 20:00 um 19:07 anfangen/);
await q.screenshot({path:process.argv[2]+'/d.png'});
await q.click('#go');assert.equal(await q.textContent('#big'),'1:06:59');
await q.click('li[data-id=b] .t');await q.fill('#fm','55');await q.click('#f .main');// länger => früher anfangen
assert.match(await q.textContent('#next'),/Start um 18:57. Alles fertig um 20:00/);
await go('18:56:30');assert.ok((await Q()).tasks.every(t=>t.began==null));
await go('18:57:01');assert.equal((await Q()).tasks[0].began,0);assert.deepEqual((await Q()).alerts,[{k:'s',id:'a'}]);
await q.click('#off');await q.click('li[data-id=a] [data-a=more]');assert.match(await q.textContent('#next'),/20:01 \(1 Min. nach Ziel\)/);
await q.screenshot({path:process.argv[2]+'/e.png'});
// Diagramm und Rezepte, Start mit altem Speicherformat
const g=await b.newPage({viewport:{width:390,height:1200},hasTouch:true});g.on('pageerror',e=>errs.push(e.message));await g.route(/fonts\.g/,r=>r.abort());
await g.goto('file://'+__dirname+'/index.html');await g.evaluate(()=>{localStorage.kochkaskade1=JSON.stringify({tasks:[{id:'x',name:'Braten',dur:3600,ref:null,my:'s',at:'s',off:0},{id:'y',name:'Knödel',dur:1200,ref:null,my:'s',at:'s',off:0},{id:'z',name:'Salat',dur:300,ref:null,my:'s',at:'s',off:0}],run:null,alerts:[],tone:'gong',vol:.5,awake:false})});await g.reload();const R=()=>g.evaluate(flat),of=async id=>{const t=(await R()).tasks.find(t=>t.id===id);return[t.ref,t.at,t.my,t.off]};
assert.equal(await g.textContent('#rs option'),'Mein Rezept');assert.equal(await g.inputValue('#tone'),'gong');
await gantt(g);
const c=async(id,w)=>{const r=await g.locator(`.pt[data-p=${id}][data-w=${w}] circle`).boundingBox();return[r.x+8,r.y+8]};
const pull=async(a,z)=>{await g.mouse.move(...a);await g.mouse.down();await g.mouse.move((a[0]+z[0])/2,(a[1]+z[1])/2);await g.mouse.move(...z);await g.mouse.up()};
await pull(await c('x','e'),await c('y','e'));assert.deepEqual(await of('y'),['x','e','e',0]);
await g.touchscreen.tap(...await c('y','s'));assert.match(await g.textContent('#ghint'),/Start von „Knödel“ gewählt/);
await g.touchscreen.tap(...await c('z','e'));assert.deepEqual(await of('z'),['y','s','e',0]);
await pull(await c('z','s'),await c('x','s'));assert.match(await g.textContent('#ghint'),/Geht nicht/);assert.equal((await of('x'))[0],null);
await g.screenshot({path:process.argv[2]+'/f.png'});
await g.focus('.l[data-l=z]');await g.keyboard.press('Enter');assert.deepEqual(await of('z'),[null,'s','s',2100]);// Zeit bleibt
await g.click('#toast button');assert.equal((await of('z'))[0],'y');
await g.click('.b[data-id=y]');assert.equal(await g.inputValue('#fn'),'Knödel');await g.click('#fc');
await g.click('#redit');await g.fill('#rn','Sonntagsbraten');await g.click('#rf .main');
await g.click('#rnew');await g.fill('#rn','<i>Suppe</i>');await g.click('#rf .main');assert.equal((await R()).tasks.length,0);
assert.equal(await g.textContent('#big'),'0:00');await g.click('#add');await g.fill('#fn','Brühe');await g.click('#f .main');
await g.selectOption('#rs',{label:'Sonntagsbraten'});assert.equal((await R()).tasks.length,3);await g.reload();
assert.deepEqual((await R()).recipes.map(r=>[r.name,r.tasks.length]),[['Sonntagsbraten',3],['<i>Suppe</i>',1]]);
await g.click('#redit');await g.click('#rcopy');assert.equal((await R()).recipes.length,3);assert.equal((await R()).tasks.length,3);
await g.click('#redit');await g.click('#rdel');assert.equal((await R()).recipes.length,2);await g.click('#toast button');assert.equal((await R()).recipes.length,3);
await g.click('#go');assert.ok(await g.isDisabled('#rs'));assert.ok(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await g.click('#reset');await g.click('#toast button');assert.ok((await R()).run);await g.click('#reset');
await g.selectOption('#rs',{index:0});
const d=await b.newPage({viewport:{width:900,height:900},colorScheme:'dark'});d.on('pageerror',e=>errs.push(e.message));await d.route(/fonts\.g/,r=>r.abort());await d.goto('file://'+__dirname+'/index.html');await gantt(d);await d.screenshot({path:process.argv[2]+'/g.png'});
// Ende des Kochvorgangs
const n=await b.newPage({viewport:{width:390,height:1200}});n.on('pageerror',e=>errs.push(e.message));await n.route(/fonts\.g/,r=>r.abort());
await n.clock.install({time:new Date('2026-01-01T18:00:00')});await n.goto('file://'+__dirname+'/index.html');await n.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const N=()=>n.evaluate(flat),nt=async id=>(await N()).tasks.find(t=>t.id===id),at=async h=>{await n.clock.pauseAt(new Date('2026-01-01T'+h));await n.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))};
await n.click('#add');await n.fill('#fn','Teller wärmen');await n.fill('#fm','10');await n.selectOption('#fr','$end');assert.equal(await n.inputValue('#fy'),'e');
await n.click('#f .main');const id=(await N()).tasks.at(-1).id,st2=()=>n.textContent(`li[data-id=${id}] .st`);
assert.equal(await n.textContent('#big'),'53:00');assert.equal(await st2(),'43:00 bis 53:00 im Ablauf');
await n.click('li[data-id=b] .t');await n.fill('#fm','50');await n.click('#f .main');assert.equal(await st2(),'48:00 bis 58:00 im Ablauf');// folgt dem letzten Timer
await n.fill('#goal','20:00');assert.equal(await st2(),'19:50 bis 20:00');
await gantt(n);const nc=async(i,w)=>{const r=await n.locator(`.pt[data-p="${i}"][data-w=${w}] circle`).boundingBox();return[r.x+8,r.y+8]};
await n.screenshot({path:process.argv[2]+'/h.png'});
const a1=await nc('e','e'),a2=await nc('$end','e');await n.mouse.move(...a1);await n.mouse.down();await n.mouse.move(a1[0]+20,a1[1]+20);await n.mouse.move(...a2);await n.mouse.up();
assert.deepEqual([(await nt('e')).ref,(await nt('e')).my],['$end','e']);
await n.click('[data-v=list]');await n.click('#go');await at('19:02:01');await n.click('#off');
await n.click('li[data-id=a] [data-a=more]');await n.click('li[data-id=a] [data-a=more]');// Verspätung: Zielzeit bleibt
assert.match(await n.textContent('#next'),/2 Min. nach Ziel/);assert.match(await st2(),/^Startet um 19:50/);
await n.click('#go');await at('19:20:00');assert.match(await st2(),/^Startet um 19:50/);await n.click('#go');assert.match(await st2(),/^Startet um 19:50/);
await at('19:51:00');assert.equal(await st2(),'Läuft bis 20:00');
// ohne Zielzeit verschiebt +1 auch das Ende; nur Ende-Timer allein geht auch
await n.click('#off');await n.click('#reset');await n.click('#nogoal');await n.click('#go');await n.click('li[data-id=a] [data-a=more]');assert.match(await st2(),/in 49:00/);
await n.click('#reset');await n.click('#rnew');await n.fill('#rn','Leer');await n.click('#rf .main');await n.click('#add');await n.fill('#fn','Solo');await n.selectOption('#fr','$end');await n.click('#f .main');
assert.equal(await n.textContent('#big'),'10:00');await gantt(n);await n.click('#go');assert.equal(await n.textContent('#big'),'10:00');
// Ende-Start: vorhandene Kette umdrehen und rückwärts planen
const k=await b.newPage({viewport:{width:390,height:1200}});k.on('pageerror',e=>errs.push(e.message));await k.route(/fonts\.g/,r=>r.abort());
await k.clock.install({time:new Date('2026-01-01T18:00:00')});
await k.goto('file://'+__dirname+'/index.html');await k.evaluate(()=>{const t=(id,name,dur,ref,off=0)=>({id,name,dur,ref,my:'s',at:ref?'e':'s',off});localStorage.kochkaskade1=JSON.stringify({tasks:[t('x','Ofen vorheizen',600,null),t('y','Backen',1200,'x',300),t('z','Ruhen',300,'y')],run:null,alerts:[],tone:'gong',vol:.5,awake:false,goal:'20:00'})});await k.reload();await k.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const kt=async id=>{const t=(await k.evaluate(flat)).tasks.find(t=>t.id===id);return[t.ref,t.at,t.my,t.off]},ks=id=>k.textContent(`li[data-id=${id}] .st`),kc=async(i,w)=>{const r=await k.locator(`.pt[data-p="${i}"][data-w=${w}] circle`).boundingBox();return[r.x+8,r.y+8]};
const kpull=async(a,z)=>{await k.mouse.move(...a);await k.mouse.down();await k.mouse.move((a[0]+z[0])/2,(a[1]+z[1])/2);await k.mouse.move(...z);await k.mouse.up()};
await k.click('li[data-id=x] .t');assert.deepEqual(await k.$$eval('#fr option',o=>o.map(x=>x.value)),['','$end','y']);// z hängt nur mittelbar an x
await k.selectOption('#fr','y');assert.deepEqual([await k.inputValue('#fy'),await k.inputValue('#fa'),await k.inputValue('#fo'),await k.inputValue('#fd')],['e','s','5','-1']);
assert.match(await k.textContent('#turnh'),/„Backen“.*umgedreht/);await k.screenshot({path:process.argv[2]+'/i.png'});await k.click('#f .main');
assert.deepEqual(await kt('x'),['y','s','e',-300]);assert.deepEqual([await ks('x'),await ks('y'),await ks('z')],['19:20 bis 19:30','19:35 bis 19:55','19:55 bis 20:00']);// Zeiten bleiben
await k.click('li[data-id=x] .t');await k.fill('#fm','20');await k.click('#f .main');assert.equal(await ks('x'),'19:10 bis 19:30');assert.equal(await ks('y'),'19:35 bis 19:55');// länger => früher anfangen
await gantt(k);await kpull(await kc('z','s'),await kc('y','e'));assert.deepEqual(await kt('y'),['z','s','e',0]);assert.match(await k.textContent('#toast span'),/umgedreht/);
await k.screenshot({path:process.argv[2]+'/j.png'});
await kpull(await kc('z','e'),await kc('$end','e'));await k.click('[data-v=list]');
assert.deepEqual([await ks('x'),await ks('y'),await ks('z')],['19:10 bis 19:30','19:35 bis 19:55','19:55 bis 20:00']);
// Kette am Ende zurückdrehen: der Endpunkt bleibt verankert
await gantt(k);await kpull(await kc('y','e'),await kc('z','s'));assert.deepEqual(await kt('z'),['y','e','s',0]);assert.deepEqual(await kt('y'),['$end','e','e',-300]);
await k.click('#toast button');assert.deepEqual(await kt('y'),['z','s','e',0]);
await k.click('#go');await k.clock.pauseAt(new Date('2026-01-01T19:10:01'));await k.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
assert.deepEqual((await k.evaluate(flat)).alerts,[{k:'s',id:'x'}]);
// PWA: installiert Service Worker und lädt offline
const srv=require('http').createServer((r,w)=>{const f=r.url==='/'?'/index.html':r.url;try{w.setHeader('content-type',{html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'}[f.split('.').pop()]);w.end(require('fs').readFileSync(__dirname+f))}catch{w.statusCode=404;w.end()}}).listen(0);
const x=await b.newContext(),w=await x.newPage();await w.goto('http://localhost:'+srv.address().port+'/');await w.evaluate(()=>navigator.serviceWorker.ready);
srv.close();srv.closeAllConnections();await w.reload();assert.equal(await w.textContent('h1'),'Kochkaskade');
// Benachrichtigungsleiste: Wiedergabe läuft mit der Kaskade, Tasten der Benachrichtigung steuern sie
const m=await b.newPage({viewport:{width:390,height:844}});m.on('pageerror',e=>errs.push(e.message));await m.route(/fonts\.g/,r=>r.abort());
await m.addInitScript(()=>{window.H={};const o=MediaSession.prototype.setActionHandler;MediaSession.prototype.setActionHandler=function(k,f){H[k]=f;o.call(this,k,f)};const A=Audio;window.Audio=function(u){return window.hum=new A(u)}});
await m.clock.install({time:new Date('2026-01-01T18:00:00')});await m.goto('file://'+__dirname+'/index.html');await m.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const M=()=>m.evaluate(()=>{const s=navigator.mediaSession;return[s.metadata?.title,s.metadata?.artist,s.playbackState,!!window.hum&&!hum.paused]}),mat=async h=>{await m.clock.pauseAt(new Date('2026-01-01T'+h));await m.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))};
assert.deepEqual(await M(),[undefined,undefined,'none',false]);await m.click('#go');
assert.deepEqual(await M(),['18:08 Zwiebeln anschwitzen fertig','Alles fertig um 18:53','playing',true]);
assert.ok(await m.evaluate(async()=>{if(!(hum.readyState>0))await new Promise(r=>hum.addEventListener('loadedmetadata',r,{once:true}));return hum.loop&&hum.duration>5}));await m.screenshot({path:process.argv[2]+'/bar.png'});
await mat('18:08:02');assert.deepEqual(await M(),['Fertig: Zwiebeln anschwitzen, Jetzt starten: Soße köcheln','Pause-Taste schaltet den Alarm aus','playing',true]);
await m.evaluate(()=>H.pause());assert.equal((await m.evaluate(flat)).alerts.length,0);assert.equal((await m.evaluate(flat)).run.paused,null);
await m.evaluate(()=>H.pause());assert.ok((await m.evaluate(flat)).run.paused>0);assert.deepEqual((await M()).slice(2),['paused',false]);
await m.evaluate(()=>H.play());assert.equal((await m.evaluate(flat)).run.paused,null);assert.deepEqual((await M()).slice(2),['playing',true]);
await m.uncheck('#bar');assert.deepEqual(await M(),[undefined,undefined,'none',false]);await m.check('#bar');assert.equal((await M())[3],true);
await m.click('#reset');assert.equal((await M())[3],false);
// Laufende Kaskade verschieben: Laufendes bleibt, alles Übrige wandert samt Benachrichtigung
const v=await b.newPage({viewport:{width:390,height:1000}});v.on('pageerror',e=>errs.push(e.message));await v.route(/fonts\.g/,r=>r.abort());
await v.clock.install({time:new Date('2026-01-01T18:00:00')});await v.goto('file://'+__dirname+'/index.html');await v.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const V=()=>v.evaluate(flat),vs=id=>v.textContent(`li[data-id=${id}] .st`),vat=async h=>{await v.clock.pauseAt(new Date('2026-01-01T'+h));await v.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))},
 by=async(...m)=>{await v.click('#move');for(const x of m)await v.click(`[data-m="${x}"]`)},ok=()=>v.click('#mok'),recipe=async()=>(await V()).tasks.map(({id,dur,ref,my,at,off})=>({id,dur,ref,my,at,off}));
assert.ok(await v.isHidden('#move'));await v.click('#go');const orig=await recipe(),T2=async id=>(await V()).tasks.find(t=>t.id===id);await vat('18:02:01');
await v.click('#move');assert.ok(await v.isDisabled('[data-m="-1"]'));assert.match(await v.textContent('#mlim'),/„Soße köcheln“ wartet auf das Ende von „Zwiebeln anschwitzen“/);
await v.click('[data-m="30"]');assert.equal(await v.textContent('#me'),'Alles fertig um 19:23 statt 18:53.');assert.match(await v.textContent('#mfix'),/„Zwiebeln anschwitzen“ läuft schon und bleibt/);
await v.screenshot({path:process.argv[2]+'/move.png'});await ok();
assert.equal(await vs('a'),'Läuft bis 18:08');assert.match(await vs('b'),/^Startet um 18:38/);assert.match(await vs('d'),/^Startet um 19:14/);assert.match(await vs('c'),/^Startet um 19:02/);
assert.equal(await v.evaluate(()=>navigator.mediaSession.metadata.artist),'Alles fertig um 19:23');
await v.click('#toast button');assert.match(await vs('b'),/^Startet um 18:08/);await by(30);await ok();
await by(15,-15,-15,-15);assert.ok(await v.isDisabled('[data-m="-1"]'));assert.equal(await v.textContent('#mt'),'30 Min. früher');await v.click('#mc');// höchstens bis zur Verknüpfung zurück
await by(-15);await ok();assert.match(await vs('b'),/^Startet um 18:23/);
await vat('18:08:02');assert.deepEqual((await V()).alerts,[{k:'e',id:'a'}]);await v.click('#off');
await v.click('#add');await v.fill('#fn','Neu');await v.selectOption('#fr','b');await v.click('#f .main');const neu=(await V()).tasks.at(-1).id;assert.match(await vs(neu),/^Startet um 19:08/);
await v.click(`li[data-id=${neu}] .t`);await v.click('#del');
await vat('18:23:02');assert.deepEqual((await V()).alerts,[{k:'s',id:'b'}]);await v.click('#off');assert.equal(await vs('b'),'Läuft bis 19:08');assert.match(await vs('d'),/^Startet um 18:59/);
await by(5);await ok();assert.match(await vs('d'),/^Startet um 19:04/);assert.match(await vs('c'),/^Startet um 18:52/);await v.reload();await v.click('#big');assert.match(await vs('d'),/^Startet um 19:04/);
await v.click('#add');await v.fill('#fn','Spät');await v.selectOption('#fr','b');await v.selectOption('#fa','e');await v.click('#f .main');const sp=(await V()).tasks.at(-1).id;assert.match(await vs(sp),/^Startet um 19:08/);// neue Verknüpfung erbt alte Verschiebung nicht
await by(5);await ok();assert.match(await vs(sp),/^Startet um 19:13/);assert.match(await vs('d'),/^Startet um 19:09/);
await v.click(`li[data-id=${sp}] .t`);await v.click('#del');
await v.click('#go');await vat('18:33:02');await by(-5);await ok();await v.click('#go');assert.match(await vs('d'),/^Startet um 19:14/);// in der Pause
await vat('19:14:03');await v.click('#off');await v.click('#move');assert.match(await v.textContent('#mfix'),/^Alle Timer laufen schon/);assert.ok(await v.isDisabled('[data-m="5"]'));await v.click('#mc');
await v.click('#reset');assert.deepEqual(await recipe(),orig);// Rezept bleibt unverändert
// mit Zielzeit: die Zielzeit wandert mit, vor dem Start und danach
await v.click('#add');await v.fill('#fn','Teller');await v.selectOption('#fr','$end');await v.click('#f .main');const te=(await V()).tasks.at(-1).id;
await v.fill('#goal','21:00');await v.click('#go');assert.match(await v.textContent('#next'),/Start um 20:07/);
await by(15);await ok();assert.match(await v.textContent('#next'),/Start um 20:22. Alles fertig um 21:15/);await by(-15,-15);await ok();assert.match(await v.textContent('#next'),/Start um 19:52. Alles fertig um 20:45/);
await vat('19:52:01');assert.ok((await V()).alerts.length);await v.click('#off');await by(30);await ok();
assert.match(await v.textContent('#next'),/alles fertig um 21:15\.$/);assert.match(await vs(te),/^Startet um 21:05/);assert.match(await vs('b'),/^Startet um 20:30/);
await v.click('#reset');assert.equal(await v.inputValue('#goal'),'21:00');
// ohne Zielzeit rückt auch das Ende mit, wenn sonst nur noch Laufendes da ist
await v.click('#nogoal');await v.click('#rnew');await v.fill('#rn','Braten');await v.click('#rf .main');await v.click('#add');await v.fill('#fn','Braten');await v.fill('#fm','60');await v.click('#f .main');await vat('19:53:01');await v.click('#add');await v.fill('#fn','Teller');await v.selectOption('#fr','$end');await v.click('#f .main');
const te2=(await V()).tasks.at(-1).id;await v.click('#go');const m0=+(await vs(te2)).match(/in (\d+)/)[1];await by(5);await ok();assert.equal(+(await vs(te2)).match(/in (\d+)/)[1],m0+5);await by(-15);await ok();assert.equal(+(await vs(te2)).match(/in (\d+)/)[1],m0-10);
assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
// Gestarteter, aber noch nicht begonnener Timer rückt in den verschobenen Plan zurück
await v.click('#reset');await v.selectOption('#rs',{index:0});await v.click('#go');const hhmm=async(id,re=/um (\d+):(\d+)/)=>{const x=(await vs(id)).match(re);return x[1]*60+ +x[2]},b0=await hhmm('b');
await by(30);await ok();assert.equal(await hhmm('b'),b0+30);await v.click('li[data-id=a] [data-a=more]');
await v.click('li[data-id=a] [data-a=back]');assert.equal(await v.textContent('#mt'),'Zurück in den Plan');assert.match(await v.textContent('#me'),/„Zwiebeln anschwitzen“ startet um/);await v.screenshot({path:process.argv[2]+'/back.png'});await ok();
assert.equal(await hhmm('a'),b0+30-8);assert.equal(await hhmm('b'),b0+30);assert.equal((await T2('a')).began,undefined);assert.equal((await T2('a')).dur,480);
await v.click('#toast button');assert.match(await vs('a'),/^Läuft bis/);
// ohne vorherige Verschiebung: mindestens bis jetzt nach hinten, auch wenn er inzwischen abgelaufen ist
await v.click('#reset');await v.click('#go');const t1=await v.evaluate(()=>Date.now());await v.clock.pauseAt(new Date(t1+9*6e4));await v.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await v.click('#off');assert.equal(await v.textContent('li[data-id=a] time'),'Fertig');
await v.click('li[data-id=a] [data-a=back]');assert.equal(await v.textContent('#mt'),'9 Min. später');assert.match(await v.textContent('#mfix'),/„Soße köcheln“ läuft schon/);await v.check('#mbk [data-id=b]');await v.click('[data-m="5"]');await ok();
{const a=await hhmm('a');assert.equal(await hhmm('b'),a+8);assert.match(await vs('a'),/in 5:00$/)}
await v.clock.pauseAt(new Date(t1+14*6e4+1000));await v.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));assert.deepEqual((await V()).alerts,[{k:'s',id:'a'}]);await v.click('#off');
await v.click('#reset');assert.deepEqual((await recipe()).slice(0,5),orig);
// mit Zielzeit, erster Timer noch nicht begonnen: alles samt Ziel rückt nach hinten
{const d=new Date(await v.evaluate(()=>Date.now())+60*6e4),z=x=>String(x).padStart(2,'0');await v.fill('#goal',z(d.getHours())+':'+z(d.getMinutes()));await v.click('#go');await v.clock.pauseAt(new Date(d.getTime()-50*6e4));await v.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await v.click('#off');
await v.click('li[data-id=a] [data-a=back]');await v.click('[data-m="5"]');const [mt]=await v.$$eval('#mt',x=>x.map(y=>y.textContent)),n=+mt.match(/\d+/)[0];assert.ok(n>5);await ok();const e=new Date(d.getTime()+n*6e4);
assert.match(await v.textContent('#next'),new RegExp('^bis zum Start um .*Alles fertig um '+e.toTimeString().slice(0,5)));assert.deepEqual((await V()).alerts,[]);assert.ok((await V()).tasks.every(t=>t.began==null))}
assert.ok(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
assert.deepEqual(errs,[]);console.log('ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
