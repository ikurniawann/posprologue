import { useLayoutEffect, useState } from 'react'
import React from 'react'
import { KTIcon, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { useLayout } from '../../../../_metronic/layout/core'
import { ProductListWrapper } from './product-list/ProductList'
import { CartListWrapper } from './cart-list/CartList'
import { CartProvider } from './cart-list/core/CartProvider'
import { CalculateCart } from './cart-list/components/calculate/CalculateCart'
import { CartListHeader } from './cart-list/components/header/CarttListHeader'
import { CartTotalDiscountFormModal } from './cart-list/components/modal/CartTotalDiskonFormModal'
import { CartNoteFormModal } from './cart-list/components/modal/CartNoteFormModal'

const PosList = () => {
  const { config, updateConfig } = useLayout()
  const [showShippingModal, setShowShippingModal] = useState<boolean>(false)
  const [showNoteModal, setShowNoteModal] = useState<boolean>(false)
  const [showDiscountTotalModal, setShowDiscountTotalModal] = useState<boolean>(false)

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])

  return (
    <>
      <div className='d-flex flex-column flex-xl-row'>
        <div className='d-flex flex-column me-xl-9 mb-10 mb-xl-0 w-100'>
          <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
            <div className='card-header'>
              <div className='page-title d-flex flex-wrap me-3 flex-column justify-content-center'>
                <h1 className='page-heading d-flex text-dark fw-bold fs-3 my-0 flex-column justify-content-center'>Lorem Ipsum</h1>
                <span className='text-muted text-hover-primary'>Nama Outlet</span>
              </div>
              <div className='page-title d-flex flex-wrap me-3 flex-column justify-content-center'>
                <h1 className='page-heading d-flex text-dark fw-bold fs-3 my-0 flex-column justify-content-center'>19-09-2023</h1>
                <span className='text-muted text-hover-primary'>Tanggal</span>
              </div>
              <div className='page-title d-flex flex-wrap me-3 flex-column justify-content-center'>
                <h1 className='page-heading d-flex text-dark fw-bold fs-3 my-0 flex-column justify-content-center'>Jhon Doe</h1>
                <span className='text-muted text-hover-primary'>Nama User</span>
              </div>
              <div className='page-title d-flex flex-wrap me-3 flex-column justify-content-center'>
                <select
                  className='form-select form-select-solid fw-bolder'
                  data-kt-select2='true'
                  data-placeholder='Select option'
                  data-allow-clear='true'
                  data-kt-user-table-filter='two-step'
                  data-hide-search='true'
                // onChange={(e) => setLastLogin(e.target.value)}
                // value={lastLogin}
                >
                  <option value='Yesterday'>Type 1</option>
                  <option value='20 mins ago'>Type 2</option>
                  <option value='5 hours ago'>Type 3</option>
                </select>
              </div>
            </div>
          </div>
          <ProductListWrapper />
        </div>
        <div className='flex-row-auto w-xl-450px'>
          <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
            <div className='card-header'>
              <h1 className='card-title fw-bold fs-3'>
                <img
                  src={toAbsoluteUrl('/media/svg/avatars/blank.svg')}
                  className='w-50px h-50px rounded-3 me-3'
                  alt=''
                /> Guest</h1>
              <div className='card-toolbar'>
                <button
                  type='button'
                  className='btn btn-icon btn-sm btn-light btn-icon-gray-400 me-3'
                  data-kt-dialer-control='increase'
                >
                  <KTIcon iconName='magnifier' className='fs-1' />
                </button>
              </div>
            </div>
          </div>
          <div className='card card-flush bg-body' id='kt_pos_form'>
            <CartListHeader />
            <div className='card-body pt-0'>
              <CartListWrapper />
              <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
                <div className='card-header'>
                  <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center' onClick={() => setShowDiscountTotalModal(true)}>Discount</h1>
                  {/* <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center'>Tax</h1> */}
                  {/* <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center'>Service</h1> */}
                  <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center' onClick={() => setShowNoteModal(true)}>Note</h1>
                </div>
              </div>
              <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
                <div className='card-header'>
                  <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center'>Shipping</h1>
                </div>
              </div>
              <CalculateCart />
              <div className='m-0'>
                <h1 className='fw-bold text-gray-800 mb-5'>Actions</h1>
                <div
                  className='d-flex flex-equal gap-3 gap-xxl-5 px-0 mb-12'
                >
                  <button className='btn btn-success fs-3 w-50 py-4'>Order</button>
                  <button className='btn btn-primary fs-2 w-50 py-4'>Payment</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CartTotalDiscountFormModal
        show={showDiscountTotalModal}
        closeModal={() => setShowDiscountTotalModal(false)}
      />
      <CartNoteFormModal
        show={showNoteModal}
        closeModal={() => setShowNoteModal(false)}
      />
    </>
  )
}

const PosListWrapper = () => {
  return (
    <CartProvider>
      <PosList />
    </CartProvider>
  )
}

export { PosListWrapper }
