import { getHeader, getServices } from '@/lib/cms'

import { HeaderBar } from './HeaderBar'

export async function SiteHeader() {
  const [header, services] = await Promise.all([getHeader(), getServices()])
  return <HeaderBar {...header} services={services} />
}
