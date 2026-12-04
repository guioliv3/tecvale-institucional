import type { Empreendimento } from './empreendimentos'

const statusOrder: Record<Empreendimento['status'], number> = {
  'Lançamento': 0,
  'Em obras': 1,
  'Entregue': 2,
}

export function orderEmpreendimentos<T extends Pick<Empreendimento, 'status' | 'deliveryDate' | 'launchYear'>>(projects: T[], priority: 'date' | 'status' = 'date') {
  const year = (project: T) => Number(project.deliveryDate?.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? project.launchYear ?? 0)

  return projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) =>
      (priority === 'status'
        ? statusOrder[a.project.status] - statusOrder[b.project.status] || year(b.project) - year(a.project)
        : year(b.project) - year(a.project) || statusOrder[a.project.status] - statusOrder[b.project.status])
      || a.index - b.index,
    )
    .map(({ project }) => project)
}
