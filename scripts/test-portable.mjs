import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM, VirtualConsole } from 'jsdom';

const html = await readFile('dist-portable/index.html', 'utf8');
const errors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on('jsdomError', error => errors.push(error));
// JSDOM does not execute module scripts. The production entry has no remaining
// imports/exports; execute that exact bundle as a classic script for this smoke test.
const entry = html.match(/<script type="module">([\s\S]*?)<\/script>/);
assert.ok(entry, 'El HTML debe incluir el código de la aplicación');
// Modules run after HTML parsing; preserve that timing by moving this classic
// equivalent after the root element.
const executable = html.replace(entry[0], '').replace('</body>', () => `<script>${entry[1]}</script></body>`);
const dom = new JSDOM(executable, {
  url: 'file:///DiscretaLab/index.html',
  pretendToBeVisual: true,
  runScripts: 'dangerously',
  virtualConsole,
  beforeParse(window) {
    window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    window.scrollTo = () => {};
  },
});
try {
  await new Promise(resolve => setTimeout(resolve, 150));
  assert.equal(dom.window.document.querySelectorAll('.lab-card').length, 4, 'La versión autónoma debe mostrar cuatro laboratorios');
  assert.equal(dom.window.document.querySelectorAll('script[src],link[rel="stylesheet"]').length, 0);
  dom.window.document.querySelector('.lab-card[href="#/grafos"]').click();
  for (let i=0;i<50 && dom.window.document.querySelector('h1')?.textContent!=='Teoría de Grafos' && !errors.length;i++) {
    await new Promise(resolve => setTimeout(resolve, 40));
  }
  if (errors.length) console.error(errors.map(error => error.stack || error.message).join('\n'));
  assert.equal(dom.window.document.querySelector('h1')?.textContent, 'Teoría de Grafos');
  dom.window.document.querySelector('a[href="#/logica"]').click();
  for(let i=0;i<50&&dom.window.document.querySelector('h1')?.textContent!=='Lógica Proposicional';i++)await new Promise(resolve=>setTimeout(resolve,40));
  assert.equal(dom.window.document.querySelector('h1')?.textContent,'Lógica Proposicional');
  assert.equal(dom.window.document.querySelectorAll('.logic-unit').length,15);
  dom.window.document.getElementById('logic-tab-experimenta').click();
  await new Promise(resolve=>setTimeout(resolve,40));
  const panel=()=>dom.window.document.querySelector('#logic-panel > div:not([hidden])');
  assert.equal(panel().querySelectorAll('.logic-tool-card').length,11);
  panel().querySelector('.logic-tool-card').click();
  await new Promise(resolve=>setTimeout(resolve,40));
  assert.ok(panel().querySelector('.truth-table'));
  dom.window.document.querySelector('[aria-label="Activar modo oscuro"]').click();
  await new Promise(resolve => setTimeout(resolve, 50));
  assert.equal(dom.window.document.documentElement.dataset.theme, 'dark');
  assert.deepEqual(errors.map(e => e.message), [], 'No debe haber errores de ejecución');
  console.log('OK · HTML autónomo: portada, navegación, tema sin almacenamiento y recursos integrados.');
} finally {
  dom.window.close();
}
