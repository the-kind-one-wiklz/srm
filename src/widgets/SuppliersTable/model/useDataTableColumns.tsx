import type { DataTableColumnType } from '@ecom-web/react-backoffice-ui'
import { useMemo } from 'react'

import type { GetSuppliersFragment } from 'src/entities/Supplier'
import { getUserName } from 'src/shared/lib/getUserName'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { IdentifierCell } from 'src/shared/ui/IdentifierCell/IdentifierCell'

import { I18N_ROOT_KEY } from '../config/consts'

type UseDataTableColumnsType = (props: { activeId?: string }) => DataTableColumnType<GetSuppliersFragment>[]

export const useDataTableColumns: UseDataTableColumnsType = ({ activeId }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)

  return useMemo(
    () => [
      {
        name: 'id',
        title: t('headers.id'),
        cellType: 'date',
        renderBodyCell: (_, { id }) => (
          <IdentifierCell fluid backgroundColor={activeId === id ? 'grey_200' : 'grey_100'} id={id} />
        ),
      },
      {
        name: 'name',
        title: t('headers.name'),
        cellDataPath: 'name',
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'enterpriseNumber',
        title: t('headers.enterpriseNumber'),
        cellDataPath: 'enterpriseNumber',
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'categoryManager',
        title: t('headers.categoryManager'),
        renderBodyCell: (_, { categoryManager }) => (categoryManager ? getUserName({ ...categoryManager }) : null),
        cellType: 'name',
        withTextOverflow: true,
        tooltipPlacement: 'top',
      },
      {
        name: 'productCategories',
        title: t('headers.productCategories'),
        renderBodyCell: (_: unknown, { productCategories }) => {
          return productCategories.length ? <ArrayCell items={productCategories.map(({ name }) => name)} /> : null
        },
        cellType: 'name',
      },
    ],
    [t, activeId],
  )
}
