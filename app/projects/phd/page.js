import PageHeader from '@/components/PageHeader'
import data from '@/data/projects.json'

export const metadata = { title: 'PhD' }

export default function PhdPage() {
  const { phd } = data
  return (
    <>
      <PageHeader eyebrow="Projects · PhD" title={phd.title} />
      <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-8 max-w-3xl">
          {phd.summary.map((p, i) => (
            <p key={i} className="type-body mb-6">{p}</p>
          ))}
        </div>
        <dl className="md:col-span-4 space-y-6">
          <div>
            <dt className="type-label text-muted mb-1">Institution</dt>
            <dd className="type-body">{phd.institution}</dd>
          </div>
          <div>
            <dt className="type-label text-muted mb-1">Supervisors</dt>
            <dd className="type-body">{phd.supervisors}</dd>
          </div>
          <div>
            <dt className="type-label text-muted mb-1">Funding</dt>
            <dd className="type-body">{phd.funding}</dd>
          </div>
          <div>
            <dt className="type-label text-muted mb-1">Years</dt>
            <dd className="type-body">{phd.years}</dd>
          </div>
        </dl>
      </div>
    </>
  )
}
