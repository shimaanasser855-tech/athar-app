import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Soon from './pages/Soon'
const pages = ['skills', 'academy', 'workshops', 'lab', 'gallery', 'shop', 'dashboard', 'about', 'contact', 'privacy', 'terms']
export default function App() {
  return <BrowserRouter><Routes><Route element={<Layout />}><Route index element={<Home />} />
    {pages.map(p => <Route key={p} path={p} element={<Soon />} />)}<Route path="*" element={<Soon />} /></Route></Routes></BrowserRouter>
}
