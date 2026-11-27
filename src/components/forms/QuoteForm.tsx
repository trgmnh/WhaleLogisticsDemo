'use client'

import { useActionState } from 'react'

import { requestQuote, type FormState } from '@/app/actions/forms'

const modes = [
  { value: 'fcl', label: 'Full container' },
  { value: 'lcl', label: 'Shared container' },
  { value: 'air', label: 'Air' },
  { value: 'unsure', label: 'Advise me' },
]

export function QuoteForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(requestQuote, null)

  if (state?.ok) {
    return (
      <div className="quote-card quote-card--done" role="status">
        <h3 className="h3">Request received</h3>
        <p>{state.message}</p>
      </div>
    )
  }

  return (
    <form className="quote-card" action={action} noValidate>
      <fieldset className="field">
        <legend>I want to</legend>
        <div className="pick">
          <label>
            <input type="radio" name="direction" value="import" defaultChecked />
            <span>Import</span>
          </label>
          <label>
            <input type="radio" name="direction" value="export" />
            <span>Export</span>
          </label>
        </div>
      </fieldset>
      <fieldset className="field">
        <legend>How</legend>
        <div className="pick">
          {modes.map((m, i) => (
            <label key={m.value}>
              <input type="radio" name="mode" value={m.value} defaultChecked={i === 0} />
              <span>{m.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <div className="field">
          <label htmlFor="q-origin">From</label>
          <input id="q-origin" name="origin" placeholder="e.g. Ningbo, China" />
        </div>
        <div className="field">
          <label htmlFor="q-dest">To</label>
          <select id="q-dest" name="destination" defaultValue="Sydney">
            <option>Sydney</option>
            <option>Melbourne</option>
            <option>Brisbane</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="q-goods">What are the goods, and roughly how much?</label>
        <input id="q-goods" name="goods" placeholder="e.g. outdoor furniture, 2 x 40HC" />
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="q-name">Full name</label>
          <input id="q-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="q-company">Company</label>
          <input id="q-company" name="company" autoComplete="organization" required />
        </div>
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="q-email">Work email</label>
          <input id="q-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="q-phone">Phone</label>
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      {state && !state.ok ? (
        <p className="form-msg" role="alert">
          {state.message}
        </p>
      ) : null}
      <button type="submit" className="btn btn--primary btn--lg" disabled={pending}>
        {pending ? 'Sending request' : 'Request a quote'}
      </button>
    </form>
  )
}
