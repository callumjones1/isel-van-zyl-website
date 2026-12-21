import PageHeader from '@/components/PageHeader'
import SectionLinks from '@/components/SectionLinks'

export const metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <div className="max-w-site mx-auto px-6 py-16">
        <SectionLinks
          items={[
            { label: 'PhD', href: '/projects/phd', description: 'Current doctoral research.' },
            { label: 'Past Projects', href: '/projects/past', description: 'Earlier research and professional projects.' },
          ]}
        />
      </div>
    </>
  )
}
