import type { TreeDataItemType } from '@ecom-web/react-backoffice-ui'

type GetCheckboxTreeStateType = (props: {
  isSomeChecked?: boolean
  isEveryChecked: boolean
}) => TreeDataItemType['state']

export const getCheckboxTreeState: GetCheckboxTreeStateType = ({ isSomeChecked, isEveryChecked }) => {
  if (isEveryChecked) {
    return 'on'
  }

  if (isSomeChecked) {
    return 'half'
  }

  return 'off'
}
