import { Modal } from 'react-bootstrap'
import { FC, useEffect, useState } from 'react'
import clsx from 'clsx'
import { KTIcon } from '../../../../../_metronic/helpers'
import { useSelectCustomerModal } from '../core/_ModalProvider'
import { Customer, initialFilter } from '@/app/modules/sales-marketing/customer/core/_models'
import { getCustomers } from '@/app/modules/sales-marketing/customer/core/_requests'


type Props = {
  prevData: Customer
  onSave: (treatments: Customer) => void
}

const SelectCustomerModal: FC<Props> = ({ onSave, prevData }) => {
  const { show, closeModal } = useSelectCustomerModal()

  const [keyword, setKeyword] = useState<string>('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(prevData)
  const [customers, setCustomers] = useState<Array<Customer>>([])

  useEffect(() => {
    if (prevData) setSelectedCustomer(prevData)
  }, [prevData])

  const getCustomerList = async (limit = 10) => {

    try {
      const res = await getCustomers({
        ...initialFilter,
        filter: { ...initialFilter.filter },
        limit,
      })
      const total = res?.response?.total_data || 10
      if (total > limit) {
        getCustomerList(total)
        return
      }

      setCustomers(res.response?.data || [])
    } catch (error) { }
  }

  useEffect(() => {
    getCustomerList()
  }, [])

  const selectCustomer = (x: Customer) => () => {
    let copyCustomer = x

    setSelectedCustomer(copyCustomer)
  }

  const filterCustomer = () => {
    if (!keyword.length) {
      return customers
    }

    return customers.filter((x) => x.full_name?.toLowerCase().includes(keyword?.toLowerCase()))
  }

  return (
    <Modal
      show={show}
      role='dialog'
      onHide={closeModal}
      className='modal fade'
      dialogClassName='h-200px'
    >
      <div className='modal-content'>
        <div className='modal-body'>
          <div className='row'>
            <div className='col-12'>
              <h3 className='text-center'>Customer List</h3>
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
                {filterCustomer().map((x) => (
                  <div
                    key={x?.guid}
                    className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3 cursor-pointer'
                    onClick={selectCustomer(x)}
                  >
                    <div className='d-flex flex-column'>
                      <span className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        {x.full_name || ''}
                      </span>
                      <span className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        {x.phone_number || ''}
                      </span>
                    </div>
                    {selectedCustomer?.guid!.includes(x?.guid!) && (
                      <i className='bi bi-check-circle-fill text-success fs-1' />
                    )}
                  </div>
                ))}
              </div>
              <button
                className={clsx('btn w-100 mt-3', {
                  'btn-secondary': !selectedCustomer,
                  'btn-primary': selectedCustomer,
                })}
                disabled={!selectCustomer}
                onClick={() => onSave(selectedCustomer)}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export { SelectCustomerModal }
