/* eslint-disable */
export type Maybe<T> = T | null
export type InputMaybe<T> = Maybe<T>
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> }
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> }
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never }
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string }
  String: { input: string; output: string }
  Boolean: { input: boolean; output: boolean }
  Int: { input: number; output: number }
  Float: { input: number; output: number }
  /** An RFC-3339 compliant DateTime Scalar */
  DateTime: { input: number | string; output: number | string }
  /** An ISO 8601-encoded date */
  ISO8601Date: { input: string; output: string }
  /** An ISO 8601-encoded datetime */
  ISO8601DateTime: { input: string; output: string }
  /** Represents a valid UUIDv4 string. */
  UUID: { input: string; output: string }
}

export type AmmAssetLog = {
  __typename: 'AmmAssetLog'
  initiatedBy: Scalars['UUID']['output']
  initiatedByUser?: Maybe<IdmUser>
}

export type AmmAssetOperationInitiators = {
  __typename: 'AmmAssetOperationInitiators'
  initiatedBy?: Maybe<Array<Scalars['UUID']['output']>>
  initiators?: Maybe<Array<IdmUser>>
}

/** N.B. Не добавлять в этом файле extends и external, иначе ломается схема у других команд!! */
export type AmmIdmUserWrapper = {
  __typename: 'AmmIdmUserWrapper'
  idmUserData?: Maybe<IdmUser>
  idmUserId: Scalars['UUID']['output']
}

export type AmmItAsset = {
  __typename: 'AmmItAsset'
  id: Scalars['UUID']['output']
  responsibleUser?: Maybe<IdmUser>
  responsibleUserId?: Maybe<Scalars['UUID']['output']>
}

export type AmmItAssetLog = {
  __typename: 'AmmItAssetLog'
  initiatedBy?: Maybe<Scalars['UUID']['output']>
  initiatedByUser?: Maybe<IdmUser>
  responsibleUser?: Maybe<IdmUser>
  responsibleUserId?: Maybe<Scalars['UUID']['output']>
}

export type AmmOrderCentre = {
  __typename: 'AmmOrderCentre'
  id: Scalars['UUID']['output']
  serviceMaster?: Maybe<IdmUser>
  serviceMasterId?: Maybe<Scalars['UUID']['output']>
}

export type AmmRepairRequest = {
  __typename: 'AmmRepairRequest'
  createdBy: Scalars['UUID']['output']
  createdByUser?: Maybe<IdmUser>
  idmUser?: Maybe<IdmUser>
  updatedBy: Scalars['UUID']['output']
  updatedByUser?: Maybe<IdmUser>
}

export type AmmRepairWork = {
  __typename: 'AmmRepairWork'
  createdBy: Scalars['UUID']['output']
  createdByUser?: Maybe<IdmUser>
}

export type AmmServiceCentre = {
  __typename: 'AmmServiceCentre'
  id: Scalars['UUID']['output']
  responsibleUser?: Maybe<IdmUser>
  responsibleUserId?: Maybe<Scalars['UUID']['output']>
}

export type IdmUser = {
  __typename: 'IdmUser'
  company?: Maybe<Scalars['String']['output']>
  email: Scalars['String']['output']
  firstName: Scalars['String']['output']
  id: Scalars['UUID']['output']
  lastName: Scalars['String']['output']
  login: Scalars['String']['output']
  middleName: Scalars['String']['output']
  roles: Array<Scalars['String']['output']>
  status: IdmUserStatus
}

export type IdmUserConnection = {
  __typename: 'IdmUserConnection'
  edges: Array<Maybe<IdmUserEdge>>
  pageInfo: PageInfo
}

export type IdmUserEdge = {
  __typename: 'IdmUserEdge'
  cursor: Scalars['String']['output']
  node: IdmUser
}

export enum IdmUserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export type Mutation = {
  __typename: 'Mutation'
  /** Activate price list */
  srmActivatePriceList: SrmPriceList
  /** Translation missing: en.gql.mutations.cancel_download_task */
  srmCancelDownloadTask: SrmDownloadTask
  /** Cancel price list */
  srmCancelPriceList: SrmPriceList
  /** Import list of new price lists */
  srmCreateImportPriceList: SrmPriceList
  /** Delete price list position */
  srmDeletePriceListPosition: Scalars['Boolean']['output']
  /** Form compact excel version of price list */
  srmGenerateCompactPriceLists: SrmDownloadTask
  /** Form excel version of Contracts */
  srmGenerateContracts: SrmDownloadTask
  /** Generate contracts without contacts */
  srmGenerateContractsWithoutContacts: SrmDownloadTask
  /** Generate price list geo history */
  srmGeneratePriceListGeoHistory: SrmDownloadTask
  /** Form excel version of price lists position changes */
  srmGeneratePriceListPositionChanges: SrmDownloadTask
  /** Generate suppliers */
  srmGenerateSuppliers: SrmDownloadTask
  /** Generate suppliers without contacts */
  srmGenerateSuppliersWithoutContacts: SrmDownloadTask
  /** Translation missing: en.gql.mutations.retry_download_task */
  srmRetryDownloadTask: SrmDownloadTask
  /** Update contract */
  srmUpdateContract: SrmContract
  /** Update Manual Price Lists Import Possibility */
  srmUpdateManualPriceListsImportPossibility: SrmSupplier
  /** Update price list */
  srmUpdatePriceList: SrmPriceList
  /** Update price list geo */
  srmUpdatePriceListGeo: SrmPriceList
  /** Update price list position */
  srmUpdatePriceListPosition: SrmPriceListPosition
  /** Update supplier */
  srmUpdateSupplier: Scalars['UUID']['output']
  /** Update user */
  srmUpdateUser: SrmExtendedUser
}

export type MutationSrmActivatePriceListArgs = {
  id: Scalars['UUID']['input']
}

export type MutationSrmCancelDownloadTaskArgs = {
  id: Scalars['UUID']['input']
}

export type MutationSrmCancelPriceListArgs = {
  id: Scalars['UUID']['input']
}

export type MutationSrmCreateImportPriceListArgs = {
  contractId: Scalars['UUID']['input']
  importParams: SrmImportPriceListInput
}

export type MutationSrmDeletePriceListPositionArgs = {
  ids: Array<Scalars['UUID']['input']>
  isAllowStatusChange: Scalars['Boolean']['input']
}

export type MutationSrmGenerateCompactPriceListsArgs = {
  filterSet: SrmPriceListsFilterSetInput
}

export type MutationSrmGenerateContractsArgs = {
  filterSet: SrmContractsFilterSetInput
}

export type MutationSrmGenerateContractsWithoutContactsArgs = {
  filterSet: SrmContractsFilterSetInput
}

export type MutationSrmGeneratePriceListGeoHistoryArgs = {
  id: Scalars['UUID']['input']
}

export type MutationSrmGeneratePriceListPositionChangesArgs = {
  filterSet: SrmPriceListsFilterSetInput
}

export type MutationSrmGenerateSuppliersArgs = {
  filterSet: SrmSuppliersFilterSetInput
}

export type MutationSrmGenerateSuppliersWithoutContactsArgs = {
  filterSet: SrmSuppliersFilterSetInput
}

export type MutationSrmRetryDownloadTaskArgs = {
  id: Scalars['UUID']['input']
}

export type MutationSrmUpdateContractArgs = {
  contractId: Scalars['UUID']['input']
  contractParams: SrmUpdateContractInput
}

export type MutationSrmUpdateManualPriceListsImportPossibilityArgs = {
  forbid: Scalars['Boolean']['input']
  supplierId: Scalars['UUID']['input']
}

export type MutationSrmUpdatePriceListArgs = {
  id: Scalars['UUID']['input']
  priceListParams: SrmUpdatePriceListInput
}

export type MutationSrmUpdatePriceListGeoArgs = {
  priceListGeoParams: SrmUpdatePriceListGeoInput
}

export type MutationSrmUpdatePriceListPositionArgs = {
  id: Scalars['UUID']['input']
  purchasePrice: Scalars['Float']['input']
}

export type MutationSrmUpdateSupplierArgs = {
  id: Scalars['UUID']['input']
  supplierParams: SrmSupplierInput
}

export type MutationSrmUpdateUserArgs = {
  id: Scalars['UUID']['input']
  userParams: SrmUpdateUserInput
}

/** Information about pagination in a connection. */
export type PageInfo = {
  __typename: 'PageInfo'
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['String']['output']>
  /** When paginating forwards, are there more items? */
  hasNextPage: Scalars['Boolean']['output']
  /** When paginating backwards, are there more items? */
  hasPreviousPage: Scalars['Boolean']['output']
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['String']['output']>
}

export type Query = {
  __typename: 'Query'
  idmLdapUser: IdmUser
  idmLdapUsers: IdmUserConnection
  /** List of cities */
  srmCities: Array<SrmCity>
  /** Find a Contract by ID */
  srmContract?: Maybe<SrmContract>
  /** Find contract contact */
  srmContractContact?: Maybe<SrmContactPerson>
  /** List of available Contracts */
  srmContracts: SrmContractConnection
  /** List of available Darkstores */
  srmDarkstores: Array<SrmDarkstore>
  /** List of distribution centers */
  srmDistributionCenters: SrmDistributionCenterConnection
  /** List of download tasks */
  srmDownloadTasks: SrmDownloadTaskConnection
  /** List of possible error codes */
  srmErrors: Array<SrmError>
  /** List of users with extended data */
  srmExtendedUsers: SrmExtendedUserConnection
  /** List of price list intersections */
  srmPriceListIntersections: SrmPriceListIntersectionConnection
  /** List of available Price list positions */
  srmPriceListPrices: SrmPriceListPositionConnection
  /** List of available Price lists */
  srmPriceLists: SrmPriceListConnection
  /** List of price lists authors */
  srmPriceListsAuthors: SrmAuthorUnionConnection
  /** List of available Product Categories */
  srmProductCategories: SrmProductCategoryConnection
  /** List of available Products */
  srmProducts: SrmProductConnection
  /** Find supplier contacts */
  srmSupplierContacts: Array<SrmContactPerson>
  /** List of available Suppliers */
  srmSuppliers: SrmSupplierConnection
  /** Show extended data about user */
  srmUser: SrmExtendedUser
  /** List of user changes */
  srmUserChanges: Array<SrmUserChangeGroup>
  /** Info about user from JWT */
  srmUserInfo: SrmExtendedUser
  /** List of users */
  srmUsers: Array<SrmUser>
  /** Validate promo price list before activation */
  srmValidateMissingRegularPrice: SrmValidateMissingRegularPrice
  /** List of not exists products for price list */
  srmValidatePriceListProducts: Array<SrmValidatePriceListProducts>
}

export type QueryIdmLdapUserArgs = {
  userId: Scalars['String']['input']
}

export type QueryIdmLdapUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  first: Scalars['Int']['input']
  nameLike?: InputMaybe<Scalars['String']['input']>
  roles?: InputMaybe<Array<Scalars['String']['input']>>
  statuses?: InputMaybe<Array<IdmUserStatus>>
  userIds?: InputMaybe<Array<Scalars['UUID']['input']>>
}

export type QuerySrmContractArgs = {
  id: Scalars['UUID']['input']
}

export type QuerySrmContractContactArgs = {
  id: Scalars['UUID']['input']
}

export type QuerySrmContractsArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  filterSet: SrmContractsFilterSetInput
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  sortBy?: InputMaybe<SrmSortByContractsInput>
}

export type QuerySrmDistributionCentersArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
}

export type QuerySrmDownloadTasksArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
}

export type QuerySrmExtendedUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  filterSet: SrmExtendedUsersFilterSetInput
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  sortBy: SrmSortByExtendedUsersInput
}

export type QuerySrmPriceListIntersectionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  priceListId: Scalars['UUID']['input']
}

export type QuerySrmPriceListPricesArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  priceListId: Scalars['UUID']['input']
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type QuerySrmPriceListsArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  filterSet: SrmPriceListsFilterSetInput
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  sortBy?: InputMaybe<SrmSortByPriceListsInput>
}

export type QuerySrmPriceListsAuthorsArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type QuerySrmProductCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type QuerySrmProductsArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type QuerySrmSupplierContactsArgs = {
  id: Scalars['UUID']['input']
}

export type QuerySrmSuppliersArgs = {
  after?: InputMaybe<Scalars['String']['input']>
  before?: InputMaybe<Scalars['String']['input']>
  filterSet: SrmSuppliersFilterSetInput
  first?: InputMaybe<Scalars['Int']['input']>
  last?: InputMaybe<Scalars['Int']['input']>
}

export type QuerySrmUserArgs = {
  id: Scalars['UUID']['input']
}

export type QuerySrmUserChangesArgs = {
  userId: Scalars['UUID']['input']
}

export type QuerySrmUsersArgs = {
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type QuerySrmValidateMissingRegularPriceArgs = {
  priceListId: Scalars['UUID']['input']
}

export type QuerySrmValidatePriceListProductsArgs = {
  products: Array<SrmValidatePriceListProductsInput>
}

export type SrmAuthorUnion = SrmSystemUser | SrmUser

/** The connection type for SrmAuthorUnion. */
export type SrmAuthorUnionConnection = {
  __typename: 'SrmAuthorUnionConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmAuthorUnionEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmAuthorUnion>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmAuthorUnionEdge = {
  __typename: 'SrmAuthorUnionEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmAuthorUnion>
}

/** Brand */
export type SrmBrand = {
  __typename: 'SrmBrand'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
}

/** City */
export type SrmCity = {
  __typename: 'SrmCity'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
}

/** Contact person */
export type SrmContactPerson = {
  __typename: 'SrmContactPerson'
  comments?: Maybe<Scalars['String']['output']>
  email?: Maybe<Scalars['String']['output']>
  id: Scalars['UUID']['output']
  jobTitle?: Maybe<Scalars['String']['output']>
  name: Scalars['String']['output']
  phone?: Maybe<Scalars['String']['output']>
}

export type SrmContactPersonInput = {
  comments?: InputMaybe<Scalars['String']['input']>
  email?: InputMaybe<Scalars['String']['input']>
  id?: InputMaybe<Scalars['UUID']['input']>
  jobTitle?: InputMaybe<Scalars['String']['input']>
  name: Scalars['String']['input']
  phone?: InputMaybe<Scalars['String']['input']>
}

/** Contract */
export type SrmContract = {
  __typename: 'SrmContract'
  categoryManager?: Maybe<SrmUser>
  cities?: Maybe<Array<SrmCity>>
  dcCities: SrmDcCitiesList
  endDate?: Maybe<Scalars['ISO8601Date']['output']>
  hasWarnings: Scalars['Boolean']['output']
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
  number?: Maybe<Scalars['String']['output']>
  ownBrand: Scalars['Boolean']['output']
  priceUpdateFrequency?: Maybe<Scalars['String']['output']>
  productCategories?: Maybe<Array<SrmProductCategory>>
  startDate?: Maybe<Scalars['ISO8601Date']['output']>
  status: SrmContractStatus
  supplier: SrmSupplier
  vatPayer: Scalars['Boolean']['output']
}

/** The connection type for SrmContract. */
export type SrmContractConnection = {
  __typename: 'SrmContractConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmContractEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmContract>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmContractEdge = {
  __typename: 'SrmContractEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmContract>
}

export enum SrmContractStatus {
  ACTIVE = 'active',
  CLOSED = 'closed',
  EXPIRED = 'expired',
}

export type SrmContractsFilterSetInput = {
  cityIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  ids?: InputMaybe<Array<Scalars['UUID']['input']>>
  productCategoryIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  searchQuery?: InputMaybe<Scalars['String']['input']>
  status?: InputMaybe<Array<Scalars['String']['input']>>
  supplierIds?: InputMaybe<Array<Scalars['UUID']['input']>>
}

/** Darkstore */
export type SrmDarkstore = {
  __typename: 'SrmDarkstore'
  city: SrmCity
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
  warehouseType: SrmWarehouse
}

/** Dc city */
export type SrmDcCitiesList = {
  __typename: 'SrmDcCitiesList'
  directCities: Array<SrmCity>
  transitCities: Array<SrmCity>
}

export enum SrmDeliverySchemaCode {
  DARKSTORE = 'darkstore',
  DISTRIBUTION_CENTER = 'distribution_center',
  PROMO_IMPORT = 'promo_import',
}

/** Distribution center */
export type SrmDistributionCenter = {
  __typename: 'SrmDistributionCenter'
  dcCity: SrmCity
  distributorCode: SrmDistributorCode
  id: Scalars['UUID']['output']
  supportsTransit: Scalars['Boolean']['output']
  targetCities?: Maybe<Array<SrmCity>>
}

/** The connection type for SrmDistributionCenter. */
export type SrmDistributionCenterConnection = {
  __typename: 'SrmDistributionCenterConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmDistributionCenterEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmDistributionCenter>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmDistributionCenterEdge = {
  __typename: 'SrmDistributionCenterEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmDistributionCenter>
}

export type SrmDistributionCenterInput = {
  id: Scalars['UUID']['input']
  transitByDcId?: InputMaybe<Scalars['UUID']['input']>
}

export enum SrmDistributorCode {
  MM = 'mm',
  SMKT = 'smkt',
}

/** Download task */
export type SrmDownloadTask = {
  __typename: 'SrmDownloadTask'
  createdAt: Scalars['ISO8601DateTime']['output']
  error?: Maybe<SrmError>
  failedAt?: Maybe<Scalars['ISO8601DateTime']['output']>
  fileSize?: Maybe<Scalars['Int']['output']>
  finishedAt?: Maybe<Scalars['ISO8601DateTime']['output']>
  id: Scalars['UUID']['output']
  link?: Maybe<Scalars['String']['output']>
  name: Scalars['String']['output']
  plannedAt: Scalars['ISO8601DateTime']['output']
  startedAt?: Maybe<Scalars['ISO8601DateTime']['output']>
  status: SrmDownloadTaskStatus
}

/** The connection type for SrmDownloadTask. */
export type SrmDownloadTaskConnection = {
  __typename: 'SrmDownloadTaskConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmDownloadTaskEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmDownloadTask>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmDownloadTaskEdge = {
  __typename: 'SrmDownloadTaskEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmDownloadTask>
}

export enum SrmDownloadTaskStatus {
  CANCELLED = 'cancelled',
  DOWNLOADED = 'downloaded',
  FAILED = 'failed',
  FINISHED = 'finished',
  IN_PROGRESS = 'in_progress',
  PENDING = 'pending',
}

export type SrmError = {
  __typename: 'SrmError'
  code: SrmErrorCode
}

export enum SrmErrorCode {
  ACTIVE_PRICE_LIST_WITH_EMPTY_GEOGRAPHY = 'ACTIVE_PRICE_LIST_WITH_EMPTY_GEOGRAPHY',
  ACTIVE_PRICE_LIST_WITH_SAME_START_DATE_ALREADY_EXISTS = 'ACTIVE_PRICE_LIST_WITH_SAME_START_DATE_ALREADY_EXISTS',
  CAN_NOT_ACTIVATE_PRICE_LIST_WITH_END_DATE_IN_PAST = 'CAN_NOT_ACTIVATE_PRICE_LIST_WITH_END_DATE_IN_PAST',
  CAN_NOT_UPDATE_PROMO_IMPORT_PRICE_LIST = 'CAN_NOT_UPDATE_PROMO_IMPORT_PRICE_LIST',
  DELIVERY_SCHEMA_NOT_ALLOWED = 'DELIVERY_SCHEMA_NOT_ALLOWED',
  DUPLICATE_PRODUCT_GUID = 'DUPLICATE_PRODUCT_GUID',
  INAPPROPRIATE_ERROR_FOR_RETRY = 'INAPPROPRIATE_ERROR_FOR_RETRY',
  INAPPROPRIATE_STATUS_FOR_CANCEL = 'INAPPROPRIATE_STATUS_FOR_CANCEL',
  INAPPROPRIATE_STATUS_FOR_RETRY = 'INAPPROPRIATE_STATUS_FOR_RETRY',
  INTERRUPTED_BY_USER = 'INTERRUPTED_BY_USER',
  INTERSECTION_OF_DARKSTORES_AND_CITIES = 'INTERSECTION_OF_DARKSTORES_AND_CITIES',
  INVALID_PARAMS = 'INVALID_PARAMS',
  MISSING_REGULAR_PRICE_FOR_PROMO_PRICE_LIST = 'MISSING_REGULAR_PRICE_FOR_PROMO_PRICE_LIST',
  NOT_DIRECT_SUPPLIER_UPDATING = 'NOT_DIRECT_SUPPLIER_UPDATING',
  NO_ONE_PRICE_LIST_BY_POSITIONS = 'NO_ONE_PRICE_LIST_BY_POSITIONS',
  PLANNED_PRICE_LIST_ACTIVATED_TOO_EARLY = 'PLANNED_PRICE_LIST_ACTIVATED_TOO_EARLY',
  PRICE_INVALID = 'PRICE_INVALID',
  PRICE_LISTS_GEO_HAS_NON_UNIQUE_DISTRIBUTION_CENTERS = 'PRICE_LISTS_GEO_HAS_NON_UNIQUE_DISTRIBUTION_CENTERS',
  PRICE_LISTS_GEO_INCLUDES_DARKSTORES_IN_CITIES = 'PRICE_LISTS_GEO_INCLUDES_DARKSTORES_IN_CITIES',
  PRICE_LISTS_GEO_INTERSECTS_BETWEEN_THEMSELVES = 'PRICE_LISTS_GEO_INTERSECTS_BETWEEN_THEMSELVES',
  PRICE_LISTS_GEO_INTERSECTS_WITH_EXISTING_GEO = 'PRICE_LISTS_GEO_INTERSECTS_WITH_EXISTING_GEO',
  PRICE_LISTS_WITHOUT_GEO = 'PRICE_LISTS_WITHOUT_GEO',
  PRICE_LIST_CANCELED = 'PRICE_LIST_CANCELED',
  PRICE_LIST_CANNOT_BE_ACTIVATED = 'PRICE_LIST_CANNOT_BE_ACTIVATED',
  PRICE_LIST_CANNOT_BE_CANCELED = 'PRICE_LIST_CANNOT_BE_CANCELED',
  PRICE_LIST_CANNOT_BE_EXPIRED = 'PRICE_LIST_CANNOT_BE_EXPIRED',
  PRICE_LIST_END_DATE_EXPIRED = 'PRICE_LIST_END_DATE_EXPIRED',
  PRICE_LIST_END_DATE_INVALID = 'PRICE_LIST_END_DATE_INVALID',
  PRICE_LIST_END_DATE_NOT_FOUND = 'PRICE_LIST_END_DATE_NOT_FOUND',
  PRICE_LIST_EXPIRED = 'PRICE_LIST_EXPIRED',
  PRICE_LIST_IMPORT_FORBIDDEN = 'PRICE_LIST_IMPORT_FORBIDDEN',
  PRICE_LIST_OUTDATED = 'PRICE_LIST_OUTDATED',
  PRICE_LIST_STATUS_CHANGE_NOT_ALLOWED = 'PRICE_LIST_STATUS_CHANGE_NOT_ALLOWED',
  PRICE_NOT_POSITIVE = 'PRICE_NOT_POSITIVE',
  PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
  PRODUCT_OVERLAPPING = 'PRODUCT_OVERLAPPING',
  START_DATE_INVALID = 'START_DATE_INVALID',
  TOO_MANY_LINES = 'TOO_MANY_LINES',
}

/** Extended user */
export type SrmExtendedUser = {
  __typename: 'SrmExtendedUser'
  allowedOperations: Array<SrmOperationCode>
  createdAt: Scalars['ISO8601DateTime']['output']
  email: Scalars['String']['output']
  firstName: Scalars['String']['output']
  id: Scalars['UUID']['output']
  lastName: Scalars['String']['output']
  middleName?: Maybe<Scalars['String']['output']>
  productCategories: Array<SrmProductCategory>
  roleCode: SrmUserRoleCode
  statusCode: SrmUserStatusCode
}

/** The connection type for SrmExtendedUser. */
export type SrmExtendedUserConnection = {
  __typename: 'SrmExtendedUserConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmExtendedUserEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmExtendedUser>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmExtendedUserEdge = {
  __typename: 'SrmExtendedUserEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmExtendedUser>
}

export type SrmExtendedUsersFilterSetInput = {
  productCategoriesIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  roleCodes?: InputMaybe<Array<SrmUserRoleCode>>
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

export type SrmForgottenActivation = {
  __typename: 'SrmForgottenActivation'
  potentialActivationDate: Scalars['ISO8601Date']['output']
}

export type SrmImportPriceListInput = {
  deliverySchemaCode: SrmDeliverySchemaCode
  endDate?: InputMaybe<Scalars['ISO8601Date']['input']>
  name: Scalars['String']['input']
  priceListPositions: Array<SrmImportPriceListPositionInput>
  startDate: Scalars['ISO8601Date']['input']
  type: SrmPriceListType
}

export type SrmImportPriceListPositionInput = {
  price: Scalars['Float']['input']
  productGuid: Scalars['UUID']['input']
  rowNumber: Scalars['String']['input']
}

/** Manufacturer */
export type SrmManufacturer = {
  __typename: 'SrmManufacturer'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
}

export type SrmMissingRegularPriceCity = {
  __typename: 'SrmMissingRegularPriceCity'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
  warehousesCount?: Maybe<Scalars['Int']['output']>
}

export type SrmMissingRegularPriceData = {
  __typename: 'SrmMissingRegularPriceData'
  cities: Array<SrmMissingRegularPriceCity>
  deliverySchemaCode: SrmDeliverySchemaCode
}

export enum SrmOperationCode {
  BASE_PERMISSIONS = 'base_permissions',
  CONTRACT_MANAGEMENT = 'contract_management',
  MANUAL_PRICE_LISTS_IMPORT_POSSIBILITY_MANAGEMENT = 'manual_price_lists_import_possibility_management',
  OPERATIONAL_CONTROLLING_USERS_MANAGEMENT = 'operational_controlling_users_management',
  PRICE_LIST_MANAGEMENT = 'price_list_management',
  SUPPLIER_MANAGEMENT = 'supplier_management',
  USER_MANAGEMENT = 'user_management',
  VIEW_PERSONAL_DATA = 'view_personal_data',
  VIEW_PRICES = 'view_prices',
}

export enum SrmOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export enum SrmPriceChangeActionCode {
  CANCELLED = 'cancelled',
  CREATED = 'created',
  UPDATED = 'updated',
}

export type SrmPriceHistoryPosition = {
  __typename: 'SrmPriceHistoryPosition'
  createdAt: Scalars['ISO8601DateTime']['output']
  createdBy?: Maybe<SrmAuthorUnion>
  typeCode: SrmPriceChangeActionCode
  value: Scalars['Float']['output']
}

/** Price list */
export type SrmPriceList = {
  __typename: 'SrmPriceList'
  activationDate?: Maybe<Scalars['ISO8601Date']['output']>
  createdAt: Scalars['ISO8601Date']['output']
  createdBy?: Maybe<SrmAuthorUnion>
  docCreatedAt?: Maybe<Scalars['ISO8601Date']['output']>
  endDate?: Maybe<Scalars['ISO8601Date']['output']>
  hasGeoChanges: Scalars['Boolean']['output']
  id: Scalars['UUID']['output']
  isFutureDateActivation: Scalars['Boolean']['output']
  name: Scalars['String']['output']
  priceListsGeo: SrmPriceListsGeo
  productCategories?: Maybe<Array<SrmProductCategory>>
  source: SrmPriceListSource
  startDate: Scalars['ISO8601Date']['output']
  status?: Maybe<SrmPriceListStatus>
  statusHistory: Array<SrmPriceListStatusHistoryRecord>
  type: SrmPriceListType
  warnings: Array<SrmWarning>
}

/** The connection type for SrmPriceList. */
export type SrmPriceListConnection = {
  __typename: 'SrmPriceListConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmPriceListEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmPriceList>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmPriceListEdge = {
  __typename: 'SrmPriceListEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmPriceList>
}

/** Price list intersection */
export type SrmPriceListIntersection = {
  __typename: 'SrmPriceListIntersection'
  contractId: Scalars['UUID']['output']
  priceList: SrmPriceList
}

/** The connection type for SrmPriceListIntersection. */
export type SrmPriceListIntersectionConnection = {
  __typename: 'SrmPriceListIntersectionConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmPriceListIntersectionEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmPriceListIntersection>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmPriceListIntersectionEdge = {
  __typename: 'SrmPriceListIntersectionEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmPriceListIntersection>
}

/** Price list position */
export type SrmPriceListPosition = {
  __typename: 'SrmPriceListPosition'
  prices: Array<SrmPriceListPositionPrice>
  product: SrmProduct
}

/** The connection type for SrmPriceListPosition. */
export type SrmPriceListPositionConnection = {
  __typename: 'SrmPriceListPositionConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmPriceListPositionEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmPriceListPosition>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmPriceListPositionEdge = {
  __typename: 'SrmPriceListPositionEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmPriceListPosition>
}

/** Price list position price */
export type SrmPriceListPositionPrice = {
  __typename: 'SrmPriceListPositionPrice'
  deletedAt?: Maybe<Scalars['ISO8601DateTime']['output']>
  deletedBy?: Maybe<SrmAuthorUnion>
  endAt?: Maybe<Scalars['ISO8601DateTime']['output']>
  price: Scalars['Float']['output']
  priceHistory: Array<SrmPriceHistoryPosition>
  priceListPositionId: Scalars['UUID']['output']
  startAt: Scalars['ISO8601DateTime']['output']
  warnings: Array<SrmWarning>
}

export enum SrmPriceListSource {
  MANUAL = 'manual',
  MPSH = 'mpsh',
  PROMOTRON = 'promotron',
}

export enum SrmPriceListStatus {
  ACTIVE = 'active',
  AWAITING_APPROVAL = 'awaiting_approval',
  CANCELED = 'canceled',
  EXPIRED = 'expired',
  INACTIVE = 'inactive',
  PLANNED = 'planned',
}

export enum SrmPriceListStatusChangeReason {
  CLOSED_CONTRACT = 'closed_contract',
  DELETED_ALL_PRICES = 'deleted_all_prices',
  DELETED_LAST_DARKSTORE = 'deleted_last_darkstore',
  DELETED_LAST_DC = 'deleted_last_dc',
  EXPIRED_CONTRACT = 'expired_contract',
}

export type SrmPriceListStatusHistoryRecord = {
  __typename: 'SrmPriceListStatusHistoryRecord'
  createdAt: Scalars['ISO8601DateTime']['output']
  createdBy?: Maybe<SrmAuthorUnion>
  reason?: Maybe<SrmPriceListStatusChangeReason>
  status: SrmPriceListStatus
}

export enum SrmPriceListType {
  PROMO = 'promo',
  PROMO_IMPORT = 'promo_import',
  REGULAR = 'regular',
}

export type SrmPriceListsFilterSetInput = {
  authors?: InputMaybe<Array<Scalars['UUID']['input']>>
  cities?: InputMaybe<Array<Scalars['UUID']['input']>>
  contractId: Scalars['UUID']['input']
  deliverySchemaCodes?: InputMaybe<Array<SrmDeliverySchemaCode>>
  ids?: InputMaybe<Array<Scalars['UUID']['input']>>
  priceListSources?: InputMaybe<Array<SrmPriceListSource>>
  priceListStatuses?: InputMaybe<Array<SrmPriceListStatus>>
  priceListTypes?: InputMaybe<Array<SrmPriceListType>>
  productCategories?: InputMaybe<Array<Scalars['UUID']['input']>>
  productIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  searchQuery?: InputMaybe<Scalars['String']['input']>
  warningCodes?: InputMaybe<Array<SrmWarningCode>>
}

/** Price lists geo */
export type SrmPriceListsGeo = {
  __typename: 'SrmPriceListsGeo'
  cities: Array<SrmCity>
  darkstores: Array<SrmDarkstore>
  deliverySchemaCode: SrmDeliverySchemaCode
  distributionCenters: Array<SrmPriceListsGeoDc>
  id: Scalars['UUID']['output']
}

/** Price lists geo */
export type SrmPriceListsGeoDc = {
  __typename: 'SrmPriceListsGeoDc'
  dc: SrmDistributionCenter
  transitByDc?: Maybe<SrmTransitDc>
}

export type SrmPriceListsGeoInput = {
  citiesIds: Array<Scalars['UUID']['input']>
  darkstoresIds: Array<Scalars['UUID']['input']>
  distributionCenters: Array<SrmDistributionCenterInput>
}

/** Product */
export type SrmProduct = {
  __typename: 'SrmProduct'
  brand?: Maybe<SrmBrand>
  createdAt: Scalars['ISO8601DateTime']['output']
  description: Scalars['String']['output']
  id: Scalars['UUID']['output']
  manufacturer?: Maybe<SrmManufacturer>
  name: Scalars['String']['output']
  productCategories: Array<SrmProductCategory>
  productStatus: SrmProductStatus
  updatedAt: Scalars['ISO8601DateTime']['output']
}

/** Product category */
export type SrmProductCategory = {
  __typename: 'SrmProductCategory'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
  parentCategoryId?: Maybe<Scalars['UUID']['output']>
}

/** The connection type for SrmProductCategory. */
export type SrmProductCategoryConnection = {
  __typename: 'SrmProductCategoryConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmProductCategoryEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmProductCategory>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmProductCategoryEdge = {
  __typename: 'SrmProductCategoryEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmProductCategory>
}

/** The connection type for SrmProduct. */
export type SrmProductConnection = {
  __typename: 'SrmProductConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmProductEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmProduct>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmProductEdge = {
  __typename: 'SrmProductEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmProduct>
}

export enum SrmProductStatus {
  ACTIVE = 'active',
  DRAFT = 'draft',
  OUTDATED = 'outdated',
}

export type SrmSortByContractsInput = {
  endDate?: InputMaybe<SrmOrder>
  startDate?: InputMaybe<SrmOrder>
}

export type SrmSortByExtendedUsersInput = {
  createdAt?: InputMaybe<SrmOrder>
  statusCode?: InputMaybe<SrmOrder>
}

export type SrmSortByPriceListsInput = {
  createdAt?: InputMaybe<SrmOrder>
  endDate?: InputMaybe<SrmOrder>
  startDate?: InputMaybe<SrmOrder>
}

/** Supplier */
export type SrmSupplier = {
  __typename: 'SrmSupplier'
  allProductCategories: Array<SrmProductCategory>
  categoryManager?: Maybe<SrmUser>
  createdAt: Scalars['ISO8601DateTime']['output']
  ediFrom?: Maybe<Scalars['ISO8601DateTime']['output']>
  edoFrom?: Maybe<Scalars['ISO8601DateTime']['output']>
  enterpriseNumber?: Maybe<Scalars['String']['output']>
  id: Scalars['UUID']['output']
  isManualPriceListsImportForbidden: Scalars['Boolean']['output']
  kpp?: Maybe<Scalars['String']['output']>
  legalAddress?: Maybe<Scalars['String']['output']>
  legalName: Scalars['String']['output']
  name: Scalars['String']['output']
  productCategories: Array<SrmProductCategory>
  supplierStatus: SrmSupplierStatus
}

/** The connection type for SrmSupplier. */
export type SrmSupplierConnection = {
  __typename: 'SrmSupplierConnection'
  /** A list of edges. */
  edges?: Maybe<Array<Maybe<SrmSupplierEdge>>>
  /** A list of nodes. */
  nodes?: Maybe<Array<Maybe<SrmSupplier>>>
  /** Information to aid in pagination. */
  pageInfo: PageInfo
  totalCount: Scalars['Int']['output']
}

/** An edge in a connection. */
export type SrmSupplierEdge = {
  __typename: 'SrmSupplierEdge'
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output']
  /** The item at the end of the edge. */
  node?: Maybe<SrmSupplier>
}

export type SrmSupplierInput = {
  categoryManagerId?: InputMaybe<Scalars['UUID']['input']>
  contactPersons?: InputMaybe<Array<SrmContactPersonInput>>
}

export enum SrmSupplierStatus {
  ACTIVE = 'active',
  OUTDATED = 'outdated',
}

export type SrmSuppliersFilterSetInput = {
  categoryManagerIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  ids?: InputMaybe<Array<Scalars['UUID']['input']>>
  productCategoryIds?: InputMaybe<Array<Scalars['UUID']['input']>>
  searchQuery?: InputMaybe<Scalars['String']['input']>
}

/** User */
export type SrmSystemUser = {
  __typename: 'SrmSystemUser'
  id: Scalars['UUID']['output']
  name: Scalars['String']['output']
}

/** Translation missing: en.gql.entities.transit_dc.description */
export type SrmTransitDc = {
  __typename: 'SrmTransitDc'
  dcCity: SrmCity
  id: Scalars['UUID']['output']
}

export type SrmUpdateContractInput = {
  contactPersonId?: InputMaybe<Scalars['UUID']['input']>
  priceUpdateFrequency?: InputMaybe<Scalars['String']['input']>
}

export type SrmUpdatePriceListGeoInput = {
  geoInput: SrmPriceListsGeoInput
  priceListId: Scalars['UUID']['input']
}

export type SrmUpdatePriceListInput = {
  endDate?: InputMaybe<Scalars['ISO8601Date']['input']>
  isAllowStatusChange: Scalars['Boolean']['input']
}

export type SrmUpdateUserInput = {
  productCategoriesIds: Array<Scalars['UUID']['input']>
  userRole: SrmUserRoleCode
}

/** User */
export type SrmUser = {
  __typename: 'SrmUser'
  firstName: Scalars['String']['output']
  id: Scalars['UUID']['output']
  lastName: Scalars['String']['output']
  middleName?: Maybe<Scalars['String']['output']>
}

/** User change group */
export type SrmUserChangeGroup = {
  __typename: 'SrmUserChangeGroup'
  changedByUser?: Maybe<SrmUser>
  createdAt: Scalars['ISO8601DateTime']['output']
  id: Scalars['UUID']['output']
  updatedAt: Scalars['ISO8601DateTime']['output']
  user: SrmExtendedUser
  userChanges: Array<SrmUserChangeUnion>
}

export type SrmUserChangeUnion = SrmUserProductCategoryChange | SrmUserRoleChange | SrmUserStatusChange

/** User product category change */
export type SrmUserProductCategoryChange = {
  __typename: 'SrmUserProductCategoryChange'
  id: Scalars['UUID']['output']
  productCategory: SrmProductCategory
  typeCode: SrmUserProductCategoryChangeTypeCode
}

export enum SrmUserProductCategoryChangeTypeCode {
  CREATED = 'created',
  DELETED = 'deleted',
}

/** User role change */
export type SrmUserRoleChange = {
  __typename: 'SrmUserRoleChange'
  id: Scalars['UUID']['output']
  roleCode: SrmUserRoleCode
}

export enum SrmUserRoleCode {
  CATEGORY_DIRECTOR = 'category_director',
  CATEGORY_MANAGER = 'category_manager',
  LIMITED_VIEWER = 'limited_viewer',
  OPERATIONAL_CONTROLLING = 'operational_controlling',
  SUPERVISOR = 'supervisor',
  SUPPORT = 'support',
  VIEWER = 'viewer',
}

/** User status change */
export type SrmUserStatusChange = {
  __typename: 'SrmUserStatusChange'
  id: Scalars['UUID']['output']
  statusCode: SrmUserStatusCode
}

export enum SrmUserStatusCode {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export type SrmValidateMissingRegularPrice = {
  __typename: 'SrmValidateMissingRegularPrice'
  isValid: Scalars['Boolean']['output']
}

/** Validate price list products */
export type SrmValidatePriceListProducts = {
  __typename: 'SrmValidatePriceListProducts'
  isValid: Scalars['Boolean']['output']
  productGuid: Scalars['String']['output']
  rowNumber: Scalars['String']['output']
}

export type SrmValidatePriceListProductsInput = {
  productGuid: Scalars['String']['input']
  rowNumber: Scalars['String']['input']
}

export enum SrmWarehouse {
  DARKSTORE = 'darkstore',
  HUB = 'hub',
  HUB_MEGAVYGODA = 'hub_megavygoda',
}

export type SrmWarning = {
  __typename: 'SrmWarning'
  code: SrmWarningCode
  data?: Maybe<SrmWarningDataUnion>
}

export enum SrmWarningCode {
  EXPIRING = 'EXPIRING',
  FORGOTTEN_ACTIVATION = 'FORGOTTEN_ACTIVATION',
  MISSING_REGULAR_PRICE = 'MISSING_REGULAR_PRICE',
}

export type SrmWarningDataUnion = SrmForgottenActivation | SrmMissingRegularPriceData
