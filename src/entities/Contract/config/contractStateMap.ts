import { SrmContractStatus } from 'src/__generated__/globalTypes'

type StateType = 'active' | 'inactive'

export const CONTRACT_STATE_MAP: Record<StateType, SrmContractStatus[]> = {
  active: [SrmContractStatus.ACTIVE],
  inactive: [SrmContractStatus.EXPIRED, SrmContractStatus.CLOSED],
}
