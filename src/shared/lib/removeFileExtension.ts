type RemoveFileExtensionType = (name: string) => string

export const removeFileExtension: RemoveFileExtensionType = (name) => name.split('.').slice(0, -1).join('.')
