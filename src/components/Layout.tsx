import { NavLink, Outlet } from 'react-router-dom'
import { Key, useI18n } from '../lib/i18n'
const nav: [string, Key][] = [['/', 'home'], ['/skills', 'skills'], ['/academy', 'academy'], ['/workshops', 'workshops'], ['/lab', 'lab'], ['/gallery', 'gallery'], ['/shop', 'shop'], ['/dashboard', 'dashboards'], ['/about', 'about']]
export default function Layout() {
  const { t, lang, setLang } = useI18n()
  return (<>
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-sky-soft"><div className="max-w-6xl mx-auto flex items-center gap-3 px-4 py-2">
      <b className="text-brand text-xl me-auto">✦ ATHAR · أثر</b>
      <nav className="flex gap-1 overflow-x-auto">{nav.map(([to, k]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `px-3 py-1 rounded-full whitespace-nowrap ${isActive ? 'bg-sky-soft text-brand font-semibold' : ''}`}>{t(k)}</NavLink>)}</nav>
      <button className="px-3 py-1 rounded-full border border-sky text-brand" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'EN' : 'ع'}</button>
    </div></header>
    <main className="max-w-6xl mx-auto p-4"><Outlet /></main></>)
}
