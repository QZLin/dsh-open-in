import { targetRowLabel, type OpenInRowsProps } from './rows.tsx'
import type { TargetSummary } from '../types.ts'

/** Small structural boundary avoids importing a package absent on older DSH. */
export interface WorkspaceContextMenus {
  register(entry: {
    id: string
    target: 'workspace'
    order: number
    resolve: (target: { path: string; displayTitle: string }) => {
      id: string
      label: string
      run: () => Promise<void>
    }[]
  }): () => void
}

export interface SessionContextMenus {
  register(entry: {
    id: string
    target: 'session'
    order: number
    resolve: (target: { sessionId: string; displayTitle: string }) => {
      id: string
      label: string
      run: () => Promise<void>
    }[]
  }): () => void
}

export interface SessionListSnapshot {
  byId: Readonly<Record<string, {
    cwd?: string
    projectionValues?: { workingDirectory?: unknown }
  } | undefined>>
}

export function installWorkspaceContextMenu(
  menus: WorkspaceContextMenus,
  targets: () => readonly TargetSummary[],
  t: OpenInRowsProps['t'],
  open: (id: string, path: string) => Promise<void>,
): () => void {
  return menus.register({
    id: 'dsh-open-in', target: 'workspace', order: 200,
    resolve: ({ path }) => path === '' ? [] : targets().map(target => ({
      id: target.id,
      label: target.label || targetRowLabel(target.id, t),
      run: () => open(target.id, path),
    })),
  })
}

export function installSessionContextMenu(
  menus: SessionContextMenus,
  targets: () => readonly TargetSummary[],
  t: OpenInRowsProps['t'],
  sessions: () => SessionListSnapshot,
  open: (id: string, path: string) => Promise<void>,
): () => void {
  return menus.register({
    id: 'dsh-open-in', target: 'session', order: 200,
    resolve: ({ sessionId }) => {
      const session = sessions().byId[sessionId]
      const projected = session?.projectionValues?.workingDirectory
      const path = typeof projected === 'string' ? projected : session?.cwd
      if (path === undefined || path === '') return []
      return targets().map(target => ({
        id: target.id,
        label: target.label || targetRowLabel(target.id, t),
        run: () => open(target.id, path),
      }))
    },
  })
}
