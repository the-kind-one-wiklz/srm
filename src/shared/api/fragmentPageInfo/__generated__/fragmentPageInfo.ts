/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
export type PageInfoFragment = { __typename?: 'PageInfo'; hasNextPage: boolean; endCursor?: string | null }

export const PageInfoFragmentDoc = gql`
  fragment pageInfo on PageInfo {
    hasNextPage
    endCursor
  }
`
