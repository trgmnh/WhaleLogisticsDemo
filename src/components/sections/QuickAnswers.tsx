import { ChevronDown } from 'lucide-react'
import { quickAnswers } from '@/content/site'

export function QuickAnswers({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  return (
    <div className="answers">
      <Heading className="answers__title">Quick answers</Heading>
      <div className="answers__list">
        {quickAnswers.map((qa) => (
          <details key={qa.q}>
            <summary>
              {qa.q}
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <p>{qa.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
