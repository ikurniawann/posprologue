import {Modal} from 'react-bootstrap'
import {FC, useEffect, useState} from 'react'
import clsx from 'clsx'
import { KTIcon } from '../../../../../_metronic/helpers'
import { useSelectTreatmentModal } from '../../../order/core/_ModalProvider'
import { CUSTOMERS, Customer } from '../customer/_Mocks'

type Props = {
  prevData: Customer[]
  onSave: (treatments: Customer[]) => void
}

const SelectCustomerModal: FC<Props> = ({onSave, prevData}) => {
  const {show, closeModal} = useSelectTreatmentModal()

  const [keyword, setKeyword] = useState<string>('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer[]>(prevData)

  useEffect(() => {
    if (!show) {
      setSelectedCustomer([])
    }
  }, [show])

  const selectTreatment = (x: Customer) => () => {
    let copyCustomer = selectedCustomer.slice(0)
    let newCustomer: Customer[] = []
    if (copyCustomer.includes(x)) {
      newCustomer = copyCustomer.filter((v) => v.id !== x.id)
    } else {
      copyCustomer = [];
      copyCustomer.push(x)
      newCustomer = copyCustomer
    }

    setSelectedCustomer(newCustomer)
  }

  const filterCustomer = () => {
    if (!keyword.length) {
      return CUSTOMERS
    }

    return CUSTOMERS.filter((x) => x.name?.toLowerCase().includes(keyword?.toLowerCase()))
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
                    key={x.id}
                    className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3 cursor-pointer'
                    onClick={selectTreatment(x)}
                  >
                    <div className='d-flex flex-column'>
                      <span className='text-gray-800 fw-bold text-hover-primary mb-1'>
                        {x.name || ''}
                        <span className='mx-3'>·</span>
                        {x.group || ''}
                        <span className='mx-3'>·</span>
                        {x.phone || ''}
                        <span className='mx-3'>·</span>
                        {x.benefit || ''}
                      </span>
                    </div>
                    {selectedCustomer.includes(x) && (
                      <i className='bi bi-check-circle-fill text-success fs-1' />
                    )}
                  </div>
                ))}
              </div>
              <button
                className={clsx('btn w-100 mt-3', {
                  'btn-secondary': selectedCustomer?.length === 0,
                  'btn-primary': selectedCustomer?.length > 0,
                })}
                disabled={selectTreatment?.length === 0}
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

export {SelectCustomerModal}
