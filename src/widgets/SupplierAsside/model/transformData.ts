import type { GetContactsBySupplierFragment } from 'src/entities/Contact'
import type { GetSupplierFragment, UpdateSupplierMutationVariables } from 'src/entities/Supplier'

import { DEFAULT_FORM_DATA } from '../config/consts'
import type { FormDataType } from '../config/types'

interface TransformDataType {
  input(supplier?: GetSupplierFragment, contactPersons?: GetContactsBySupplierFragment[]): FormDataType
  output(props: { formData: FormDataType; id: string }): UpdateSupplierMutationVariables
}

export const transformData: TransformDataType = {
  input: (supplier, contactPersons) => {
    if (!supplier) {
      return DEFAULT_FORM_DATA
    }

    const { categoryManager } = supplier
    const contractPersonsInput = contactPersons?.map(({ id, name, jobTitle, email, phone, comments }) => ({
      id,
      name,
      jobTitle,
      email,
      phone,
      comments,
    }))

    return {
      contactPersons: contractPersonsInput,
      categoryManagerId: categoryManager?.id ?? null,
    }
  },
  output: ({ formData, id }) => ({
    id,
    supplierParams: formData,
  }),
}
