import type { Meta, StoryFn } from '@storybook/react'

import { SrmErrorCode } from 'src/__generated__/globalTypes'

import { ImportErrors } from './ImportErrors'

export default {
  title: 'features/importPriceList/ImportErrors',
  component: ImportErrors,
} as Meta<typeof ImportErrors>

const Template: StoryFn<typeof ImportErrors> = (props) => <ImportErrors {...props} />

export const Default = Template.bind({})
Default.args = {
  type: 'common',
}

export const VoidError = Template.bind({})
VoidError.storyName = 'Пустой файл'
VoidError.args = {
  type: 'void',
}

export const MissingColumns = Template.bind({})
MissingColumns.storyName = 'Отсутствующие колонки'
MissingColumns.args = {
  type: 'missing-columns',
  missingColumns: ['Цена'],
}

export const DuplicatedColumns = Template.bind({})
DuplicatedColumns.storyName = 'Дублирующиеся колонки'
DuplicatedColumns.args = {
  type: 'duplicated-columns',
  duplicatedColumns: ['GUID'],
}

export const CommonError = Template.bind({})
CommonError.storyName = 'Универсальная ошибка'
CommonError.args = {
  type: 'common',
}

export const DuplicatedGuidError = Template.bind({})
DuplicatedGuidError.storyName = "Повторяющиеся guid'ы"
DuplicatedGuidError.args = {
  type: 'errors',
  errors: [
    {
      rows: [
        { number: 2, payload: { value: '5fb5e898-8279-419e-bb43-7b6e513c07e9', rows: [2, 3, 6, 9, 10, 11, 12] } },
        { number: 24, payload: { value: '774ea845-0fc3-4a03-a862-dfccb7b940fe', rows: [17, 31, 37] } },
      ],
      columnKey: 'product_guid',
      columnName: 'GUID',
      entityName: 'GUID',
      isCommonError: false,
      ruleType: SrmErrorCode.DUPLICATE_PRODUCT_GUID,
    },
  ],
}

export const ProductNotFoundError = Template.bind({})
ProductNotFoundError.storyName = 'GUID нет в товарном справочнике'
ProductNotFoundError.args = {
  type: 'errors',
  errors: [
    {
      rows: [
        { number: 3, payload: { product_guid: 'a36bb3a4-5d50-4f36-ae25-3bc5593e1356' } },
        { number: 25, payload: { product_guid: '774ea845-0fc3-4a03-a862-dfccb7b940fe' } },
      ],
      columnKey: 'product_guid',
      columnName: 'GUID',
      entityName: 'GUID',
      isCommonError: false,
      ruleType: SrmErrorCode.PRODUCT_NOT_FOUND,
    },
  ],
}

export const PriceRoundingError = Template.bind({})
PriceRoundingError.storyName = 'Округление цены'
PriceRoundingError.args = {
  type: 'errors',
  errors: [
    {
      rows: [
        { number: 2, payload: { value: '123.456' } },
        { number: 5, payload: { value: '78.901' } },
        { number: 12, payload: { value: '45.678' } },
        { number: 15, payload: { value: '12.345' } },
        { number: 22, payload: { value: '78.901' } },
        { number: 27, payload: { value: '34.567' } },
        { number: 31, payload: { value: '45.678' } },
      ],
      columnKey: 'price',
      columnName: 'Цена',
      entityName: 'Цена',
      isCommonError: false,
      ruleType: 'PRICE_ROUNDING',
    },
  ],
}
