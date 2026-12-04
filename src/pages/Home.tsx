import { motion } from 'framer-motion'
import { useI18n } from '../lib/i18n'
export default function Home() {
  const { t } = useI18n()
  return <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl p-10 bg-gradient-to-br from-sky-cyan via-sky to-sky-soft shadow-lg">
    <h1 className="text-4xl md:text-6xl font-extrabold">{t('title')}</h1><p className="mt-3 text-lg">{t('sub')}</p></motion.section>
}
