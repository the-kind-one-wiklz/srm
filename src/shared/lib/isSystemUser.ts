import type { SystemUserFragment } from '../api/getUsers/__generated__/getUsers'

export const isSystemUser = (author: unknown): author is SystemUserFragment =>
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  (author as SystemUserFragment)?.__typename === 'SrmSystemUser'
