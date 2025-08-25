import { MockedProvider } from '@apollo/client/testing'
import type {
  StateType,
  TreeDataItemType,
} from '@ecom-web/react-backoffice-ui/dist/types/components/ui/Tree/Tree.types'
import { renderHook, waitFor } from '@testing-library/react'
import type { FC, PropsWithChildren } from 'react'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import { fetchDistributionCentersMock } from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'

import { type UseDcCitiesTreeDataPropsType, useDcCitiesTreeData } from './useDcCitiesTreeData'

const emptyTreeDataParams: UseDcCitiesTreeDataPropsType = {
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: [],
  },
}

const filledTreeDataParams: UseDcCitiesTreeDataPropsType = {
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: ['c4c73f13-a6fd-4362-a314-5e7e00f0c123_', '78ce4650-7bf4-4d75-aeff-cf8846c3e404_'],
  },
  distributionCenters: [
    {
      id: 'c622eeba-8b73-4881-b2bf-c18651c5074d',
      distributorCode: SrmDistributorCode.SMKT,
      supportsTransit: false,
      cityId: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
      targetCityIds: [
        'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
        'a3e0f579-3ca4-4b56-8ab4-fe0ce71ee30c',
        '254bb5af-19f7-4b60-a1d1-89581fd804c6',
      ],
    },
    {
      id: '50602b32-ce73-4ed1-ad47-b2c79490815a',
      distributorCode: SrmDistributorCode.SMKT,
      supportsTransit: false,
      cityId: '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
      targetCityIds: [
        'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
        '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
        '4a5b6135-a52e-4bb8-9e54-0ede4ac35f17',
        '684b02c2-69d9-4843-9c08-e465414e7270',
        '76623012-5c35-4fb9-9b03-80a1af3c0b2c',
        '4d4c5cad-c14f-4cfd-9578-eb764cc35124',
        '2d011966-99b7-4c6a-bf94-dfec9283e969',
      ],
    },
  ],
}

const partialCoverTreeDataParams: UseDcCitiesTreeDataPropsType = {
  readonly: true,
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: ['c4c73f13-a6fd-4362-a314-5e7e00f0c123_', '78ce4650-7bf4-4d75-aeff-cf8846c3e404_'],
  },
  distributionCenters: [
    {
      id: 'c622eeba-8b73-4881-b2bf-c18651c5074d',
      distributorCode: SrmDistributorCode.SMKT,
      supportsTransit: false,
      cityId: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
      targetCityIds: ['c4c73f13-a6fd-4362-a314-5e7e00f0c123'],
    },
    {
      id: '50602b32-ce73-4ed1-ad47-b2c79490815a',
      distributorCode: SrmDistributorCode.SMKT,
      supportsTransit: false,
      cityId: '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
      targetCityIds: ['dd475a69-9903-4f6c-9f99-c3d7e2cdca14'],
    },
  ],
}

const filledTreeDataIdsByState = {
  on: ['c4c73f13-a6fd-4362-a314-5e7e00f0c123_', '78ce4650-7bf4-4d75-aeff-cf8846c3e404_'],
  off: [
    'dd475a69-9903-4f6c-9f99-c3d7e2cdca14_',
    'e5bb67b5-42e8-47be-a700-1a67696d4321_',
    '28db5875-6047-4681-8a36-2c2b65fbd4c9_',
    'af32eab3-8a55-40db-abec-42c6fec4f008_',
    'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1_',
    '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7_',
    '15c3651a-f708-41ea-acd1-ff182435d744_',
    '9753f709-b897-4c86-a5d5-bcdacf5677f5_',
    '11162ab1-6c69-4b88-a009-cb8a3114641c_',
    'ae37238f-9342-4607-baac-787dccb29bff_',
    'ca4c2d33-ab60-4e18-aa0c-65a97c644467_',
    '600fe4f2-8ee8-46ac-9d3d-7b904bad7d2d_',
    'efd31898-7035-40e4-87c1-19f53ccfef72_',
    'f5298c15-18b0-4139-a28e-3cc89c8208b8_',
    '75a0f3db-60f6-48bd-9a44-f808c7a79aea_',
  ],
}

const filledWithTransitTreeDataParams: UseDcCitiesTreeDataPropsType = {
  value: {
    cities: [],
    darkstores: [],
    distributionCenters: [
      'c4c73f13-a6fd-4362-a314-5e7e00f0c123_c622eeba-8b73-4881-b2bf-c18651c5074d',
      '78ce4650-7bf4-4d75-aeff-cf8846c3e404_78ce4650-7bf4-4d75-aeff-cf8846c3e404',
    ],
  },
}

const transitSelectedTreeDataDisabledIds = [
  '78ce4650-7bf4-4d75-aeff-cf8846c3e404_',
  'c4c73f13-a6fd-4362-a314-5e7e00f0c123_',
]

const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  return (
    <MockedProvider mocks={[fetchDistributionCentersMock, getCitiesMock, fetchDarkstoresMock]}>
      {children}
    </MockedProvider>
  )
}

const getElementsIdsArrByState = (treeData: TreeDataItemType[], filterState: StateType) =>
  treeData.reduce<{ id: string }[]>((acc, { id, state }) => {
    if (state === filterState) {
      return [...acc, { id }]
    }
    return acc
  }, [])

describe('useDcCitiesTreeData', () => {
  describe('режим просмотра', () => {
    test('возвращает правильную структуру дерева', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData({ ...filledTreeDataParams, readonly: true }), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData).toMatchSnapshot()
    })

    test('возвращает дерево с частичным покрытием', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData(partialCoverTreeDataParams), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData).toMatchSnapshot()
    })

    test('возвращает пустой массив при пустой географии', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData({ ...emptyTreeDataParams, readonly: true }), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      await waitFor(() => expect(result.current.treeData).toHaveLength(0))
    })
  })

  describe('режим редактирования', () => {
    test('возвращает правильную структуру дерева', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData(emptyTreeDataParams), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData).toMatchSnapshot()
    })

    test("при пустой географии нет элементов в состоянии 'on/half'", async () => {
      const { result } = renderHook(() => useDcCitiesTreeData(emptyTreeDataParams), { wrapper: Wrapper })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(getElementsIdsArrByState(result.current.treeData, 'on')).toHaveLength(0)
      expect(getElementsIdsArrByState(result.current.treeData, 'half')).toHaveLength(0)
    })

    test('правильно расставляет состояния элементов', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData(filledTreeDataParams), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      const onItems = getElementsIdsArrByState(result.current.treeData, 'on')
      onItems.forEach(({ id }) => expect(filledTreeDataIdsByState.on.includes(id)).toBeTruthy())

      const offItems = getElementsIdsArrByState(result.current.treeData, 'off')
      offItems.forEach(({ id }) => expect(filledTreeDataIdsByState.off.includes(id)).toBeTruthy())
    })

    test('возвращает элементы с isDisabled: true для МПШ', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData({ ...filledTreeDataParams, isMpsh: true }), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      expect(result.current.treeData.every(({ isDisabled }) => isDisabled)).toBeTruthy()
    })

    test('возвращает элементы с isDisabled: true для РЦ выбранных в РЦ транзит', async () => {
      const { result } = renderHook(() => useDcCitiesTreeData(filledWithTransitTreeDataParams), {
        wrapper: Wrapper,
      })

      await waitFor(() => expect(result.current.isLoading).toBeFalsy())

      result.current.treeData
        .filter(({ isDisabled }) => isDisabled)
        .forEach(({ id }) => expect(transitSelectedTreeDataDisabledIds.includes(id)).toBeTruthy())
    })
  })
})
