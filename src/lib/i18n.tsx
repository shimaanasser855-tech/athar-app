import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
type Lang = 'ar' | 'en'
const dict = {
  ar: { home:'الرئيسية', skills:'المهارات', academy:'الأكاديمية', workshops:'الورش', lab:'معمل الإنتاج', gallery:'المعرض', shop:'السوق', dashboards:'اللوحات', about:'عن أثر', title:'من المهارة إلى الإنتاج', sub:'تعلّم. اصنع. اعرض. بِع.', soon:'هذه الصفحة قيد البناء' },
  en: { home:'Home', skills:'Skills', academy:'Academy', workshops:'Workshops', lab:'Production Lab', gallery:'Gallery', shop:'Marketplace', dashboards:'Dashboards', about:'About', title:'From Skill to Production', sub:'Learn. Create. Showcase. Sell.', soon:'This page is under construction' },
}
export type Key = keyof typeof dict.ar
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>(null!)
export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>((localStorage.getItem('lang') as Lang) || 'ar')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem('lang', lang) }, [lang])
  return <Ctx.Provider value={{ lang, setLang, t: k => dict[lang][k] }}>{children}</Ctx.Provider>
}
export const useI18n = () => useContext(Ctx)
