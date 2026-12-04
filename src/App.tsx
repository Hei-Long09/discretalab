import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Laboratory from './pages/Laboratory';
import { About, Guide } from './pages/Information';
import { ThemeProvider } from './context/ThemeContext';
import GraphTheoryPage from './features/graph-theory/GraphTheoryPage';
import LogicPage from './features/propositional-logic/LogicPage';
export default function App(){const {pathname}=useLocation();return <ThemeProvider><MotionConfig reducedMotion="user"><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="/grafos" element={<GraphTheoryPage/>}/><Route path="/logica" element={<LogicPage/>}/><Route path="/:labId" element={<Laboratory key={pathname}/>}/><Route path="/acerca" element={<About/>}/><Route path="/guia" element={<Guide/>}/><Route path="*" element={<div className="content-page"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></div>}/></Route></Routes></MotionConfig></ThemeProvider>}

