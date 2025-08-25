type DownloadFileType = (url: string) => void

export const downloadFile: DownloadFileType = (url) => {
  const a = document.createElement('a')
  a.href = url
  a.setAttribute('rel', 'noreferrer noopener')
  a.click()
  a.remove()
}
