/* eslint-disable */
import * as Types from 'src/__generated__/globalTypes'

import { gql } from '@apollo/client'
export type DownloadTaskFragment = {
  __typename?: 'SrmDownloadTask'
  id: string
  name: string
  status: Types.SrmDownloadTaskStatus
  fileSize?: number | null
  createdAt: string
  plannedAt: string
  startedAt?: string | null
  finishedAt?: string | null
  failedAt?: string | null
  link?: string | null
  error?: { __typename?: 'SrmError'; code: Types.SrmErrorCode } | null
}

export const DownloadTaskFragmentDoc = gql`
  fragment downloadTask on SrmDownloadTask {
    id
    name
    status
    fileSize
    createdAt
    plannedAt
    startedAt
    finishedAt
    failedAt
    link
    error {
      code
    }
  }
`
