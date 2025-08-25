import type { MockedResponse } from '@apollo/client/testing/core'

import { GetCitiesDocument, type GetCitiesQuery } from '../__generated__/getCities'

export const getCitiesMock: MockedResponse<GetCitiesQuery> = {
  request: {
    operationName: 'getCities',
    query: GetCitiesDocument,
  },
  result: {
    data: {
      srmCities: [
        {
          id: 'f1af118d-fbd6-44e4-9cd4-5694b610f39b',
          name: 'final ver',
        },
        {
          id: 'dd475a69-9903-4f6c-9f99-c3d7e2cdca14',
          name: 'Альметьевск',
        },
        {
          id: 'e5bb67b5-42e8-47be-a700-1a67696d4321',
          name: 'Астрахань',
        },
        {
          id: 'da1a9dae-f7c5-41fb-98dd-162037ddb866',
          name: 'Барнаул',
        },
        {
          id: '9d221c67-3579-4868-a3ec-69296c00df3a',
          name: 'Белгород',
        },
        {
          id: '0dc43ef2-c743-4c62-8b2a-f90743d02e9a',
          name: 'Брянск',
        },
        {
          id: '37e0b76a-e2cd-4d67-8838-380cd6bc4f1b',
          name: 'Великий Новгород',
        },
        {
          id: '34fe8aff-2870-41c3-93a9-e8a189bfc49b',
          name: 'Владимир',
        },
        {
          id: '28db5875-6047-4681-8a36-2c2b65fbd4c9',
          name: 'Волгоград',
        },
        {
          id: '98ab2468-6754-41dd-a52b-1be050419f46',
          name: 'Вологда',
        },
        {
          id: 'af32eab3-8a55-40db-abec-42c6fec4f008',
          name: 'Воронеж',
        },
        {
          id: '2f2cd91a-d303-4d35-8663-2e7d32e0b8a4',
          name: 'город с даркстором',
        },
        {
          id: 'a034bb18-a3e8-4f3b-a936-66ddb0ec0fc1',
          name: 'Екатеринбург',
        },
        {
          id: '8618f553-e48e-40e0-bc11-e4d75b2e29c8',
          name: 'Иваново',
        },
        {
          id: 'c0085a2d-8eb0-41d6-9343-a948e03f3fbd',
          name: 'Ижевск',
        },
        {
          id: '78ce4650-7bf4-4d75-aeff-cf8846c3e404',
          name: 'Казань',
        },
        {
          id: '266cab21-f075-41e7-bdb1-3ebedc49a1f3',
          name: 'Калуга',
        },
        {
          id: 'f7ff4482-01cb-49d9-8318-e0af4dcddb36',
          name: 'Кемерово',
        },
        {
          id: '4a5b6135-a52e-4bb8-9e54-0ede4ac35f17',
          name: 'Киров',
        },
        {
          id: '39b508ba-6f17-4784-ad90-e4fc6d0cbfd7',
          name: 'Коломна',
        },
        {
          id: 'c4c73f13-a6fd-4362-a314-5e7e00f0c123',
          name: 'Краснодар',
        },
        {
          id: '15c3651a-f708-41ea-acd1-ff182435d744',
          name: 'Красноярск',
        },
        {
          id: '3162fe29-543c-4f1b-aaaa-08140a6f7916',
          name: 'Кременчуг-Константиновское',
        },
        {
          id: '4ed721ba-c8d0-49cb-9b75-3ceb16e837fc',
          name: 'Курск',
        },
        {
          id: '511e8115-471c-41fe-a557-c99e8f5015ce',
          name: 'Липецк',
        },
        {
          id: 'c2f9f5c9-c557-4dfc-9cc2-20d982fe5e82',
          name: 'Магнитогорск',
        },
        {
          id: '9753f709-b897-4c86-a5d5-bcdacf5677f5',
          name: 'Москва',
        },
        {
          id: '684b02c2-69d9-4843-9c08-e465414e7270',
          name: 'Набережные Челны',
        },
        {
          id: '76623012-5c35-4fb9-9b03-80a1af3c0b2c',
          name: 'Нижнекамск',
        },
        {
          id: '11162ab1-6c69-4b88-a009-cb8a3114641c',
          name: 'Нижний Новгород',
        },
        {
          id: '4be0972a-7a10-4926-a85e-e8bf46dbd9cd',
          name: 'Нижний Тагил',
        },
        {
          id: 'ce13bf30-bc23-441c-be47-fd2c5e04f1ef',
          name: 'Новокузнецк',
        },
        {
          id: 'ae37238f-9342-4607-baac-787dccb29bff',
          name: 'Новосибирск',
        },
        {
          id: '4d4c5cad-c14f-4cfd-9578-eb764cc35124',
          name: 'Новочебоксарск',
        },
        {
          id: 'f917f6d1-3e66-4d12-a5ca-381048d9c6a7',
          name: 'Ногинск',
        },
        {
          id: 'd6b70206-796b-496d-88d0-2ca894658ff8',
          name: 'Омск',
        },
        {
          id: '721d57f0-89b9-48d0-873f-0d225130f08e',
          name: 'Орел',
        },
        {
          id: '95c4301b-b862-4c7b-ae0e-bede59ab9ae4',
          name: 'Оренбург',
        },
        {
          id: 'f2beb6a4-9e54-4e96-bd28-3011bad246f2',
          name: 'Пенза',
        },
        {
          id: '3c44397d-3131-411a-b829-c86b0123a497',
          name: 'Пермь',
        },
        {
          id: '618908ed-6325-4aef-8693-1426e653161e',
          name: 'Регресс 1.25',
        },
        {
          id: 'ca4c2d33-ab60-4e18-aa0c-65a97c644467',
          name: 'Ростов-на-Дону',
        },
        {
          id: '82c32426-982a-4654-92ec-f1cbd6be9d45',
          name: 'Рязань',
        },
        {
          id: '600fe4f2-8ee8-46ac-9d3d-7b904bad7d2d',
          name: 'Самара',
        },
        {
          id: 'efd31898-7035-40e4-87c1-19f53ccfef72',
          name: 'Санкт-Петербург',
        },
        {
          id: '2558cf68-487d-4a11-82d7-9d164fb45dd9',
          name: 'Саранск',
        },
        {
          id: '47383f26-d4aa-4704-8443-bdaecab4d385',
          name: 'Саратов',
        },
        {
          id: 'd798d33f-00ee-4941-9f46-f5f4b84f810b',
          name: 'Смоленск',
        },
        {
          id: 'a3e0f579-3ca4-4b56-8ab4-fe0ce71ee30c',
          name: 'Сочи',
        },
        {
          id: '254bb5af-19f7-4b60-a1d1-89581fd804c6',
          name: 'Ставрополь',
        },
        {
          id: '8419c7dd-93cc-432c-8211-5939b0eab3e0',
          name: 'Стерлитамак',
        },
        {
          id: '66cb258c-ec7a-4fe1-93d7-e8df112bacf0',
          name: 'Таганрог',
        },
        {
          id: '37cb910c-c41f-4824-b869-342f4ba2f92b',
          name: 'Тамбов',
        },
        {
          id: '199750fb-1ed2-444e-bc10-0c85f2ac81ff',
          name: 'Тверь',
        },
        {
          id: '9879b595-7d29-4c5a-b075-45d2ab0fa145',
          name: 'тест город',
        },
        {
          id: 'f86fe2c5-8f5e-418e-98f4-956e3d85df4b',
          name: 'Тольятти',
        },
        {
          id: 'e494c631-3007-48d6-add5-9d8479bfd754',
          name: 'Томск',
        },
        {
          id: 'cded4eb3-3c3e-4dd6-9776-3f726c3b98fa',
          name: 'Тула',
        },
        {
          id: '83ac65e4-ecee-4196-a0ca-71e3d0e354e8',
          name: 'Тюмень',
        },
        {
          id: 'f3a43361-a0a8-4537-82a1-69c8c25a5c11',
          name: 'Ульяновск',
        },
        {
          id: 'f5298c15-18b0-4139-a28e-3cc89c8208b8',
          name: 'Уфа',
        },
        {
          id: '2d011966-99b7-4c6a-bf94-dfec9283e969',
          name: 'Чебоксары',
        },
        {
          id: '19c0afed-b435-4c36-a47f-8a0a732fc374',
          name: 'Челябинск',
        },
        {
          id: '21ab3606-5524-42e7-89c6-32dc63ceea0b',
          name: 'Череповец',
        },
        {
          id: '28de60a6-3e20-4a3a-b3b0-8b6444bc4908',
          name: 'Энгельс',
        },
        {
          id: '75a0f3db-60f6-48bd-9a44-f808c7a79aea',
          name: 'Ярославль',
        },
      ],
    },
  },
}
