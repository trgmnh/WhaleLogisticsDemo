'use client'

import { useActionState } from 'react'

import { subscribe, type FormState } from '@/app/actions/forms'

export function BriefingForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, null)
  return (
    <form className="briefing" action={action}>
      <h2>The importer briefing</h2>
      <p>Capacity, rates, blank sailings and customs changes. Once a month, written by our team.</p>
      <label htmlFor="briefing-email" className="sr-only">
        Work email
      </label>
      <div className="briefing__row">
        <input
          id="briefing-email"
          type="email"
          name="email"
          placeholder="Work email"
          autoComplete="email"
          required
        />
        <button type="submit" className="btn btn--primary" disabled={pending}>
          {pending ? 'Subscribing' : 'Subscribe'}
        </button>
      </div>
      <p className="form-msg" role="status" data-ok={state?.ok}>
        {state?.message}
      </p>
    </form>
  )
}
