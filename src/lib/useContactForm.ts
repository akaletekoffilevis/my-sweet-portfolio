import { useCallback, useRef, useState, type FormEvent } from 'react'
import { ApiError, sendMessage } from './api'
import { useSite } from './site'

export type ContactStatus = 'idle' | 'sending' | 'success' | 'error'

export type ContactField = 'name' | 'email' | 'whatsapp' | 'subject' | 'message' | '_hp'

export interface ContactValues {
  name: string
  email: string
  whatsapp: string
  subject: string
  message: string
  _hp: string
}

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>

const EMPTY_VALUES: ContactValues = {
  name: '',
  email: '',
  whatsapp: '',
  subject: '',
  message: '',
  _hp: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function useContactForm() {
  const { content, lang } = useSite()
  const t = content.ui[lang].contact
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<ContactStatus>('idle')
  const [serverError, setServerError] = useState('')
  const startedAt = useRef(Date.now())

  const setField = useCallback((field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (field === 'name' || field === 'email' || field === 'message') {
      setErrors((current) => {
        if (!current[field]) return current
        const next = { ...current }
        delete next[field]
        return next
      })
    }
    setStatus((current) => (current === 'error' ? 'idle' : current))
    setServerError('')
  }, [])

  const reset = useCallback(() => {
    setValues(EMPTY_VALUES)
    setErrors({})
    setStatus('idle')
    setServerError('')
    startedAt.current = Date.now()
  }, [])

  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      const nextErrors: ContactErrors = {}
      if (!values.name.trim()) nextErrors.name = t.errName
      if (!values.email.trim()) nextErrors.email = t.errEmail
      else if (!EMAIL_PATTERN.test(values.email.trim())) nextErrors.email = t.errEmailInvalid
      if (!values.message.trim()) nextErrors.message = t.errMessage

      setErrors(nextErrors)
      if (Object.keys(nextErrors).length > 0) {
        setStatus('idle')
        return
      }

      // Hidden honeypot: silently ignore automated submissions.
      if (values._hp.trim()) return

      setStatus('sending')
      setServerError('')

      try {
        await sendMessage({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject,
          whatsapp: values.whatsapp.trim(),
          message: values.message.trim(),
          _hp: '',
          _ts: String(startedAt.current),
        })
        setStatus('success')
        startedAt.current = Date.now()
      } catch (error) {
        setStatus('error')
        if (error instanceof ApiError) {
          setServerError(error.network ? t.netError : error.message || t.fallbackError)
        } else {
          setServerError(t.fallbackError)
        }
      }
    },
    [t, values],
  )

  return { t, values, errors, status, serverError, setField, reset, submit }
}
