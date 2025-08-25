import {
  Button,
  EmptyState,
  GappedFlex,
  NavBarTabs,
  Page,
  PageContent,
  PageFilter,
  PageHeader,
} from '@ecom-web/react-backoffice-ui'
import { type FC, useCallback, useMemo } from 'react'
import { createSearchParams, generatePath, useMatch, useNavigate, useSearchParams } from 'react-router-dom'

import { CONTRACT_STATE_MAP } from 'src/entities/Contract'
import { DownloadTasksButton } from 'src/entities/DownloadTask'
import { useI18nProvider } from 'src/shared/lib/i18n'
import { type ContractClickHandlerType, ContractsTable } from 'src/widgets/ContractsTable'

import { DEFAULT_FILTER_VALUE, I18N_ROOT_KEY } from '../config/consts'
import { CONTRACTS_STATUS_ROUTE, DEFAULT_ROUTE } from '../config/routes'
import { transformUrlData } from '../lib/transformUrlData'

import { ContractsFilter, type ContractsFilterOnChangeHandlerType } from './ContractsFilter/ContractsFilter'

type StatusType = 'active' | 'inactive'

const isStatusType = (param?: string): param is StatusType => param === 'active' || param === 'inactive'

interface ContractsPropsType {
  onContractNavigate?(params: { contractId: string }): void
}

export const Contracts: FC<ContractsPropsType> = ({ onContractNavigate }) => {
  const { t } = useI18nProvider(I18N_ROOT_KEY)
  const [urlParams, setUrlParams] = useSearchParams(transformUrlData.output(DEFAULT_FILTER_VALUE))
  const { params } = useMatch(CONTRACTS_STATUS_ROUTE) ?? {}
  const navigate = useNavigate()

  const status = isStatusType(params?.status) ? params.status : 'active'

  const filter = useMemo(
    () => ({ ...transformUrlData.input(urlParams), status: CONTRACT_STATE_MAP[status] }),
    [urlParams, status],
  )

  const activeLink = useMemo(
    () => `${generatePath(DEFAULT_ROUTE)}?${createSearchParams(urlParams).toString()}`,
    [urlParams],
  )
  const inactiveLink = useMemo(
    () => `${generatePath(CONTRACTS_STATUS_ROUTE, { status: 'inactive' })}?${createSearchParams(urlParams).toString()}`,
    [urlParams],
  )

  const tabs = useMemo(
    () => [
      {
        title: t('tabs.active'),
        to: activeLink,
        end: true,
      },
      {
        title: t('tabs.inactive'),
        to: inactiveLink,
        end: true,
      },
    ],
    [t, activeLink, inactiveLink],
  )

  const handleNoResultsClick = useCallback(() => {
    if (status === 'active') {
      navigate(inactiveLink)
    } else {
      navigate(activeLink)
    }
  }, [activeLink, inactiveLink, status, navigate])

  const renderNoResults = useCallback(() => {
    const buttonText = status === 'active' ? t('notFound.activeButton') : t('notFound.inactiveButton')

    return (
      <EmptyState
        button={
          <Button color="ghost" size="small" onClick={handleNoResultsClick}>
            {buttonText}
          </Button>
        }
        title={t('notFound.title')}
      />
    )
  }, [status, t, handleNoResultsClick])

  const handleChangeFilter = useCallback<ContractsFilterOnChangeHandlerType>(
    (filterData) => {
      setUrlParams(transformUrlData.output(filterData), { replace: true })
    },
    [setUrlParams],
  )

  const handleContractClick = useCallback<ContractClickHandlerType>(
    (contractId) => {
      onContractNavigate?.({ contractId })
    },
    [onContractNavigate],
  )

  return (
    <Page>
      <PageHeader>
        <GappedFlex fluid alignItems="center" justifyContent="space-between">
          <NavBarTabs items={tabs} />

          <DownloadTasksButton />
        </GappedFlex>
      </PageHeader>
      <PageFilter>
        <ContractsFilter filter={transformUrlData.input(urlParams)} onChange={handleChangeFilter} />
      </PageFilter>
      <PageContent>
        <ContractsTable
          filter={filter}
          isActiveContracts={status === 'active'}
          renderNoResults={renderNoResults}
          onContractClick={handleContractClick}
        />
      </PageContent>
    </Page>
  )
}
