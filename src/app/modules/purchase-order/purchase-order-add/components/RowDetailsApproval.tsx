import {FieldArrayRenderProps, useFormikContext} from 'formik'
import {FC} from 'react'
import {RowItemApproval} from './RowItemApproval'

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
}
const RowDetailsApproval: FC<Props> = ({isReadOnly, arrayHelpers}) => {
  const {values} = useFormikContext<any>()
  return (
    <>
      {values.approval_users && values.approval_users?.length > 0
        ? values.approval_users?.map((_, i) => (
            <RowItemApproval arrayHelpers={arrayHelpers} index={i} isReadOnly={isReadOnly} />
          ))
        : null}
    </>
  )
}

export {RowDetailsApproval}
