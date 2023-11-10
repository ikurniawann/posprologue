import {FC, ReactNode} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'

type Props = {
  startDate?: string | undefined
  onCallback?: (start: any) => void
  placeholder?: string | undefined
  pickerRef?: React.LegacyRef<DateRangePicker> | undefined
  disabled?: boolean
  readOnly?: boolean
  customInput?: ReactNode
}

const SingleDatePicker: FC<Props> = ({
  startDate,
  onCallback,
  placeholder,
  pickerRef,
  disabled,
  readOnly,
  customInput,
}) => {
  return (
    <DateRangePicker
      ref={pickerRef}
      initialSettings={{
        singleDatePicker: true,
        showDropdowns: true,
        startDate,
      }}
      onCallback={onCallback}
    >
      {customInput ? (
        customInput
      ) : (
        <input
          type='text'
          className='form-control w-100 pe-10'
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
        />
      )}
    </DateRangePicker>
  )
}

export {SingleDatePicker}
