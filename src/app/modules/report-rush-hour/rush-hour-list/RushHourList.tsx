import { KTCard } from '../../../../_metronic/helpers'
import { RushHourTable } from './table/RushHourTable'

const RushHourList = ({data}) => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <RushHourTable datas={data} />
      </KTCard>
    </>
  )
}

const RushHourListWrapper = ({data}) => <RushHourList data={data} />

export { RushHourListWrapper }

