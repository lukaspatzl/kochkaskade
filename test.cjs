const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-01-01T17:00:00')});
await p.route(/fonts\.g/,r=>r.abort());
await p.goto('file://'+__dirname+'/index.html');
const st=()=>p.evaluate(()=>JSON.parse(localStorage.kochkaskade1));const T=async id=>(await st()).tasks.find(t=>t.id===id);
const el=async s=>{await p.clock.pauseAt(new Date(new Date('2026-01-01T17:00:00').getTime()+s*1000));await p.waitForTimeout(700)};
const poke=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
await p.clock.pauseAt(new Date('2026-01-01T17:00:01'));
await p.screenshot({path:process.argv[2]+'/a.png',fullPage:true});
assert.equal(await p.textContent('#big'),'53:00');
await p.click('#go');const t0=1;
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
await p.click('li[data-id=d] .t');assert.deepEqual(await p.$$eval('#fr option',o=>o.map(x=>x.value)),['','a','b']);// keine Zyklen
await p.screenshot({path:process.argv[2]+'/c.png'});
await p.click('#del');assert.equal(await p.textContent('#big'),'53:00');assert.equal((await T('c')).off,1920);
await p.click('#toast button');assert.equal((await st()).tasks.length,5);
await p.click('#add');await p.fill('#fn','<b>Käse</b>');await p.click('#f .main');assert.equal(await p.textContent('li:last-child b'),'<b>Käse</b>');
await p.click('#test');await p.click('#awake');await p.waitForTimeout(500);console.log(await p.textContent('#wmsg'));
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));

// Rückwärtsplanung: Ziel 20:00, Dauer 53 min
const q=await b.newPage({viewport:{width:390,height:844}});q.on('pageerror',e=>errs.push(e.message));await q.route(/fonts\.g/,r=>r.abort());
await q.clock.install({time:new Date('2026-01-01T18:00:00')});await q.goto('file://'+__dirname+'/index.html');await q.clock.pauseAt(new Date('2026-01-01T18:00:01'));
const Q=()=>q.evaluate(()=>JSON.parse(localStorage.kochkaskade1)),go=async h=>{await q.clock.pauseAt(new Date('2026-01-01T'+h));await q.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))};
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
// PWA: installiert Service Worker und lädt offline
const srv=require('http').createServer((r,w)=>{const f=r.url==='/'?'/index.html':r.url;try{w.setHeader('content-type',{html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'}[f.split('.').pop()]);w.end(require('fs').readFileSync(__dirname+f))}catch{w.statusCode=404;w.end()}}).listen(0);
const x=await b.newContext(),w=await x.newPage();await w.goto('http://localhost:'+srv.address().port+'/');await w.evaluate(()=>navigator.serviceWorker.ready);
srv.close();srv.closeAllConnections();await w.reload();assert.equal(await w.textContent('h1'),'Kochkaskade');
assert.deepEqual(errs,[]);console.log('ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
