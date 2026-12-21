import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import data from '@/data/publications.json'

export const metadata = { title: 'Papers' }

export default function PapersPage() {
  return (
    <>
      <PageHeader eyebrow="Publications" title="Papers" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={data.papers} />
      </div>
    </>
  )
}
