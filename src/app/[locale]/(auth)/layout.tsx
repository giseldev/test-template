import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/libs/I18nRouting';

export default async function AuthLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;

  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body>
        {props.children}
      </body>
    </html>
  );
}
