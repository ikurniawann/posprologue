import {FC} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'

type Props = {
  startDate?: string | undefined
  onCallback?: (start: any) => void
  placeholder?: string | undefined
  pickerRef?: React.LegacyRef<DateRangePicker> | undefined
}

const SingleDatePicker: FC<Props> = ({startDate, onCallback, placeholder, pickerRef}) => {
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
      <input type='text' className='form-control w-100 pe-10' placeholder={placeholder} />
    </DateRangePicker>
  )
}

export {SingleDatePicker}
