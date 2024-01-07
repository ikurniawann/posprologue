import {KTIcon} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {FC, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {useAuth} from '../../auth'
import {initialFilterOutlet} from '../../outlet/core/_models'
import {useBookOrder} from '../core/BookOrderProvider'
import {OutletWithStatus} from '../core/_models'
import {getOutletWithStatus} from '../core/_requests'

type Props = {
  show: boolean
  closeModal: () => void
  onSelect: (data: OutletWithStatus) => void
}

const OutletListModal: FC<Props> = ({show, closeModal, onSelect}) => {
  const [keyword, setKeyword] = useState<string>('')
  const [outlets, setOutlets] = useState<Array<OutletWithStatus>>([])
  const {currentUser} = useAuth()

  const {updateOutlet} = useBookOrder()

  const filterOutlet = () => {
    if (!keyword?.length) {
      return outlets
    }

    return outlets.filter((x) => x.outlet_name?.toLowerCase().includes(keyword?.toLowerCase()))
  }

  const fetchOutlets = async (limit = 1000) => {
    try {
      const res = await getOutletWithStatus({...initialFilterOutlet, limit})
      if (res.response?.code === RESP.SUCCESS) {
        // if ((res?.response?.total_data || 0) <= (res?.response?.data || []).length) {
        setOutlets(res?.response?.data || [])
        if ((res?.response?.data || []).length > 0) {
          if (
            currentUser?.detail_data?.outlet?.outlet_id &&
            currentUser?.detail_data?.outlet?.outlet_name
          ) {
            const outlet = currentUser?.detail_data?.outlet
            updateOutlet({outlet_guid: outlet?.outlet_id, outlet_name: outlet?.outlet_name})
          } else {
            updateOutlet(res!.response!.data![0])
          }
        }
        // return
        // }

        // fetchOutlets(res?.response?.total_data)
        // const totalData = res?.response?.total_data
        // const dataLength = res?.response?.data?.length
        // const total = (res?.response?.total_data || 0) <= (res?.response?.data || []).length
        // console.log({total, totalData, dataLength})
        // // fetchOutlets(totalData)
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchOutlets()
  }, [])

  return (
    <Modal show={show} onHide={closeModal}>
      <div className='modal-content'>
        <div className='modal-body'>
          <div className='row'>
            <div className='col-12'>
              <h3 className='text-center'>Outlet List</h3>
            </div>
            <div className='col-12'>
              <div className='d-flex align-items-center position-relative w-100 border rounded mt-3'>
                <KTIcon iconName='magnifier' className='fs-3 position-absolute ms-3' />
                <input
                  type='text'
                  id='kt_filter_search'
                  className='form-control form-control-white form-control-sm form-control-flush w-100 ps-10'
                  placeholder='Search'
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
            </div>
            <div className='col-12'>
              <div className='mh-250px d-flex flex-column overflow-auto mt-5'>
                {filterOutlet().map((x) => (
                  <div
                    key={x.outlet_name}
                    className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3 cursor-pointer'
                    onClick={() => onSelect(x)}
                  >
                    <div className='d-flex flex-column'>
                      <h4 className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        {x.outlet_name || ''}
                      </h4>
                      <span>{x.outlet_address}</span>
                      <div className='d-flex flex-row gap-2 mt-2'>
                        <span className='badge badge-danger'>{x.unassign} Order Unassign</span>
                        <span className='badge badge-secondary'>
                          {x.order_expired} Order Expired
                        </span>
                        <span className='badge badge-warning'>
                          {x.need_confirm} Order Perlu Konfirmasi
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export {OutletListModal}
