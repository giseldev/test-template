import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { BaseTemplate } from '@/templates/BaseTemplate';

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'RootLayout' });

  return (
    <BaseTemplate
      leftNav={
        <>
          <li>
            <Link href={`/${locale}/dashboard`}>
              {t('dashboard_link')}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/servicios`}>
              {t('servicios_link')}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/pagos`}>
              {t('pagos_link')}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/cotizaciones`}>
              {t('cotizaciones_link')}
            </Link>
          </li>
          <li>
            <Link href={`/${locale}/configuracion`}>
              {t('configuracion_link')}
            </Link>
          </li>



        </>
      }
      rightNav={
        <>
          <li>
            <button>{t('sign_out')}</button>
          </li>
        </>
      }
    >
      {children}
    </BaseTemplate>
  );
}
