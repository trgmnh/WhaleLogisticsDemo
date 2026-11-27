import { About } from '@/components/sections/About'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Insights } from '@/components/sections/Insights'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { Recognition } from '@/components/sections/Recognition'
import { RoadFreight } from '@/components/sections/RoadFreight'
import { Services } from '@/components/sections/Services'
import { Technology } from '@/components/sections/Technology'
import { getHomeHero, getLatestPosts, getServices } from '@/lib/cms'

export default async function HomePage() {
  const [hero, services, posts] = await Promise.all([
    getHomeHero(),
    getServices(),
    getLatestPosts(3),
  ])

  return (
    <div className="homepage">
      <Hero hero={hero} />
      <About />
      <Services services={services} layout="cards" />
      <RoadFreight />
      <HowItWorks />
      <Technology />
      <Insights posts={posts} />
      <Recognition showWave={false} />
      <QuoteSection />
    </div>
  )
}
