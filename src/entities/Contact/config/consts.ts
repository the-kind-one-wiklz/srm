import type { SrmContactPerson } from 'src/__generated__/globalTypes'

export const DEFAULT_CONTACT: Omit<SrmContactPerson, '__typename' | 'id'> = {
  name: '',
  jobTitle: '',
  phone: '',
  email: '',
  comments: '',
}
