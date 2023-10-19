import {FC, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {KTIcon} from '@/_metronic/helpers'
import {initialFilterOutlet, Outlet} from '../../outlet/core/_models'
import {getOutlets} from '../../outlet/core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'

type Props = {
  show: boolean
  closeModal: () => void
  onSelect: (data: Outlet) => void
}

const OutletListModal: FC<Props> = ({show, closeModal, onSelect}) => {
  const [keyword, setKeyword] = useState<string>('')
  const [outlets, setOutlets] = useState<Array<Outlet>>([])

  const filterOutlet = () => {
    if (!keyword?.length) {
      return outlets
    }

    return outlets.filter((x) => x.name?.toLowerCase().includes(keyword?.toLowerCase()))
  }

  const fetchOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(res?.response?.data || [])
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
                    key={x.name}
                    className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3 cursor-pointer'
                    onClick={() => onSelect(x)}
                  >
                    <div className='d-flex flex-column'>
                      <h4 className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        {x.name || ''}
                      </h4>
                      <span>{x.region?.address}</span>
                      <div className='d-flex flex-row gap-2 mt-2'>
                        <span className='badge badge-danger'>0 Order Unassign</span>
                        <span className='badge badge-secondary'>0 Order Expired</span>
                        <span className='badge badge-warning'>0 Order Perlu Konfirmasi</span>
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
