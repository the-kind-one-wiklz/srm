import type { Nullable } from '@ecom-web/react-backoffice-ui'

import type { SystemUserFragment, UserFragment } from '../api/getUsers/__generated__/getUsers'

import { getUserName } from './getUserName'
import { isSystemUser } from './isSystemUser'

type GetAuthorNameType = (author?: Nullable<UserFragment | SystemUserFragment>) => string

export const getAuthorName: GetAuthorNameType = (author) => {
  if (!author) {
    return ''
  }
  if (isSystemUser(author)) {
    return author.name
  }
  return getUserName(author)
}
