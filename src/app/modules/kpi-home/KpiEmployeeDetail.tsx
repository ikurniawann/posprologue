import { ProfileHeader } from './components/ProfileHeader'
import { TableList } from './components/TableList'

const KpiEmployeeDetail = () => {
  return (
    <>
      <div className='app-container  container-xxxl '>
        <div className='row g-5 g-xl-8'>
          <ProfileHeader
            nama='Ilham Kurniawan'
            jabatan='Manager'
            targetPersen={30}
            foto='/media/avatars/300-6.jpg'
          />
        </div>

        <div className='row g-5 g-xl-8'>
          <TableList className='mb-5 mb-xl-8' />
        </div>
      </div>
    </>
  )
}

export default KpiEmployeeDetail
