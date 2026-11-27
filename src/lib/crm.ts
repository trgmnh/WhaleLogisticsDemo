/*
 * CRM hand-off for form submissions. Forms call sendToCrm (see
 * src/app/actions/forms.ts). Planned: HubSpot. The body below only logs, so
 * nothing is stored until HubSpot is connected here.
 */

export type CrmRecord =
  | { kind: 'quote-request'; fields: Record<string, string> }
  | { kind: 'briefing-subscribe'; email: string }

export async function sendToCrm(record: CrmRecord): Promise<void> {
  console.info('[crm:not-connected]', record)
}
