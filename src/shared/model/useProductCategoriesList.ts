import type { NonNullableNodeArray } from '@ecom-web/react-backoffice-ui'
import { filterQueryData } from '@ecom-web/react-gql'
import { useCallback, useEffect, useMemo, useState } from 'react'

import type { GetProductCategoriesQuery } from '../api/getProductCategories/__generated__/getProductCategories'

import { useGetAllProductCategoriesQuery } from './useGetAllProductCategoriesQuery'

type CategoriesType = NonNullableNodeArray<GetProductCategoriesQuery['srmProductCategories']>

type UseProductCategoriesListType = (searchQuery?: string) => {
  loading: boolean
  categories: CategoriesType
}
export const useProductCategoriesList: UseProductCategoriesListType = (searchQuery = '') => {
  const [isLoading, setIsLoading] = useState(true)
  const [categories, setCategories] = useState<CategoriesType>([])

  const { makeQuery } = useGetAllProductCategoriesQuery({
    fetchPolicy: 'cache-first',
  })

  const getProductCategories = useCallback(async () => {
    const { data } = await makeQuery({ fetchAll: true })

    setCategories(filterQueryData(data.srmProductCategories))

    setIsLoading(false)
  }, [makeQuery])

  useEffect(() => {
    void getProductCategories()
    // eslint-disable-next-line
  }, [])

  const filteredCategoriesBySearchQuery = useMemo(
    () => categories.filter((cat) => cat.name.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase().trim())),
    [categories, searchQuery],
  )

  return {
    loading: isLoading,
    categories: filteredCategoriesBySearchQuery,
  }
}
