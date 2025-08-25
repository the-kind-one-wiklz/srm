import { useContext } from 'react'

import { DownloadTasksContext } from './DownloadTasksContext'

export const useDownloadTasksContext = () => useContext(DownloadTasksContext)
