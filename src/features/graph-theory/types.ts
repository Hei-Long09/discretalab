export interface Vertex { id: string; label: string; x: number; y: number; color?: string }
export interface Edge { id: string; source: string; target: string; weight: number; color?: string }
export interface Graph { vertices: Vertex[]; edges: Edge[]; directed: boolean; weighted: boolean; multi: boolean }
export interface Step { message: string; current?: string; visited: string[]; frontier: string[]; chosen: string[]; rejected: string[]; activeEdge?: string; distances: Record<string,number>; predecessors: Record<string,string>; total: number; path?: string[]; components?: string[][]; colors?:Record<string,string> }
export interface AlgorithmResult { steps: Step[]; path: string[]; edges: string[]; total: number; error?: string }
export type Algorithm = 'dijkstra'|'bfs'|'dfs'|'prim'|'kruskal'|'hierholzer'|'coloring';
export const palette = ['#7650d8','#0e9f8f','#e78c21','#db4f82','#3479d9','#8a9b23'];
export function colorFor(index:number):string {return palette[index]||['#b84cd4','#6f4f32','#2d8dba','#b0544f','#4d6640','#46359a','#c56817','#289e74','#b2397e','#507fdd','#b3a238','#713e69','#397481','#937959','#7345bf','#b55b91','#658441','#436ad1'][index-palette.length]||'#333333';}
export const labelOf = (g:Graph,id:string) => g.vertices.find(v=>v.id===id)?.label ?? id;
export const weightOf = (g:Graph,e:Edge) => g.weighted ? e.weight : 1;
