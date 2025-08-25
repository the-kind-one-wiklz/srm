import { SrmWarehouse } from 'src/__generated__/globalTypes'
import type { GetCitiesFragment } from 'src/shared/api/getCities/__generated__/getCities'
import type { DarkstoreFragment } from 'src/shared/api/getDarkstores/__generated__/getDarkstores'

import { getDarkstoresTreeData } from './getDarkstoresTreeData'

const CITIES: GetCitiesFragment[] = [
  {
    id: '1',
    name: 'Москва',
  },
  {
    id: '2',
    name: 'Волгоград',
  },
]

const DARKSTORES: DarkstoreFragment[] = [
  {
    id: '1.1',
    name: 'МСК Ленина 1',
    warehouseType: SrmWarehouse.HUB,
    city: {
      id: '1',
    },
  },
  {
    id: '1.2',
    name: 'МСК Пушкинская 1',
    warehouseType: SrmWarehouse.DARKSTORE,
    city: {
      id: '1',
    },
  },
  {
    id: '1.3',
    name: 'МСК Ульяновская 1',
    warehouseType: SrmWarehouse.HUB_MEGAVYGODA,
    city: {
      id: '1',
    },
  },
  {
    id: '2.1',
    name: 'ВЛГ Металлургов 1',
    warehouseType: SrmWarehouse.DARKSTORE,
    city: {
      id: '2',
    },
  },
]

const EXPECTED_TREE_DATA = [
  {
    id: '1',
    title: 'Москва',
    children: [
      {
        id: 'darkstore/1',
        title: SrmWarehouse.DARKSTORE,
        warehouseType: SrmWarehouse.DARKSTORE,
        children: [{ id: '1.2', title: 'МСК Пушкинская 1', warehouseType: SrmWarehouse.DARKSTORE }],
      },
      {
        id: 'hub_megavygoda/1',
        title: SrmWarehouse.HUB_MEGAVYGODA,
        warehouseType: SrmWarehouse.HUB_MEGAVYGODA,
        children: [{ id: '1.3', title: 'МСК Ульяновская 1', warehouseType: SrmWarehouse.HUB_MEGAVYGODA }],
      },
      {
        id: 'hub/1',
        title: SrmWarehouse.HUB,
        warehouseType: SrmWarehouse.HUB,
        children: [{ id: '1.1', title: 'МСК Ленина 1', warehouseType: SrmWarehouse.HUB }],
      },
    ],
  },
  {
    id: '2',
    title: 'Волгоград',
    children: [
      {
        id: 'darkstore/2',
        title: SrmWarehouse.DARKSTORE,
        warehouseType: SrmWarehouse.DARKSTORE,
        children: [{ id: '2.1', title: 'ВЛГ Металлургов 1', warehouseType: SrmWarehouse.DARKSTORE }],
      },
    ],
  },
]

const containsNodeInTree = <T extends { id: string; children?: T[] }>(tree: T, id: string) => {
  if (tree.id === id) {
    return true
  }

  if (!tree.children || tree.children.length === 0) {
    return false
  }

  for (const child of tree.children) {
    if (containsNodeInTree(child, id)) {
      return true
    }
  }

  return false
}

describe('getDarkstoresTreeData util', () => {
  test('должен вернуть корректную структуру', () => {
    const params = { cities: CITIES, darkstores: DARKSTORES }
    const result = getDarkstoresTreeData(params)

    expect(result).toEqual(EXPECTED_TREE_DATA)
  })

  test('должен обрабатывать пустой список городов', () => {
    const params = { cities: [], darkstores: DARKSTORES }
    const result = getDarkstoresTreeData(params)

    expect(result).toEqual([])
  })

  test('должен обрабатывать пустой список дарксторов', () => {
    const params = { cities: CITIES, darkstores: [] }
    const result = getDarkstoresTreeData(params)

    expect(result).toEqual([])
  })

  test('должен игнорировать город без дарксторов', () => {
    const params = { cities: [...CITIES, { id: '3', name: 'Самара' }], darkstores: DARKSTORES }
    const result = getDarkstoresTreeData(params)

    expect(result).not.toContainEqual(expect.objectContaining({ id: '3', title: 'Самара' }))
  })

  test('должен игнорировать даркстор без соответствующего ему города в параметре cities', () => {
    const params = {
      cities: CITIES,
      darkstores: [
        ...DARKSTORES,
        {
          id: '3.1',
          name: 'Самара Пушкинская 1',
          warehouseType: SrmWarehouse.DARKSTORE,
          city: {
            id: '3',
          },
        },
      ],
    }
    const result = getDarkstoresTreeData(params)

    const isDarkstoreExistsInTree = result.some((tree) => containsNodeInTree(tree, '3.1'))
    expect(isDarkstoreExistsInTree).toBeFalsy()
  })
})
