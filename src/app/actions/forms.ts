'use server'

/**
 * Form handlers. Forms are validated here, then passed to `sendToCrm`.
 *
 * Planned: HubSpot, through src/lib/crm.ts.
 */

import { sendToCrm } from '@/lib/crm'

export type FormState = { ok: boolean; message: string } | null

const str = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v.trim() : '')
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export async function requestQuote(_prev: FormState, data: FormData): Promise<FormState> {
  const name = str(data.get('name'))
  const company = str(data.get('company'))
  const email = str(data.get('email'))
  if (!name || !company || !isEmail(email)) {
    return { ok: false, message: 'Add your name, company and a valid work email so we can reply.' }
  }
  await sendToCrm({
    kind: 'quote-request',
    fields: {
      direction: str(data.get('direction')),
      mode: str(data.get('mode')),
      origin: str(data.get('origin')),
      destination: str(data.get('destination')),
      goods: str(data.get('goods')),
      name,
      company,
      email,
      phone: str(data.get('phone')),
    },
  })
  return {
    ok: true,
    message: `Thanks, ${name.split(' ')[0]}. A specialist will reply within one business day.`,
  }
}

export async function subscribe(_prev: FormState, data: FormData): Promise<FormState> {
  const email = str(data.get('email'))
  if (!isEmail(email)) return { ok: false, message: 'Enter a valid work email.' }
  await sendToCrm({ kind: 'briefing-subscribe', email })
  return { ok: true, message: 'Subscribed. The next briefing goes out at the start of the month.' }
}
