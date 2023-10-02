import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ChartHorizontal } from './components/ChartHorizontal'
import { LineChart } from './components/LineChart'
import { ProfileHeader } from './components/ProfileHeader'
import { SimpleLineChart } from './components/SimpleLineChart'
import { TableList } from './components/TableList'


const KpiEmployeeDetail = () => {
    return (
        <>
            <Routes>
                <Route element={<Outlet />}>
                    <Route index element={<Navigate to='/apps/KPI/manager/detail' />} />
                </Route>
            </Routes>
            <div className='app-container  container-xxxl '>
                <div className='row g-5 g-xl-8'>
                    <ProfileHeader nama='Ilham Kurniawan' jabatan='Manager' targetPersen={30} foto='/media/avatars/300-6.jpg' />
                </div>

                <div className="row g-5 g-xl-8">
                    <TableList className='mb-5 mb-xl-8' />
                </div>

            </div>
        </>
    )
}

export default KpiEmployeeDetail
