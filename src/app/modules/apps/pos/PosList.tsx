import { useContext, useLayoutEffect } from 'react'
import React from 'react'
import { KTIcon, toAbsoluteUrl } from '../../../../_metronic/helpers'
import { useLayout } from '../../../../_metronic/layout/core'
import { ListViewProvider } from '../user-management/users-list/core/ListViewProvider'
import { ProductListWrapper } from './product-list/ProductList'
import { CartListWrapper } from './cart-list/CartList'
import { CartProvider, useCartContext } from './cart-list/core/CartProvider'
import { CalculateCart } from './cart-list/components/calculate/CalculateCart'

const PosList = () => {
  const { config, updateConfig } = useLayout()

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
            <div className='card-header pt-5'>
              <h3 className='card-title fw-bold text-gray-800 fs-2qx'>Current Order</h3>
              <div className='card-toolbar'>
                <a href='#' className='btn btn-light-primary fs-4 fw-bold py-4'>
                  Clear All
                </a>
              </div>
            </div>
            <div className='card-body pt-0'>
              <CartListWrapper />
              <CalculateCart/>
              <div className='m-0'>
                <h1 className='fw-bold text-gray-800 mb-5'>Actions</h1>
                <div
                  className='d-flex flex-equal gap-3 gap-xxl-5 px-0 mb-5'
                >
                  <button className='btn btn-info fs-2 w-50 py-4'>Customer</button>
                  <button className='btn btn-dark fs-2 w-50 py-4'>Shipping</button>
                </div>
                <div
                  className='d-flex flex-equal gap-3 gap-xxl-5 px-0 mb-5'
                >
                  <button className='btn btn-secondary fs-2 w-50 py-4'>Keterangan</button>
                  <button className='btn btn-primary fs-2 w-50 py-4'>Discount</button>
                </div>
                <div
                  className='d-flex flex-equal gap-3 gap-xxl-5 px-0 mb-12'
                >
                  <button className='btn btn-danger fs-2 w-50 py-4'>Empty Cart</button>
                  <button className='btn btn-success fs-2 w-50 py-4'>Order</button>
                </div>
                <button className='btn btn-primary fs-1 w-100 py-4'>Payment</button>
              </div>
            </div>
          </div>
        </div>
      </div>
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
