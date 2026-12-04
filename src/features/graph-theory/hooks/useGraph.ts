import { useCallback, useState } from 'react';
import type { Graph } from '../types';
export function useGraph(initial:Graph) {
  const [history,setHistory]=useState({past:[] as Graph[],present:initial,future:[] as Graph[]});
  const set=useCallback((next:Graph|((g:Graph)=>Graph))=>setHistory(h=>({past:[...h.past,h.present].slice(-60),present:typeof next==='function'?next(h.present):next,future:[]})),[]);
  return {graph:history.present,set,canUndo:!!history.past.length,canRedo:!!history.future.length,undo:()=>setHistory(h=>h.past.length?{past:h.past.slice(0,-1),present:h.past[h.past.length-1],future:[h.present,...h.future]}:h),redo:()=>setHistory(h=>h.future.length?{past:[...h.past,h.present],present:h.future[0],future:h.future.slice(1)}:h)};
}
