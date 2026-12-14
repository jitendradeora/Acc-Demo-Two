import Script from 'next/script'

/** Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is configured. */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.replace(/[^a-zA-Z0-9_-]/g, '')
  if (!id) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(id)});`}
      </Script>
    </>
  )
}
