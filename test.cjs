const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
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
await g.addInitScript(()=>{localStorage.kochkaskade1??=JSON.stringify({tasks:[{id:'x',name:'Braten',dur:3600,ref:null,my:'s',at:'s',off:0},{id:'y',name:'Knödel',dur:1200,ref:null,my:'s',at:'s',off:0},{id:'z',name:'Salat',dur:300,ref:null,my:'s',at:'s',off:0}],run:null,alerts:[],tone:'gong',vol:.5,awake:false})});
await g.goto('file://'+__dirname+'/index.html');const R=()=>g.evaluate(flat),of=async id=>{const t=(await R()).tasks.find(t=>t.id===id);return[t.ref,t.at,t.my,t.off]};
assert.equal(await g.textContent('#rs option'),'Mein Rezept');assert.equal(await g.inputValue('#tone'),'gong');
await g.click('[data-v=gantt]');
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
const d=await b.newPage({viewport:{width:900,height:900},colorScheme:'dark'});d.on('pageerror',e=>errs.push(e.message));await d.route(/fonts\.g/,r=>r.abort());await d.goto('file://'+__dirname+'/index.html');await d.click('[data-v=gantt]');await d.screenshot({path:process.argv[2]+'/g.png'});
// PWA: installiert Service Worker und lädt offline
const srv=require('http').createServer((r,w)=>{const f=r.url==='/'?'/index.html':r.url;try{w.setHeader('content-type',{html:'text/html',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json'}[f.split('.').pop()]);w.end(require('fs').readFileSync(__dirname+f))}catch{w.statusCode=404;w.end()}}).listen(0);
const x=await b.newContext(),w=await x.newPage();await w.goto('http://localhost:'+srv.address().port+'/');await w.evaluate(()=>navigator.serviceWorker.ready);
srv.close();srv.closeAllConnections();await w.reload();assert.equal(await w.textContent('h1'),'Kochkaskade');
assert.deepEqual(errs,[]);console.log('ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
