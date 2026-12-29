import { Check, Copy, Link, MessageCircle, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { t } from '../i18n'
import { copy, pageUrl, telegramUrl, whatsappUrl } from '../lib/share'
import { Button, buttonClass } from './Button'

type Status = 'idle' | 'text' | 'link' | 'failed'

export function Share({ percent }: { percent: number }) {
  const [status, setStatus] = useState<Status>('idle')
  const text = t.share.text(percent)
  const url = pageUrl()

  useEffect(() => {
    if (status !== 'text' && status !== 'link') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const run = async (kind: 'text' | 'link') =>
    setStatus((await copy(kind === 'text' ? `${text}\n${url}` : url)) ? kind : 'failed')

  return (
    <div id="share-panel" className="mt-4 bg-sheet p-5 sm:p-6">
      <p className="font-mono leading-snug select-all">{text}</p>
      <p className="mt-2 text-sm [overflow-wrap:anywhere] text-brass select-all">{url}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a className={buttonClass('outline')} href={telegramUrl(text, url)} target="_blank" rel="noreferrer">
          <Send size={18} aria-hidden="true" /> {t.share.telegram}
        </a>
        <a className={buttonClass('outline')} href={whatsappUrl(text, url)} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> {t.share.whatsapp}
        </a>
        <Button variant="outline" onClick={() => run('text')}>
          {status === 'text' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {status === 'text' ? t.share.copied : t.share.copyText}
        </Button>
        <Button variant="outline" onClick={() => run('link')}>
          {status === 'link' ? <Check size={18} aria-hidden="true" /> : <Link size={18} aria-hidden="true" />}
          {status === 'link' ? t.share.copied : t.share.copyLink}
        </Button>
      </div>
      <p role="status" className={status === 'failed' ? 'mt-4 text-sm text-brass' : 'sr-only'}>
        {status === 'failed' ? t.share.failed : status === 'idle' ? '' : t.share.copied}
      </p>
    </div>
  )
}
