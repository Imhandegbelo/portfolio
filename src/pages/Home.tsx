import { useEffect } from 'react'
import { FeaturedProjects } from '../sections/FeaturedProjects'
import { Hero } from '../sections/Hero'
import { ExperienceTimeline } from '../sections/ExperienceTimeline'
import { SkillsGrid } from '../sections/SkillsGrid'
import { Stats } from '../sections/Stats'
import { site } from '../data/site'

export function Home() {
  useEffect(() => {
    document.title = `${site.name} — ${site.role}`
  }, [])

  return (
    <>
      <Hero />
      <Stats />
      <SkillsGrid />
      <ExperienceTimeline />
      <FeaturedProjects />
    </>
  )
}
