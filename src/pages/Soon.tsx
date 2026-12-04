import { useLocation } from 'react-router-dom'
import { useI18n } from '../lib/i18n'
export default function Soon() { const { t } = useI18n(); const { pathname } = useLocation()
  return <div className="p-8 rounded-2xl bg-white shadow"><h2 className="text-2xl font-bold">{pathname}</h2><p className="text-slate-500">{t('soon')}</p></div> }
