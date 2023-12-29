import {FieldArrayRenderProps, useFormikContext} from 'formik'
import {FC} from 'react'
import {RowItem} from './RowItem'

type Props = {
  isReadOnly?: boolean
  arrayHelpers: FieldArrayRenderProps
  outlet: any
}
const RowDetails: FC<Props> = ({isReadOnly, arrayHelpers, outlet}) => {
  const {values} = useFormikContext<any>()
  
  return (
    <>
      {values.details && values.details?.length > 0
        ? values.details?.map((_, i) => (
            <RowItem arrayHelpers={arrayHelpers} index={i} isReadOnly={isReadOnly} outletId={outlet?.value ?? ''} />
          ))
        : null}
    </>
  )
}

export {RowDetails}
