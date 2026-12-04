import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
const ThemeContext = createContext({ dark: false, toggle: () => {} });
export function ThemeProvider({children}:{children:ReactNode}) { const [dark,setDark] = useState(()=> { try { return localStorage.getItem('discretalab-theme') === 'dark'; } catch { return false; } }); useEffect(()=> { document.documentElement.dataset.theme=dark?'dark':'light'; try { localStorage.setItem('discretalab-theme',dark?'dark':'light'); } catch { /* Storage may be unavailable. */ } },[dark]); return <ThemeContext.Provider value={{dark,toggle:()=>setDark(v=>!v)}}>{children}</ThemeContext.Provider>; }
export const useTheme = () => useContext(ThemeContext);
