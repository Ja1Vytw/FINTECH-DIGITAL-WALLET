import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/app/shared/components/Button'

export function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-white dark:bg-[#0f172a] flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <p className="text-8xl font-bold text-primary/20 dark:text-primary/30" aria-hidden>404</p>
        <h1 className="text-2xl font-bold text-[#1f2937] dark:text-[#f9fafb] mt-4">
          {t('errors.pageNotFound')}
        </h1>
        <p className="text-[#6b7280] dark:text-[#9ca3af] mt-2">
          {t('errors.pageNotFoundDescription')}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2"
            aria-label={t('common.back')}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            {t('common.back')}
          </Button>
          <Button
            onClick={() => navigate('/home')}
            className="inline-flex items-center gap-2"
            aria-label={t('navigation.home')}
          >
            <Home className="w-4 h-4" aria-hidden />
            {t('navigation.home')}
          </Button>
        </div>
      </div>
    </main>
  )
}
