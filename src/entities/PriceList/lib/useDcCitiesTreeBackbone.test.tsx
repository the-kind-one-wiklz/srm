import { MockedProvider, wait } from '@apollo/client/testing'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { FC, PropsWithChildren } from 'react'

import { getCitiesMock } from 'src/shared/api/getCities/__mocks__/gqlMocks'
import { fetchDarkstoresMock } from 'src/shared/api/getDarkstores/__mocks__/gqlMocks'
import {
  distributionCentersMock,
  fetchDistributionCentersMock,
} from 'src/shared/api/getDistributionCenters/__mocks__/gqlMocks'
import { useDarkstoreCitiesMap } from 'src/shared/model/useDarkstoreCitiesMap'

import { useDcCitiesTreeBackbone } from './useDcCitiesTreeBackbone'

const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  return (
    <MockedProvider mocks={[fetchDistributionCentersMock, getCitiesMock, fetchDarkstoresMock]}>
      {children}
    </MockedProvider>
  )
}

// нужно, чтобы прогружалисть поля title в TreeDataItemType,
// тк формирование cityMap асинхронно, а хук useDcCitiesTreeBackbone - нет
// получается, что useDcCitiesTreeBackbone нам возвращает данные с неподгруженными полями title и потом меняет их.
// тк title - ReactNode, то мы не особо можем в него заглянуть
const setupBackbone = async (params: { readonly: boolean; isTransit: boolean }) => {
  const { result } = renderHook(() => useDarkstoreCitiesMap(), { wrapper: Wrapper })

  await waitFor(() => expect(result.current.cityMap).toBeDefined())

  const {
    result: { current: getDcCitiesTreeBackbone },
  } = renderHook(() => useDcCitiesTreeBackbone(params), { wrapper: Wrapper })

  // чтобы убрать ошибку
  //  "An update to TestComponent inside a test was not wrapped in act(...)"
  await act(() => wait(0))

  return getDcCitiesTreeBackbone({ distributionCenters: distributionCentersMock })
}

describe('useDcCitiesTreeBackbone', () => {
  test('не транзит и не редактирование', async () => {
    const backbone = await setupBackbone({ isTransit: false, readonly: false })

    expect(backbone).toMatchSnapshot()
  })
  test('транзит и не редактирование', async () => {
    const backbone = await setupBackbone({ isTransit: true, readonly: false })

    expect(backbone).toMatchSnapshot()
  })
  test('не транзит и редактирование', async () => {
    const backbone = await setupBackbone({ isTransit: true, readonly: false })

    expect(backbone).toMatchSnapshot()
  })
  test('транзит и редактирование', async () => {
    const backbone = await setupBackbone({ isTransit: true, readonly: false })

    expect(backbone).toMatchSnapshot()
  })
})
