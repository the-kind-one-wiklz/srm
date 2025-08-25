import { MockedProvider } from '@apollo/client/testing'
import { ModalProvider } from '@ecom-web/react-backoffice-ui'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'

import { updateManualPriceListsImportPossibilityMock } from '../../api/__mocks__/gqlMocks'

import {
  PriceListsImportPossibilityToggle,
  type PriceListsImportPossibilityTogglePropsType,
} from './PriceListsImportPossibilityToggle'

const TEST_ID = 'Toggle'
const MODAL_TEST_ID_ = 'ToggleModal'
const CONFIRM_BUTTON_TEST_ID = 'ToggleModalConfirmButton'

const TEST_SUPPLIER_ID = '1'
const TEST_SUPPLIER_NAME = 'Поставщик'

const renderToggle = (
  params?: Partial<Pick<PriceListsImportPossibilityTogglePropsType, 'isForbidden' | 'onSuccess'>>,
) => {
  const { isForbidden = false, onSuccess } = params ?? {}

  render(
    <PriceListsImportPossibilityToggle
      isForbidden={isForbidden}
      supplierId={TEST_SUPPLIER_ID}
      supplierName={TEST_SUPPLIER_NAME}
      testid={TEST_ID}
      onSuccess={onSuccess}
    />,
    {
      wrapper: ({ children }) => (
        <MockedProvider mocks={[updateManualPriceListsImportPossibilityMock]}>
          <ModalProvider>{children}</ModalProvider>
        </MockedProvider>
      ),
    },
  )

  return {
    toggle: screen.getByTestId(TEST_ID),
    input: screen.getByRole('checkbox'),
  }
}

describe('PriceListsImportPossibilityToggle', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('компонент рендерится', () => {
    const { toggle } = renderToggle()

    expect(toggle).toBeInTheDocument()
  })

  it('рендерится не активный тоггл', () => {
    const { input } = renderToggle({ isForbidden: false })

    expect(input).not.toBeChecked()
  })

  it('рендерится активный тоггл', () => {
    const { input } = renderToggle({ isForbidden: true })

    expect(input).toBeChecked()
  })

  it('при нажатии на тоггл отображается модальное окно подтверждения', () => {
    const { toggle } = renderToggle()
    fireEvent.click(toggle)

    const modal = screen.getByTestId(MODAL_TEST_ID_)

    expect(modal).toBeInTheDocument()
  })

  it('при подтверждении вызывается параметр onSuccess', async () => {
    const onSuccess = jest.fn()
    const isForbidden = false
    const { toggle } = renderToggle({ isForbidden, onSuccess })
    fireEvent.click(toggle)

    const confirmButton = screen.getByTestId(CONFIRM_BUTTON_TEST_ID)
    // eslint-disable-next-line testing-library/no-unnecessary-act
    act(() => {
      fireEvent.click(confirmButton)
      jest.advanceTimersByTime(1_000)
    })

    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith(!isForbidden))
  })
})
