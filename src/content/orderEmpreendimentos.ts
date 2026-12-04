import type { Empreendimento } from './empreendimentos'

const statusOrder: Record<Empreendimento['status'], number> = {
  'Lançamento': 0,
  'Em obras': 1,
  'Entregue': 2,
}

export function orderEmpreendimentos(projects: Empreendimento[]) {
  return projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) =>
      (b.project.launchYear ?? 0) - (a.project.launchYear ?? 0)
      || statusOrder[a.project.status] - statusOrder[b.project.status]
      || a.index - b.index,
    )
    .map(({ project }) => project)
}
