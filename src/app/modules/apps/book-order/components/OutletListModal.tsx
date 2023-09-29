import {FC, useState} from 'react'
import {Modal} from 'react-bootstrap'
import {KTIcon} from '../../../../../_metronic/helpers'

type Props = {
  show: boolean
  closeModal: () => void
  onSelect: (data: any) => void
}

const OUTLETS = [
  {
    name: 'Hotel Padma Bandung',
    count: 21,
    address: 'Jl. Sukakarya 2 No 40 Bandung',
    unassign: 21,
    expired: 3,
    needconfigm: 5,
  },
  {
    name: 'Hotel Vio Pasteur Bandung',
    count: 21,
    address: 'Jl. Sukakarya 2 No 40 Bandung',
    unassign: 21,
    expired: 3,
    needconfigm: 5,
  },
  {
    name: 'Hotel Vio Simatupang Jakarta',
    count: 21,
    address: 'Jl. Sukakarya 2 No 40 Bandung',
    unassign: 21,
    expired: 3,
    needconfigm: 5,
  },
  {
    name: 'Hotel Vio Cibubur Bogor',
    count: 21,
    address: 'Jl. Sukakarya 2 No 40 Bandung',
    unassign: 21,
    expired: 3,
    needconfigm: 5,
  },
]

const OutletListModal: FC<Props> = ({show, closeModal, onSelect}) => {
  const [keyword, setKeyword] = useState<string>('')

  const filterOutlet = () => {
    if (!keyword?.length) {
      return OUTLETS
    }

    return OUTLETS.filter((x) => x.name?.toLowerCase().includes(keyword?.toLowerCase()))
  }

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
                      <span>{x.address}</span>
                      <div className='d-flex flex-row gap-2 mt-2'>
                        <span className='badge badge-danger'>{x.unassign} Order Unassign</span>
                        <span className='badge badge-secondary'>{x.expired} Order Expired</span>
                        <span className='badge badge-warning'>
                          {x.needconfigm} Order Perlu Konfirmasi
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
