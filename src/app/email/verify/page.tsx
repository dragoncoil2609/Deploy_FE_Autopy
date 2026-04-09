'use client'

import { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { config } from '@/lib/config/config'

function VerifyLogic() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  useEffect(() => {
    if (token) {
      window.location.href = `${config.api.baseUrl}/api/email/verify?token=${token}`
    } else {
      window.location.href = `${config.paths.auth.emailVerified}?success=false&reason=missing-token`
    }
  }, [token])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
      <div style={{ width: '2rem', height: '2rem', border: '3px solid #ccc', borderTopColor: '#333', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      <p style={{ fontSize: '0.875rem', color: '#666' }}>Verifying your email...</p>
    </div>
  )
}

export default function EmailVerifyPage() {
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
      <Suspense fallback={
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <p style={{ fontSize: '0.875rem', color: '#666' }}>Loading...</p>
        </div>
      }>
        <VerifyLogic />
      </Suspense>
    </div>
  )
}
