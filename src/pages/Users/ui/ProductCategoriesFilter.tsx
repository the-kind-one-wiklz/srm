import type { FC } from 'react'

import { ProductCategoriesSelectFilter } from 'src/shared/ui/ProductCategoriesSelectFilter'

interface ProductCategoriesFilterPropsType {
  name: string
  value?: string[]
  onChange(name: string, value: string[]): void
}

export const ProductCategoriesFilter: FC<ProductCategoriesFilterPropsType> = ({ name, value, onChange }) => (
  <ProductCategoriesSelectFilter
    isOptionsEllipsis
    name={name}
    optionsWrapperMinWidth={0}
    value={value}
    onChange={onChange}
  />
)
