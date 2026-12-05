import Calculator from './Calculator'
import type { Metadata } from 'next'
import { SITE_URL } from '../../../lib/site-config'
import { isToolPublished } from '../../../lib/calculators'

export async function generateMetadata(): Promise<Metadata> {
  const published = isToolPublished('fuel-range')
  return {
    title: 'Arctic Drive Fuel Range Calculator — Load & Terrain',
    description:
      'Estimate Arctic Drive range from tank size, load weight, terrain and reserve, then see how many 20 L jerrycans the next leg needs.',
    alternates: { canonical: `${SITE_URL}/calculators/fuel-range` },
    ...(published ? {} : { robots: { index: false } }),
  }
}

export default function Page() {
  return <Calculator />
}
