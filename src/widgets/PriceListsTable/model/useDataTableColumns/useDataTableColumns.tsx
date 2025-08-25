import { type DataTableColumnType, Text } from '@ecom-web/react-backoffice-ui'
import { useCallback, useMemo, useState } from 'react'

import { SrmOperationCode, SrmPriceListSource } from 'src/__generated__/globalTypes'
import { type PriceListFragment, PriceListStatusBadge } from 'src/entities/PriceList'
import type { GeneratePriceListLinkType } from 'src/features/priceList/аctivatePriceList'
import { getAuthorName } from 'src/shared/lib/getAuthorName'
import { getDateCell } from 'src/shared/lib/getDateCell'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { usePermission } from 'src/shared/lib/usePermission/usePermission'
import { ArrayCell } from 'src/shared/ui/ArrayCell/ArrayCell'
import { DeliverySchemaCodeText } from 'src/shared/ui/DeliverySchemaCodeText'

import { I18N_ROOT_KEY } from '../../config/consts'
import { ControlCell } from '../../ui/ControlCell'
import { GeographyCell } from '../../ui/GeographyCell'
import { NameCell } from '../../ui/NameCell'
import { WarningsCell } from '../../ui/WarningsCell/WarningsCell'

import styles from './useDataTableColumns.scss'

type ColumnType = DataTableColumnType<PriceListFragment>

type UseDataTableColumnsType = (options: {
  refetch(): void
  generatePriceListLink: GeneratePriceListLinkType
  contractId: string
}) => {
  columns: ColumnType[]
  isLoading: boolean
}

export const useDataTableColumns: UseDataTableColumnsType = ({ refetch, generatePriceListLink, contractId }) => {
  const { t, I18n } = useI18nProvider(I18N_ROOT_KEY)
  const [isLoading, setLoading] = useState(false)
  const hasPriceListManagementPermission = usePermission({ operation: SrmOperationCode.PRICE_LIST_MANAGEMENT })

  const renderCreatedBy = useCallback(
    ({ createdBy, source }: PriceListFragment) => {
      if (createdBy) {
        return getAuthorName(createdBy)
      }
      return t(`sources.${source}`)
    },
    [t],
  )

  return useMemo(() => {
    const columns: ColumnType[] = [
      ...(hasPriceListManagementPermission
        ? [
            {
              name: 'warnings',
              title: t('headers.warnings'),
              renderBodyCell: (_, { warnings }) => <WarningsCell warnings={warnings} />,
              cellType: 'date',
              headCellAlign: 'center',
              isHiddable: true,
            } as ColumnType,
          ]
        : []),
      {
        name: 'status',
        title: t('headers.status'),
        cellDataPath: 'status',
        cellType: 'status',
        renderBodyCell: (_, { status }) => (status ? <PriceListStatusBadge status={status} /> : null),
        headCellHint: (
          <div className={styles.Tooltip}>
            <I18n path="statusTooltip" />
          </div>
        ),
        isHiddable: true,
      },
      {
        name: 'name',
        title: t('headers.name'),
        cellType: 'name',
        renderBodyCell: (_, { name, source }) => <NameCell name={name} source={source} />,
      },
      {
        name: 'type',
        title: t('headers.type'),
        renderBodyCell: (_, { type }) => t(`types.${type}`),
        isHiddable: true,
        className: styles.Column,
      },
      {
        name: 'categories',
        title: t('headers.categories'),
        renderBodyCell: (_, { productCategories }) =>
          productCategories?.length ? (
            <ArrayCell isNewVersion items={productCategories.map(({ name }) => name)} />
          ) : null,
        isHiddable: true,
        className: styles.Column,
      },
      {
        name: 'deliverySchema',
        title: t('headers.deliverySchema'),
        isHiddable: true,
        className: styles.Column,
        renderBodyCell: (_, { priceListsGeo: { deliverySchemaCode } }) => (
          <Text>
            <DeliverySchemaCodeText isShort code={deliverySchemaCode} />
          </Text>
        ),
      },
      {
        name: 'geography',
        title: t('headers.geography'),
        isHiddable: true,
        className: styles.GeographyCell,
        renderBodyCell: (_, { priceListsGeo }) => <GeographyCell priceListGeo={priceListsGeo} />,
      },
      {
        name: 'startDate',
        title: t('headers.validFrom'),
        cellDataPath: 'startDate',
        cellType: 'date',
        renderBodyCell: (_, { startDate }) => getDateCell(startDate),
        isSortable: true,
        sortName: 'startDate',
      },
      {
        name: 'activationDate',
        title: t('headers.activationDate'),
        cellDataPath: 'activationDate',
        cellType: 'date',
        renderBodyCell: (_, { activationDate }) => getDateCell(activationDate),
        isHiddable: true,
      },
      {
        name: 'endDate',
        title: t('headers.validTo'),
        cellDataPath: 'endDate',
        cellType: 'date',
        renderBodyCell: (_, { endDate }) => getDateCell(endDate),
        isSortable: true,
        sortName: 'endDate',
        isHiddable: true,
      },
      {
        name: 'createdAt',
        title: t('headers.createdOn'),
        cellDataPath: 'createdAt',
        cellType: 'date',
        renderBodyCell: (_, { createdAt, docCreatedAt, source }) =>
          getDateCell(source === SrmPriceListSource.MPSH ? docCreatedAt : createdAt),
        isSortable: true,
        sortName: 'createdAt',
        isHiddable: true,
      },
      {
        name: 'createdBy',
        title: t('headers.createdBy'),
        cellType: 'date',
        renderBodyCell: (_, priceList) => renderCreatedBy(priceList),
        isHiddable: true,
      },
      {
        name: 'control',
        renderBodyCell: (_, data) => (
          <ControlCell
            contractId={contractId}
            data={data}
            generatePriceListLink={generatePriceListLink}
            refetch={refetch}
            onChangeLoading={setLoading}
          />
        ),
        bodyCellWrap: true,
        bodyCellAlign: 'right',
        isImplementationColumn: true,
        className: styles.ControlCell,
      },
    ]

    return {
      columns,
      isLoading,
    }
  }, [
    hasPriceListManagementPermission,
    t,
    I18n,
    isLoading,
    renderCreatedBy,
    contractId,
    generatePriceListLink,
    refetch,
  ])
}
