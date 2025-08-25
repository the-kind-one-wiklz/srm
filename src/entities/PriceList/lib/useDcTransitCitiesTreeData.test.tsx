import { MockedProvider } from '@apollo/client/testing'
import { renderHook, waitFor } from '@testing-library/react'
import type { FC, PropsWithChildren } from 'react'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import { type UseDcTransitCitiesTreeDataPropsType, useDcTransitCitiesTreeData } from './useDcTransitCitiesTreeData'

const emptyTreeDataParams: UseDcTransitCitiesTreeDataPropsType = {
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: [],
  },
}

const filledTreeDataParams: UseDcTransitCitiesTreeDataPropsType = {
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: [
      'dd475a69-9903-4f6c-9f99-c3d7e2cdca14_511e8115-471c-41fe-a557-c99e8f5015ce',
      'e5bb67b5-42e8-47be-a700-1a67696d4321_511e8115-471c-41fe-a557-c99e8f5015ce',
      'da1a9dae-f7c5-41fb-98dd-162037ddb866_',
      '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7_c2f9f5c9-c557-4dfc-9cc2-20d982fe5e83',
    ],
  },
  distributionCenters: {
    '511e8115-471c-41fe-a557-c99e8f5015ce': [
      {
        id: 'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e83',
        distributorCode: SrmDistributorCode.SMKT,
        supportsTransit: true,
        cityId: 'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
        targetCityIds: ['dd475a69-9903-4f6c-9f99-c3d7e2cdca14', '3c44397d-3131-411a-b829-c86b0123a497'],
      },
      {
        id: '3fad1d60-f951-4539-a48d-c648703dcd1c',
        distributorCode: SrmDistributorCode.SMKT,
        supportsTransit: false,
        cityId: 'e5bb67b5-42e8-47be-a700-1a67696d4321',
        targetCityIds: [
          '9d221c67-3579-4868-a3ec-69296c00df3a',
          'e5bb67b5-42e8-47be-a700-1a67696d4321',
          '511e8115-471c-41fe-a557-c99e8f5015ce',
        ],
      },
    ],
    'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e82': [
      {
        id: 'b1dcbc6f-4f99-4c8c-90c3-5821a1de01a0',
        distributorCode: SrmDistributorCode.SMKT,
        supportsTransit: false,
        cityId: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
        targetCityIds: ['9753f709-b897-4c86-a5d5-bcdacf5677f5'],
      },
    ],
  },
}

const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  return (
    <MockedProvider mocks={[fetchDistributionCentersMock, getCitiesMock, fetchDarkstoresMock]}>
      {children}
    </MockedProvider>
  )
}

describe('useDcTransitCitiesTreeData', () => {
  describe('режим просмотра', () => {
    test('возвращает пустой массив при пустой географии', async () => {
      const { result } = renderHook(() => useDcTransitCitiesTreeData({ ...emptyTreeDataParams, readonly: true }), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      await waitFor(() => expect(result.current.treeData).toHaveLength(0))
    })

    test('возвращает правильную структуру дерева', async () => {
      const { result } = renderHook(() => useDcTransitCitiesTreeData({ ...filledTreeDataParams, readonly: true }), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData).toMatchSnapshot()
    })
  })

  describe('режим редактирования', () => {
    test('возвращает правильную структуру дерева', async () => {
      const { result } = renderHook(() => useDcTransitCitiesTreeData(filledTreeDataParams), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData).toMatchSnapshot()
    })

    test("при пустой географии нет элементов в состоянии 'on/half'", async () => {
      const { result } = renderHook(() => useDcTransitCitiesTreeData(emptyTreeDataParams), { wrapper: Wrapper })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData.filter(({ state }) => state === 'on' || state === 'half')).toHaveLength(0)
    })
  })
})
