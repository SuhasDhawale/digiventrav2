'use client'

import { useEffect, useRef, useState } from 'react'
import { Link2 } from 'lucide-react'
import { WhatsAppIcon } from '@/components/site/brand-icons'
import { track } from '@/lib/analytics'

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [shareUrl, setShareUrl] = useState(url)
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    setShareUrl(window.location.href)
    return () => clearTimeout(resetTimer.current)
  }, [url])

  const shareText = encodeURIComponent(`${title} ${shareUrl}`)

  const copyLink = async () => {
    let copied = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl)
        copied = true
      }
    } catch {
      copied = false
    }
    if (!copied) {
      try {
        const area = document.createElement('textarea')
        area.value = shareUrl
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        copied = document.execCommand('copy')
        area.remove()
      } catch {
        copied = false
      }
    }
    if (copied) {
      setStatus('copied')
      track('share', { method: 'copy' })
    } else {
      setStatus('failed')
    }
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold">Share</span>
      <a
        href={`https://wa.me/?text=${shareText}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('share', { method: 'whatsapp' })}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('share', { method: 'linkedin' })}
        className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-accent"
      >
        <Link2 className="size-4" aria-hidden />
        <span aria-live="polite">
          {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy link'}
        </span>
      </button>
    </div>
  )
}
