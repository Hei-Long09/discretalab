import { useMemo, useState } from 'react';
import { generate } from '../generators';
import type { Graph } from '../types';
import GraphCanvas from './GraphCanvas';
const names=['Simple','Multigrafo','Pseudografo','Dirigido','No dirigido','Ponderado','No ponderado','Completo','Regular','Bipartito','Bipartito completo','Conexo','No conexo','Nulo','Cíclico','Acíclico','Árbol','Bosque','Plano'];
function example(name:string):{graph:Graph;description:string}{let graph=generate('path',5);let description='Camino simple de cinco vértices, sin lazos ni aristas paralelas.';
if(name==='Multigrafo'||name==='Pseudografo'){graph=generate('bridges');description='Dos pares de regiones tienen aristas paralelas identificadas individualmente.';if(name==='Pseudografo'){graph.edges.push({id:'lazo',source:'v3',target:'v3',weight:1});description+=' Además hay un lazo en D, que aporta 2 a su grado.';}}
if(name==='Dirigido'){graph.directed=true;description='Los arcos van de A a B, de B a C, de C a D y de D a E. No permiten recorrer la conexión al revés.';}
if(name==='Ponderado'||name==='No ponderado'){graph=generate('example');graph.weighted=name==='Ponderado';description=graph.weighted?'Cada conexión tiene un costo. Una ruta de pocas aristas no necesariamente tiene peso mínimo.':'Para el análisis no ponderado, cada arista tiene costo unitario; no se muestran pesos.';}
if(name==='Completo'){graph=generate('complete',5);description='K₅ tiene 5 vértices, 10 aristas y grado 4 en cada vértice.';}
if(name==='Regular'){graph=generate('cycle',6);description='C₆ es 2-regular: cada vértice tiene grado 2. No es completo.';}
if(name==='Bipartito'||name==='Bipartito completo'){graph=generate('bipartite',3,2);description='Las dos partes tienen tamaños 3 y 2. No hay aristas internas.';if(name==='Bipartito'){graph.edges=graph.edges.slice(0,-1);description+=' Se omitió una conexión cruzada: sigue siendo bipartito, pero no es completo entre partes.';}else description+=' K₃,₂ posee las 6 conexiones cruzadas.';}
if(name==='No conexo'||name==='Bosque'){graph.edges=graph.edges.filter(e=>e.id!=='e1');description='Dos caminos disjuntos forman un bosque y un grafo no conexo. No existen ciclos.';}
if(name==='Nulo'){graph.edges=[];description='Cinco vértices aislados y ninguna arista. Aquí distinguimos este grafo nulo del grafo vacío sin vértices.';}
if(name==='Cíclico'){graph=generate('cycle',5);description='C₅ contiene un ciclo de cinco aristas. Es conexo pero no es un árbol.';}
if(name==='Acíclico')description='P₅ no tiene ciclos. En un no dirigido finito, acíclico significa bosque; al ser conexo también es árbol.';
if(name==='Árbol'){graph=generate('binary',7);description='Árbol de siete vértices y seis aristas. Tomando A como raíz, hay niveles 0, 1 y 2; la altura es 2.';}
if(name==='Conexo')description='Todo par de vértices del camino está unido por un camino. Hay una sola componente.';
if(name==='Plano'){graph=generate('complete',4);const points=[[150,380],[650,380],[400,60],[400,255]];graph.vertices=graph.vertices.map((v,i)=>({...v,x:points[i][0],y:points[i][1]}));description='Esta representación de K₄ no tiene cruces: tres vértices exteriores forman un triángulo y el cuarto está dentro. K₄ es planar.';}
return {graph,description};}
export default function GraphAtlas(){const [name,setName]=useState('Simple');const result=useMemo(()=>example(name),[name]);return <section className="graph-panel"><div className="panel-title"><h3>Atlas visual de 19 tipos de grafos</h3><label>Tipo<select aria-label="Tipo del atlas" value={name} onChange={e=>setName(e.target.value)}>{names.map(name=><option key={name}>{name}</option>)}</select></label></div><GraphCanvas graph={result.graph} showDegrees/><p>{result.description}</p></section>;}
