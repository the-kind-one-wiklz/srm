import type { MockedResponse } from '@apollo/client/testing/core'

import { SrmDistributorCode } from 'src/__generated__/globalTypes'
import type { DistributionCenterType } from 'src/shared/model/useDistributionCentersMap'

import {
  GetDistributionCentersDocument,
  type GetDistributionCentersQuery,
} from '../__generated__/getDistributionCenters'

export const fetchDistributionCentersMock: MockedResponse<GetDistributionCentersQuery> = {
  request: {
    operationName: 'SrmDistributionCenters',
    query: GetDistributionCentersDocument,
    variables: {
      first: 500,
    },
  },
  result: {
    data: {
      srmDistributionCenters: {
        totalCount: 15,
        pageInfo: {
          hasNextPage: false,
          endCursor: 'MTQ',
        },
        edges: [
          {
            node: {
              dcCity: {
                id: '28db5875-6047-4681-8a36-2c2b65fbd4c9',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'ad61ebd8-fe36-46e6-8bc3-79863afa192c',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'e5bb67b5-42e8-47be-a700-1a67696d4321',
                },
                {
                  id: '28db5875-6047-4681-8a36-2c2b65fbd4c9',
                },
                {
                  id: '47383f26-d4aa-4704-8443-bdaecab4d385',
                },
                {
                  id: '28de60a6-3e20-4a3a-b3b0-8b6444bc4908',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e83',
              supportsTransit: true,
              targetCities: [
                {
                  id: 'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
                },
                {
                  id: '3c44397d-3131-411a-b829-c86b0123a497',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'e5bb67b5-42e8-47be-a700-1a67696d4321',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '3fad1d60-f951-4539-a48d-c648703dcd1c',
              supportsTransit: false,
              targetCities: [
                {
                  id: '9d221c67-3579-4868-a3ec-69296c00df3a',
                },
                {
                  id: 'e5bb67b5-42e8-47be-a700-1a67696d4321',
                },
                {
                  id: '511e8115-471c-41fe-a557-c99e8f5015ce',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'b1dcbc6f-4f99-4c8c-90c3-5821a1de01a0',
              supportsTransit: false,
              targetCities: [
                {
                  id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'af32eab3-8a55-40db-abec-42c6fec4f008',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '59a4e0ab-0e1e-4d3d-89ef-7cc8faf41add',
              supportsTransit: false,
              targetCities: [
                {
                  id: '9d221c67-3579-4868-a3ec-69296c00df3a',
                },
                {
                  id: 'af32eab3-8a55-40db-abec-42c6fec4f008',
                },
                {
                  id: '511e8115-471c-41fe-a557-c99e8f5015ce',
                },
                {
                  id: '721d57f0-89b9-48d0-873f-0d225130f08e',
                },
                {
                  id: '37cb910c-c41f-4824-b869-342f4ba2f92b',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '0f12986b-70e0-46ec-acef-d03385b3b17a',
              supportsTransit: true,
              targetCities: [
                {
                  id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
                },
                {
                  id: '4be0972a-7a10-4926-a85e-e8bf46dbd9cd',
                },
                {
                  id: '3c44397d-3131-411a-b829-c86b0123a497',
                },
                {
                  id: '83ac65e4-ecee-4196-a0ca-71e3d0e354e8',
                },
                {
                  id: '19c0afed-b435-4c36-a47f-8a0a732fc374',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '50602b32-ce73-4ed1-ad47-b2c79490815a',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
                },
                {
                  id: '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
                },
                {
                  id: '4a5b6135-a52e-4bb8-9e54-0ede4ac35f17',
                },
                {
                  id: '684b02c2-69d9-4843-9c08-e465414e7270',
                },
                {
                  id: '76623012-5c35-4fb9-9b03-80a1af3c0b2c',
                },
                {
                  id: '4d4c5cad-c14f-4cfd-9578-eb764cc35124',
                },
                {
                  id: '2d011966-99b7-4c6a-bf94-dfec9283e969',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'c622eeba-8b73-4881-b2bf-c18651c5074d',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
                },
                {
                  id: 'a3e0f579-3ca4-4b56-8ab4-fe0ce71ee30c',
                },
                {
                  id: '254bb5af-19f7-4b60-a1d1-89581fd804c6',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '15c3651a-f708-41ea-acd1-ff182435d744',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'a48606d1-8295-4604-9035-826b837c0e5e',
              supportsTransit: false,
              targetCities: [
                {
                  id: '15c3651a-f708-41ea-acd1-ff182435d744',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '00409333-aa85-45b1-a1a4-f3f07c0fff1b',
              supportsTransit: true,
              targetCities: [
                {
                  id: '0dc43ef2-c743-4c62-8b2a-f90743d02e9a',
                },
                {
                  id: '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
                },
                {
                  id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
                },
                {
                  id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
                },
                {
                  id: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
                },
                {
                  id: '3162fe29-543c-4f1b-aaaa-08140a6f7916',
                },
                {
                  id: '82c32426-982a-4654-92ec-f1cbd6be9d45',
                },
                {
                  id: 'd798d33f-00ee-4941-9f46-f5f4b84f810b',
                },
                {
                  id: '199750fb-1ed2-444e-bc10-0c85f2ac81ff',
                },
                {
                  id: 'cded4eb3-3c3e-4dd6-9776-3f726c3b98fa',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '11162ab1-6c69-4b88-a009-cb8a3114641c',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'f7dd63ed-01e9-4c18-8354-a4ac6ec661da',
              supportsTransit: false,
              targetCities: [
                {
                  id: '34fe8aff-2870-41c3-93a9-e8a189bfc49b',
                },
                {
                  id: '11162ab1-6c69-4b88-a009-cb8a3114641c',
                },
                {
                  id: '2558cf68-487d-4a11-82d7-9d164fb45dd9',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'ae37238f-9342-4607-baac-787dccb29bff',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'a3abcb4d-b094-420f-bb7f-002949600a6c',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'da1a9dae-f7c5-41fb-98dd-162037ddb866',
                },
                {
                  id: 'f7ff4482-01cb-49d9-8318-e0af4dcddb36',
                },
                {
                  id: 'ce13bf30-bc23-441c-be47-fd2c5e04f1ef',
                },
                {
                  id: 'ae37238f-9342-4607-baac-787dccb29bff',
                },
                {
                  id: 'd6b70206-796b-496d-88d0-2ca894658ff8',
                },
                {
                  id: 'e494c631-3007-48d6-add5-9d8479bfd754',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'ca4c2d33-ab60-4e18-aa0c-65a97c644467',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '4a2f1cca-9ff1-4efe-8cb4-be8844a6d612',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'ca4c2d33-ab60-4e18-aa0c-65a97c644467',
                },
                {
                  id: '66cb258c-ec7a-4fe1-93d7-e8df112bacf0',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '600fe4f2-8ee8-46ac-9d3d-7b904bad7d2d',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '7122110d-1710-475c-9b51-9387135fef85',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'f2beb6a4-9e54-4e96-bd28-3011bad246f2',
                },
                {
                  id: '600fe4f2-8ee8-46ac-9d3d-7b904bad7d2d',
                },
                {
                  id: 'f86fe2c5-8f5e-418e-98f4-956e3d85df4b',
                },
                {
                  id: 'f3a43361-a0a8-4537-82a1-69c8c25a5c11',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '6e555417-68b5-426a-ae81-af525bfb4659',
              supportsTransit: true,
              targetCities: [
                {
                  id: '37e0b76a-e2cd-4d67-8838-380cd6bc4f1b',
                },
                {
                  id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
              },
              distributorCode: SrmDistributorCode.MM,
              id: '87d6a1e6-1223-4e43-8f20-5d0691d1402d',
              supportsTransit: true,
              targetCities: [
                {
                  id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: 'f5298c15-18b0-4139-a28e-3cc89c8208b8',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '262aa3c5-c182-4fbc-bb00-a82613bf5f8c',
              supportsTransit: false,
              targetCities: [
                {
                  id: 'c0085a2d-8eb0-41d6-9343-a948e03f3fbd',
                },
                {
                  id: 'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e82',
                },
                {
                  id: '95c4301b-b862-4c7b-ae0e-bede59ab9ae4',
                },
                {
                  id: '8419c7dd-93cc-432c-8211-5939b0eab3e0',
                },
                {
                  id: 'f5298c15-18b0-4139-a28e-3cc89c8208b8',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: '6b39c2ff-1180-4af3-aee6-574e56b50e75',
              supportsTransit: false,
              targetCities: [
                {
                  id: '98ab2468-6754-41dd-a52b-1be050419f46',
                },
                {
                  id: '8618f553-e48e-40e0-bc11-e4d75b2e29c8',
                },
                {
                  id: '21ab3606-5524-42e7-89c6-32dc63ceea0b',
                },
                {
                  id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
              },
              distributorCode: SrmDistributorCode.MM,
              id: '3f908942-b5d8-4229-bccf-52bebc179c65',
              supportsTransit: false,
              targetCities: [
                {
                  id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
                },
              ],
            },
          },
          {
            node: {
              dcCity: {
                id: '4ed721ba-c8d0-49cb-9b75-3ceb16e837fc',
              },
              distributorCode: SrmDistributorCode.SMKT,
              id: 'e9a21672-4dc8-43df-81d4-58e74631984f',
              supportsTransit: true,
            },
          },
        ],
      },
    },
  },
}

export const distributionCentersMock: DistributionCenterType[] = [
  {
    id: '375b1f7a-3b02-41e9-a28a-610c8189ee3b',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: 'da1a9dae-f7c5-41fb-98dd-162037ddb866',
    targetCityIds: ['da1a9dae-f7c5-41fb-98dd-162037ddb866'],
  },
  {
    id: 'a6f46131-c3ee-40ff-8b0e-7bda912deea1',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: false,
    cityId: 'da1a9dae-f7c5-41fb-98dd-162037ddb866',
    targetCityIds: ['da1a9dae-f7c5-41fb-98dd-162037ddb866'],
  },
  {
    id: 'a99effba-8df9-4878-bc27-27e8a106f813',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: true,
    cityId: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
    targetCityIds: [
      'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
      '3c44397d-3131-411a-b829-c86b0123a497',
      '83ac65e4-ecee-4196-a0ca-71e3d0e354e8',
      '19c0afed-b435-4c36-a47f-8a0a732fc374',
    ],
  },
  {
    id: 'e27038cd-0dd0-496e-9a6c-d7b7f5308882',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: true,
    cityId: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
    targetCityIds: ['f917f6d1-3e66-4d12-a5ca-381048d9c6a7'],
  },
  {
    id: 'c5750660-7316-447f-8ac6-1f172947a3ba',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: true,
    cityId: 'd6b70206-796b-496d-88d0-2ca894658ff8',
    targetCityIds: [
      '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
      '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
      'd6b70206-796b-496d-88d0-2ca894658ff8',
      '586f6f6a-eff2-41f8-932a-8a3ddb1b1bfe',
      '5e0199ac-e33b-4046-9f4f-5e9c202eaad3',
      '82c32426-982a-4654-92ec-f1cbd6be9d45',
      '199750fb-1ed2-444e-bc10-0c85f2ac81ff',
      'cded4eb3-3c3e-4dd6-9776-3f726c3b98fa',
    ],
  },
  {
    id: '883c3ade-c9e2-4697-b3ef-58421b78a3cd',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: true,
    cityId: 'd6b70206-796b-496d-88d0-2ca894658ff8',
    targetCityIds: ['d6b70206-796b-496d-88d0-2ca894658ff8'],
  },
  {
    id: '0713d415-d6a8-4a00-a6a8-935a6f998db9',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: '95c4301b-b862-4c7b-ae0e-bede59ab9ae4',
    targetCityIds: [
      '95c4301b-b862-4c7b-ae0e-bede59ab9ae4',
      '0a1de6fa-cfcb-4f5d-a195-763706235236',
      'f3a43361-a0a8-4537-82a1-69c8c25a5c11',
    ],
  },
  {
    id: 'a763322a-6186-4cde-b03e-0de27f396719',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: false,
    cityId: '95c4301b-b862-4c7b-ae0e-bede59ab9ae4',
    targetCityIds: ['95c4301b-b862-4c7b-ae0e-bede59ab9ae4'],
  },
  {
    id: '1d75a915-2fd5-497f-9bb7-e8e8a874cbef',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: 'f2beb6a4-9e54-4e96-bd28-3011bad246f2',
    targetCityIds: [
      '751d8c1c-bf84-45e1-8acb-322efaafafc5',
      '0470bfe4-7f44-4a49-9d47-a522cd567a55',
      'f2beb6a4-9e54-4e96-bd28-3011bad246f2',
      '47383f26-d4aa-4704-8443-bdaecab4d385',
      '7adb5944-d627-40a7-b648-df2de73b9343',
      '03fda48d-a8f7-4ecb-9851-40900e220978',
    ],
  },
  {
    id: '1f646426-daa2-4741-90ae-3d1b4d21794b',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: '3c44397d-3131-411a-b829-c86b0123a497',
    targetCityIds: ['07b5a34e-e64f-4fe3-866a-6e3f1d90ff32', '3c44397d-3131-411a-b829-c86b0123a497'],
  },
  {
    id: '563ccdd6-d40e-4e7f-8815-6827d004a841',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: false,
    cityId: '3c44397d-3131-411a-b829-c86b0123a497',
    targetCityIds: ['3c44397d-3131-411a-b829-c86b0123a497'],
  },
  {
    id: '4cfbdb13-635a-4307-abcf-282fc2b707bf',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: 'ca4c2d33-ab60-4e18-aa0c-65a97c644467',
    targetCityIds: [
      'fc2c4dc6-9e9f-487c-a07b-9cd4d5097de9',
      'f7ff4482-01cb-49d9-8318-e0af4dcddb36',
      'ca4c2d33-ab60-4e18-aa0c-65a97c644467',
    ],
  },
  {
    id: '9cbf7b5c-3d88-44b1-8031-8682f5f7fb04',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: 'f5298c15-18b0-4139-a28e-3cc89c8208b8',
    targetCityIds: [
      'c0085a2d-8eb0-41d6-9343-a948e03f3fbd',
      'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e82',
      '39b508ba-6f17-0992-ad90-e4fc6d0cbfd7',
      '8419c7dd-93cc-432c-8211-5939b0eab3e0',
      'f5298c15-18b0-4139-a28e-3cc89c8208b8',
    ],
  },
  {
    id: 'c4bbd943-52ca-4c43-a1e8-6910f264d3cd',
    distributorCode: SrmDistributorCode.SMKT,
    supportsTransit: false,
    cityId: '28de60a6-3e20-4a3a-b3b0-8b6444bc4908',
    targetCityIds: ['28de60a6-3e20-4a3a-b3b0-8b6444bc4908'],
  },
  {
    id: 'e7763fc8-3aeb-483e-ba2a-9beb0097de76',
    distributorCode: SrmDistributorCode.MM,
    supportsTransit: false,
    cityId: '28de60a6-3e20-4a3a-b3b0-8b6444bc4908',
    targetCityIds: ['28de60a6-3e20-4a3a-b3b0-8b6444bc4908'],
  },
]
