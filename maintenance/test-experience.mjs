import test from 'node:test';
import vm from 'node:vm';
import {caregivers as allCaregivers, isServiceDay, serviceHours} from '../dogspot-caregivers.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {assistantReply,caregiverReply,ownerStatus,extraCaregivers,extraCaregiverReviews,withExtraCaregiverReviews,createExperience} from '../dogspot-experience.mjs';
import {startDemo,advanceDemo,upgradeDemoPhotos,referencePhoto} from '../dogspot-care-demo.mjs';

const tasks=['care','feeding','meds','water','mood','pee','rest','notes'].map(id=>({id,label:({feeding:'Alimentación',water:'Agua e hidratación',meds:'Medicamento indicado',rest:'Descanso'})[id]??id,status:'pendiente'}));
const fixture=()=>({screen:'tracking',exploration:true,user:null,pet:{id:'p',name:'Luna',species:'Perro',meds:'Indicación del propietario'},pets:[{id:'p',name:'Luna',species:'Perro',meds:'Indicación del propietario'}],selectedPetId:'p',currentBookingId:null,caregiverId:'mariana',bookings:[],tasks:structuredClone(tasks),messages:[],notifications:[],active:{status:'activo'},set:()=>{},go:()=>{},trackingTab:'estado'});
const apply=(state,patch)=>({...state,...patch});
const caregivers=[{id:'ana',name:'Ana Torres',bio:'Cuidado de mascotas'},...extraCaregivers];

test('every Luna activity has a separate photo file and image content',()=>{
  const paths=tasks.map(task=>referencePhoto(fixture().pet,task));
  assert.equal(new Set(paths).size,8);
  const hashes=paths.map(path=>createHash('sha256').update(readFileSync(new URL('../'+path,import.meta.url))).digest('hex'));
  assert.equal(new Set(hashes).size,8);
});

test('old saved demo photos are upgraded without touching real uploads or service isolation',()=>{
  const state=fixture();state.tasks=[{id:'feeding',status:'completada',demoReference:true,evidence:'old.jpg'},{id:'rest',status:'completada',evidence:'real-upload.jpg'}];
  state.serviceSnapshots={historical:{tasks:[{id:'water',demoReference:true,evidence:'old.jpg'}],messages:[]}};
  const next=upgradeDemoPhotos(state);
  assert.equal(next.tasks[0].evidence,'./luna-feeding-v2.jpg');
  assert.equal(next.tasks[1].evidence,'real-upload.jpg');
  assert.equal(next.serviceSnapshots.historical.tasks[0].evidence,'./luna-water-v2.jpg');
  assert.equal(state.tasks[0].evidence,'old.jpg');
});

test('saved walkthrough messages receive the corresponding task photograph',()=>{
  const state=fixture();state.tasks=[{id:'feeding',demoReference:true,evidence:'old.jpg'}];state.messages=[{id:'care-demo:initial:1000:message:2',from:'caregiver',image:'old.jpg'},{id:'uploaded',from:'caregiver',image:'real.jpg'}];
  const next=upgradeDemoPhotos(state);
  assert.equal(next.messages[0].image,'./luna-feeding-v2.jpg');assert.equal(next.messages[1].image,'real.jpg');
});

test('ABY responds naturally to greetings and personal small talk',()=>{
  assert.match(assistantReply('¡Hola!',fixture(),caregivers).text,/Hola, Jefferson/);
  assert.match(assistantReply('¿Qué tal?',fixture(),caregivers).text,/gracias por preguntar/);
  assert.match(assistantReply('¿Cómo estás?',fixture(),caregivers).text,/gracias por preguntar/);
  assert.match(assistantReply('¿Quién eres?',fixture(),caregivers).text,/Soy ABY/);
  assert.doesNotMatch(assistantReply('hola',fixture(),caregivers).text,/soporte|suficiente información/);
});

test('ABY reports pending care honestly and reads completed results and images',()=>{
  let state=fixture();assert.match(assistantReply('¿Ya comió?',state,caregivers).text,/pendiente/);
  state.tasks[1]={...state.tasks[1],status:'completada',time:'03:00 p. m.',selections:['Aceptó su alimento'],evidence:'./luna-feeding-v2.jpg',demoReference:true};
  const answer=assistantReply('¿Ya comió?',state,caregivers);
  assert.match(answer.text,/03:00/);assert.match(answer.text,/Aceptó su alimento/);assert.equal(answer.image,'./luna-feeding-v2.jpg');
  assert.match(assistantReply('¿y el agua?',state,caregivers).text,/pendiente/);
});

test('ABY understands pet status questions and the currently selected caregiver',()=>{
  const state=fixture();state.tasks[0]={...state.tasks[0],status:'progreso',demoReference:true};
  assert.match(assistantReply('¿Cómo está mi mascota?',state,caregivers).text,/realizando care/);
  assert.match(assistantReply('¿Quién cuida a Luna?',state,caregivers).text,/Mariana Salazar/);
  state.caregiverId='gabriel';assert.match(assistantReply('mi cuidador',state,caregivers).text,/Gabriel Rojas/);
});

test('ordinary help does not trigger an emergency and genuine emergency words do',()=>{
  assert.doesNotMatch(assistantReply('¿me ayudas?',fixture(),caregivers).text,/veterinario/);
  assert.equal(assistantReply('Mi perro no puede respirar',fixture(),caregivers).action.emergency,true);
});

test('caregiver chat replies to greetings, instructions and recorded tasks from owner view',()=>{
  const state=fixture();assert.match(caregiverReply('Hola',state,caregivers).text,/Soy Mariana/);
  assert.match(caregiverReply('Por favor, mantén su manta',state,caregivers).text,/queda escrita en esta conversación/);
  assert.match(caregiverReply('¿Ya comió?',state,caregivers).text,/pendiente/);
  assert.match(caregiverReply('Gracias',state,caregivers).text,/Con gusto/);
});

test('status reflects the active stage and changes its image between activities',()=>{
  let state=fixture();state=apply(state,startDemo(state,tasks,1000));
  state=apply(state,advanceDemo(state,1001,true));
  let status=ownerStatus(state);assert.equal(status.current.baseId,'care');assert.equal(status.photo,'./luna-care-v2.jpg');assert.equal(status.completed,0);
  state=apply(state,advanceDemo(state,1002,true));state=apply(state,advanceDemo(state,1003,true));
  status=ownerStatus(state);assert.equal(status.current.baseId,'feeding');assert.equal(status.photo,'./luna-feeding-v2.jpg');assert.equal(status.completed,1);
});

test('completion notifications carry the pet species for the correct sound',()=>{
  let state=fixture();state=apply(state,startDemo(state,tasks,1000));state=apply(state,advanceDemo(state,1001,true));state=apply(state,advanceDemo(state,1002,true));
  assert.equal(state.notifications[0].kind,'task-completed');assert.equal(state.notifications[0].species,'Perro');
});

test('all five caregiver profiles offer the same Monday to Saturday hours', () => {
  assert.equal(allCaregivers.length, 5);
  assert.equal(new Set(allCaregivers.map(person => person.id)).size, 5);
  for (const person of allCaregivers) {
    assert.deepEqual(person.availability.weekdays, [1, 2, 3, 4, 5, 6]);
    assert.equal(person.availability.start, '07:00');
    assert.equal(person.availability.end, '23:00');
    assert.ok(person.bio && person.approach && person.training && person.courses.length >= 2);
    const portrait = person.photo === 'ana' ? 'ana-torres-wTL3UHn2.jpg' : person.photo;
    assert.ok(readFileSync(new URL('../' + portrait, import.meta.url)).length > 1000);
  }
});

test('published booking rules enforce opening hours, Sunday closure, and existing reservations', () => {
  const root = new URL('../', import.meta.url);
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const bundle = html.match(/src="\.\/(index-location-[a-f0-9]+\.js)"/)[1];
  const app = readFileSync(new URL(bundle, root), 'utf8');
  const start = app.indexOf('function _e(e){if(!/^');
  const end = app.indexOf('function Oe(e){return e.trim()', start);
  assert.ok(start >= 0 && end > start);
  const context = vm.createContext({DogSpotIsServiceDay: isServiceDay, DogSpotHours: serviceHours});
  vm.runInContext(app.slice(start, end), context);
  const now = new Date('2026-11-30T10:00:00Z');
  const saturday = {date:'2026-12-05', start:'07:00', end:'09:00'};
  const late = {...saturday, start:'21:00', end:'23:00'};
  const sunday = {...saturday, date:'2026-12-06'};
  const monday = {...late, date:'2026-12-07'};
  assert.equal(context.Ee([saturday, monday], 2, 8, 5, now), null);
  assert.equal(context.Ee([late], 2, 8, 1, now), null);
  assert.match(context.Ee([monday, sunday], 2, 8, 5, now), /domingo/i);
  assert.match(context.Ee([{...saturday, start:'06:30'}], 2, 8, 1, now), /7:00/);
  assert.match(context.Ee([{...late, end:'23:30'}], 2, 8, 1, now), /11:00/);
  const booked = [{id:'occupied', caregiverId:'ana', sessions:[late], status:'confirmado'}];
  for (const person of allCaregivers) {
    assert.equal(context.De(person.id, person.availability, [saturday], booked), null);
    assert.ok(context.De(person.id, person.availability, [sunday], []));
    const overlap = context.De(person.id, person.availability, [late], booked);
    if (person.id === 'ana') assert.match(overlap, /otra reserva/);
    else assert.equal(overlap, null);
  }
});

test('both additional profiles have three labelled example comments and a computed star average',()=>{
  assert.equal(new Set(extraCaregiverReviews.map(review=>review.id)).size,6);
  for(const caregiver of extraCaregivers){
    const reviews=extraCaregiverReviews.filter(review=>review.caregiverId===caregiver.id);
    assert.equal(reviews.length,3);
    assert.equal((reviews.reduce((sum,review)=>sum+review.rating,0)/reviews.length).toFixed(1),'4.7');
    for(const review of reviews){assert.equal(review.source,'sample');assert.ok(review.comment.length>30);assert.ok(Number.isFinite(Date.parse(review.createdAt)));}
  }
});

test('saved sessions gain missing caregiver examples once without replacing customer reviews',()=>{
  const customerReview={id:'real-review',bookingId:'real-booking',caregiverId:'mariana',rating:2,comment:'Mi comentario guardado',source:'session'};
  const saved=[customerReview,{...extraCaregiverReviews[0],comment:'Ejemplo ya guardado'}];
  const before=structuredClone(saved);
  const merged=withExtraCaregiverReviews(saved);
  assert.equal(merged.length,7);
  assert.deepEqual(withExtraCaregiverReviews(merged),merged);
  assert.deepEqual(saved,before);
  assert.equal(merged[0],customerReview);
  assert.equal(merged[1].comment,'Ejemplo ya guardado');
  assert.equal(withExtraCaregiverReviews(undefined).length,6);
  assert.notEqual(merged[2],extraCaregiverReviews[1]);
});

test('the chat only exposes the owner composer, including in exploration without a booking',()=>{
  const react={createElement:(tag,props,...children)=>({tag,props,children}),useState:initial=>[initial,()=>{}],useRef:()=>({current:null}),useEffect:()=>{}};
  const components=createExperience(react,fixture,caregivers);
  const chat=JSON.stringify(components.Messages({open:()=>{}}));
  assert.match(chat,/Vista del dueño/);assert.match(chat,/Mensaje al cuidador/);assert.doesNotMatch(chat,/Vista de Mariana|Escribes como|Escribe la respuesta del cuidador/);
});

test('one service button starts the initial demo and resumes older paused progress',()=>{
  const react={createElement:(tag,props,...children)=>({tag,props,children}),useState:initial=>[initial,()=>{}]};
  let state={...fixture(),screen:'active',active:{status:'activo'},startService:()=>{state.started=true;},set:patch=>{state={...state,...typeof patch==='function'?patch(state):patch};}};
  const components=createExperience(react,()=>state,caregivers);
  const buttons=node=>!node||typeof node!=='object'?[]:Array.isArray(node)?node.flatMap(buttons):[...(node.tag==='button'?[node]:[]),...buttons(node.children)];
  let button=buttons(components.Active({open(){}})).find(node=>node.children[0]==='Demo inicial: iniciar cuidado y seguimiento');
  assert.ok(button);button.props.onClick();assert.equal(state.started,true);assert.equal(state.screen,'tracking');
  state={...state,...startDemo(state,tasks,1000)};
  state={...state,...advanceDemo(state,1001,true)};
  state.careDemo={...state.careDemo,running:false};const before=structuredClone(state.tasks);
  button=buttons(components.Active({open(){}})).find(node=>node.children[0]==='Demo inicial: continuar cuidado y seguimiento');
  assert.ok(button);button.props.onClick();assert.equal(state.careDemo.running,true);assert.deepEqual(state.tasks,before);assert.equal(state.careDemo.phase,1);
  assert.equal(buttons(components.Active({open(){}})).filter(node=>String(node.children[0]).startsWith('Demo inicial:')).length,0);
});
