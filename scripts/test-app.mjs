import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/#/', pretendToBeVisual: true });
for (const key of ['window', 'document', 'HTMLElement', 'Element', 'SVGElement', 'Node', 'localStorage', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true });
}
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
window.scrollTo = () => {};
window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { default: React, act } = await import('react');
const { createRoot } = await import('react-dom/client');
const { HashRouter } = await import('react-router-dom');
const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' });
let root;
let passed = 0;
function check(label, fn) { fn(); passed++; console.log(`OK · ${label}`); }
const text = () => document.body.textContent;
const click = async (element) => { assert.ok(element, 'No se encontró el control'); await act(async () => { element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); }); };
const go = async (path) => { await act(async () => { window.location.hash = path; await new Promise(resolve => setTimeout(resolve, 15)); }); };
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const { laboratories } = await server.ssrLoadModule('/src/data/laboratories.ts');
  const { readProgress } = await server.ssrLoadModule('/src/data/progress.ts');
  root = createRoot(document.getElementById('root'));
  await act(async () => { root.render(React.createElement(HashRouter, null, React.createElement(App))); });
  check('Portada, cuatro tarjetas y fórmula matemática', () => {
    assert.equal(document.querySelectorAll('.lab-card').length, 4);
    assert.match(text(), /Explora la/);
    assert.ok(document.querySelector('.card-formula .katex'));
  });
  await click(document.querySelector('[aria-label="Activar modo oscuro"]'));
  check('Tema oscuro persistente', () => {
    assert.equal(document.documentElement.dataset.theme, 'dark');
    assert.equal(localStorage.getItem('discretalab-theme'), 'dark');
  });
  for (const lab of laboratories) {
    await go('/');
    await click(document.querySelector(`.lab-card[href="#/${lab.id}"]`));
    check(`Navegación y pestañas de ${lab.title}`, () => {
      assert.equal(document.querySelector('h1').textContent, lab.title);
      assert.equal(document.querySelectorAll('[role="tab"]').length, 4);
      assert.equal(document.querySelector('nav a.active').getAttribute('href'), `#/${lab.id}`);
    });
    if(lab.id === 'logica'){check('Curso de lógica con quince unidades',()=>assert.equal(document.querySelectorAll('.logic-unit').length,15));continue;}
    if (lab.id === 'grafos') {
      check('Curso de grafos con diez unidades', () => assert.equal(document.querySelectorAll('.course-index nav button').length, 10));
      await click(document.getElementById('tab-experimenta'));
      const experiment = document.querySelector('#graph-tab-panel > div:not([hidden])');
      check('Editor inicial y propiedades', () => {
        assert.ok(experiment.querySelector('.graph-canvas'));
        assert.match(experiment.textContent, /Tu grafo, en números/);
        assert.equal(experiment.querySelectorAll('.graph-vertex').length, 6);
      });
      await click([...experiment.querySelectorAll('button')].find(b => b.textContent === 'Hasta el final'));
      check('Dijkstra desde la interfaz produce peso 9', () => assert.match(experiment.querySelector('.algorithm-message').textContent, /Peso 9/));
      await click(experiment.querySelector('[aria-label="Vértice A, grado 2"]'));
      check('Selección de vértice y vecindad', () => assert.match(experiment.querySelector('.selection-editor').textContent, /Vecinos/));
      await click(document.getElementById('tab-practica'));
      const practice = document.querySelector('#graph-tab-panel > div:not([hidden])');
      check('Banco de ejercicios y progreso', () => assert.match(practice.textContent, /Ejercicios dominados/));
      const answer = practice.querySelector('[aria-label="Respuesta del ejercicio"]');
      await act(async () => {
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(answer, '4');
        answer.dispatchEvent(new window.Event('input', { bubbles: true }));
      });
      await click([...practice.querySelectorAll('button')].find(b => b.textContent === 'Comprobar respuesta'));
      check('Evaluación y progreso del curso', () => {
        assert.match(practice.querySelector('.exercise-feedback').textContent, /Respuesta correcta/);
        assert.equal(JSON.parse(localStorage.getItem('discretalab-graph-course')).attempts.at(-1).correct, true);
      });
      await click(document.getElementById('tab-desafios'));
      check('Ocho misiones activas', () => assert.equal(document.querySelectorAll('.mission-card').length, 8));
      await click(document.querySelector('.mission-card button'));
      check('Huaraz Conectado con nueve lugares', () => {
        const panel = document.querySelector('#graph-tab-panel > div:not([hidden])');
        assert.equal(panel.querySelectorAll('.graph-vertex').length, 9);
        assert.match(panel.textContent, /Datos simulados/);
      });
      const { runAlgorithm } = await server.ssrLoadModule('/src/features/graph-theory/algorithms.ts');
      const { generate } = await server.ssrLoadModule('/src/features/graph-theory/generators.ts');
      const city = generate('huaraz');
      const route = runAlgorithm(city, 'dijkstra', 'v0', 'v8');
      for (const id of route.path) {
        const label = city.vertices.find(v => v.id === id).label;
        await click(document.querySelector(`#graph-tab-panel > div:not([hidden]) .graph-canvas [aria-label^="Vértice ${label},"]`));
      }
      await click([...document.querySelectorAll('#graph-tab-panel > div:not([hidden]) button')].find(b => b.textContent === 'Evaluar misión'));
      check('Misión evalúa ruta óptima y guarda recompensa', () => {
        assert.match(document.querySelector('#graph-tab-panel > div:not([hidden]) .exercise-feedback').textContent, /Misión completada/);
        assert.equal(JSON.parse(localStorage.getItem('discretalab-graph-course')).missions.route, 300);
      });
      await click(document.getElementById('tab-experimenta'));
      const experimentAgain = document.querySelector('#graph-tab-panel > div:not([hidden])');
      await click([...experimentAgain.querySelectorAll('button')].find(b => b.textContent === 'Generar grafo'));
      check('Cambiar el grafo reinicia la ejecución del algoritmo', () => assert.equal(experimentAgain.querySelector('.algorithm-message'), null));
      const algorithmSelect = [...experimentAgain.querySelectorAll('select')].find(select => select.closest('label')?.textContent.startsWith('Algoritmo'));
      for (const kind of ['bfs','dfs','prim','kruskal','coloring']) {
        await act(async () => { algorithmSelect.value=kind; algorithmSelect.dispatchEvent(new window.Event('change',{bubbles:true})); });
        await click([...experimentAgain.querySelectorAll('button')].find(b => b.textContent === 'Hasta el final'));
        check(`Reproductor de ${kind} completa la ejecución`, () => assert.ok(experimentAgain.querySelector('.algorithm-message')));
      }
      await act(async () => { algorithmSelect.value='dijkstra'; algorithmSelect.dispatchEvent(new window.Event('change',{bubbles:true})); });
      await click(experimentAgain.querySelector('[aria-label^="Arista e0:"]'));
      const weightInput = experimentAgain.querySelector('[aria-label="Peso de la arista"]');
      await act(async () => {
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(weightInput,'-1');
        weightInput.dispatchEvent(new window.Event('input',{bubbles:true}));
      });
      check('El editor de pesos bloquea Dijkstra con negativos',()=>assert.match(experimentAgain.querySelector('.algorithm-panel [role="alert"]').textContent,/no negativos/));
      await click(experimentAgain.querySelector('[aria-label="Deshacer"]'));
      check('Deshacer restaura el peso y permite ejecutar',()=>assert.equal(experimentAgain.querySelector('.algorithm-panel [role="alert"]'),null));
      await click([...experimentAgain.querySelectorAll('button')].find(b=>b.textContent==='Guardar'));
      check('Guardar y validar el grafo local',()=>assert.equal(JSON.parse(localStorage.getItem('discretalab-graphs'))['Mi grafo'].edges.length,8));
      const familySelect=experimentAgain.querySelector('[aria-label="Familia de grafos"]');
      check('Los ejemplos fijos no muestran parámetros inoperantes',()=>assert.equal(experimentAgain.querySelectorAll('.graph-generator input[type="range"]').length,0));
      await act(async()=>{familySelect.value='cycle';familySelect.dispatchEvent(new window.Event('change',{bubbles:true}));});
      const nRange=experimentAgain.querySelector('.graph-generator input[type="range"]');
      check('El generador de ciclos exige al menos tres vértices',()=>assert.equal(nRange.min,'3'));
      await act(async()=>{Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(nRange,'3');nRange.dispatchEvent(new window.Event('input',{bubbles:true}));});
      await click([...experimentAgain.querySelectorAll('button')].find(b=>b.textContent==='Generar grafo'));
      check('El control genera el ciclo solicitado',()=>assert.equal(experimentAgain.querySelectorAll('.graph-vertex').length,3));
      continue;
    }
    await click(document.getElementById('tab-experimenta'));
    check(`Simulador pendiente: ${lab.id}`, () => assert.match(text(), /pendiente de implementación/));
    await click(document.getElementById('tab-desafios'));
    check(`Desafíos pendientes: ${lab.id}`, () => assert.match(text(), /pendientes de implementación/));
    await click(document.getElementById('tab-practica'));
    const input = document.getElementById('answer');
    const enter = async (value) => act(async () => {
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(input, value);
      input.dispatchEvent(new window.Event('input', { bubbles: true }));
    });
    const submit = async () => act(async () => document.querySelector('form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true })));
    await enter('incorrecta'); await submit();
    check(`Retroalimentación incorrecta: ${lab.id}`, () => assert.match(document.querySelector('[role="status"]').textContent, /Aún no es correcto/));
    await enter(lab.answer); await submit();
    check(`Respuesta correcta y progreso: ${lab.id}`, () => {
      assert.match(document.querySelector('[role="status"]').textContent, /¡Correcto!/);
      assert.ok(JSON.parse(localStorage.getItem('discretalab-progress')).includes(lab.id));
    });
  }
  await go('/grafos?tab=aprende');
  await act(async () => document.getElementById('tab-aprende').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })));
  check('Navegación de pestañas por teclado', () => assert.equal(document.querySelector('[aria-selected="true"]').id, 'tab-experimenta'));
  await go('/acerca');
  check('Acerca del Proyecto', () => assert.match(text(), /Universidad Nacional Santiago Antúnez de Mayolo/));
  await go('/guia');
  check('Guía de Uso', () => assert.match(document.querySelector('h1').textContent, /Guía de Uso/));
  await go('/no-existe');
  check('Ruta desconocida', () => assert.match(text(), /Página no encontrada/));
  localStorage.setItem('discretalab-progress', 'null');
  check('Recuperación ante progreso local inválido', () => assert.deepEqual(readProgress(), []));
  await go('/');
  await click(document.querySelector('[aria-label="Abrir menú"]'));
  check('Apertura del menú lateral', () => assert.ok(document.querySelector('.sidebar.is-open')));
  await act(async () => document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
  check('Cierre del menú con Escape', () => assert.equal(document.querySelector('.sidebar.is-open'), null));
  console.log(`\n${passed} comprobaciones correctas.`);
} finally {
  if (root) await act(async () => root.unmount());
  await server.close();
  dom.window.close();
}
