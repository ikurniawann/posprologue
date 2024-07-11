import { useEffect, useState } from 'react'
import React from 'react'
import { KTIcon, toAbsoluteUrl } from '../../../_metronic/helpers'
import { getLayout, ILayout, useLayout } from '../../../_metronic/layout/core'
import { ProductListWrapper } from './product-list/ProductList'
import { CartListWrapper } from './cart-list/CartList'
import { CartProvider, useCartContext } from './cart-list/core/CartProvider'
import { CalculateCart } from './cart-list/components/calculate/CalculateCart'
import { CartListHeader } from './cart-list/components/header/CarttListHeader'
import { CartTotalDiscountFormModal } from './cart-list/components/modal/CartTotalDiskonFormModal'
import { CartNoteFormModal } from './cart-list/components/modal/CartNoteFormModal'
import { CartPriceFormModal } from './cart-list/components/cart-edit-modal/CartEditFormModal'
import { SelectCustomerModal } from './customer/component/SelectCustomerModal'
import { PaymentModal } from './payment/component/PaymentModal'
import { applyDiscount, createTransaction } from './core/_requests'
import { useAuth } from '../auth'
import { PaymentProvider, usePaymentContext } from './core/PaymentProvider'
import { initialPayment } from './payment/core/_models'
import { PaymentNoteModal } from './payment-note/component/PaymentNoteModal'
import moment from 'moment'
import { Customer, initialCustomer } from '../sales-marketing/customer/core/_models'
import { ModalProvider, useSelectCustomerModal } from './customer/core/_ModalProvider'
import { toast } from 'react-toastify'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { Spinner } from 'react-bootstrap'
import { useSwal } from '@/app/core/SwalProvider'
import { FilterDropdownOutlet } from './component/FilterDropdownOutlet'
import clsx from 'clsx'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { initialFilterSalesType } from '../product-price/core/_models'
import { getSalesTypes } from '../product-price/core/_requests'

const PosList = () => {
  const { cart, set_carts, cart_data, calculate, customer, set_customer, clear_transaction, remarks, set_remarks, remove_data } = useCartContext()
  const { set_payment, set_transaction, setOutletSelected } = usePaymentContext()
  const { currentUser } = useAuth()
  const { setLayout } = useLayout()
  const [showNoteModal, setShowNoteModal] = useState<boolean>(false)
  const [showDiscountTotalModal, setShowDiscountTotalModal] = useState<boolean>(false)
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false)
  const [showPaymentNoteModal, setShowPaymentNoteModal] = useState<boolean>(false)
  const [isLoadingOrder, setLoadingOrder] = useState<boolean>(false)
  const [isLoadingPayment, setLoadingPayment] = useState<boolean>(false)
  const { showModal, closeModal } = useSelectCustomerModal()
  const [selectedOutletRequest, setSelectedOutletRequest] = useState<any>(null)
  const [selectedSalesTypeRequest, setSelectedSalesTypeRequest] = useState<any>(null)

  const [config, setConfig] = useState<ILayout>(getLayout())

  const { swal } = useSwal()

  const updateData = (fieldsToUpdate: Partial<ILayout>) => {
    const updatedData = { ...config, ...fieldsToUpdate }
    setConfig(updatedData)
  }

  const handleTransaction = (order?: boolean) => {

    if (order) {
      setLoadingOrder(true)
    } else {
      // setLoadingPayment(true)
    }

    const localCart = localStorage.getItem('cart')
    const cartParseds = JSON.parse(localCart!);
    const cartProducts = cartParseds.map((cart) => {

      const sell_price = cart?.product_price
      const discount = cart?.discount ?? 0

      const discountAmount = ((sell_price! * cart.qty!) * discount!) / 100;
      const discountedPercentPrice = discountAmount ?? 0;
      const price_discount = discount! > 0 ? cart?.discount_type === 'percent' ? discountedPercentPrice : discount! : 0

      return {
        product_guid: cart?.product_id || '',
        product_category_id: cart?.product?.category?.id || '',
        product_name: cart?.product?.name || '',
        product_category_name: cart?.product?.category?.name || '',
        product_thumbnail: cart?.product?.image_thumbnail_url || '',
        varian_guid: cart?.variant?.product_variant_id || '',
        varian_name: cart?.variant?.type + ' ' + cart?.variant?.variant,
        varian_sku: cart?.variant?.sku || '',
        sell_price: sell_price - price_discount,
        qty: cart.qty,
        hpp: cart?.variant?.price_combination?.hpp ?? 0,
        price: cart?.product_price,
        discount: cart?.discount ?? 0,
        discount_type: cart?.discount_type,
        remarks: cart?.remarks ?? ''
      }
    })

    const body = {
      outlet_guid: selectedOutletRequest?.value,
      customer_guid: customer.guid,
      customer_name: customer.full_name,
      transaction_type: 'Point of Sales',
      remarks: remarks,
      reference_id: '',
      product: cartProducts
    }

    set_transaction(body)

    if (!order) {
      setShowPaymentModal(true)
      return
    }

    createTransaction(body)
      .then((data: any) => {

        if (data?.response?.code === RESP.SUCCESS) {

          const transaction_guid = data?.response?.data?.guid!
          if (calculate.total_discount > 0) {

            const discount_type = calculate.total_discount_perc > 0 ? 'percentage' : 'amount'
            const discount_value = discount_type === 'percentage' ? calculate.total_discount / 100 : calculate.total_discount
            const body = {
              transaction_guid: transaction_guid!,
              discount: {
                guid: '',
                discount_type: discount_type, // percentage, amount
                discount_value: discount_value.toString()
              },
              remarks: ''
            }

            applyDiscount(body)

          }

          if (order) {
            clear_transaction()
            swal!.fire({
              title: 'Order success',
              icon: 'success',
              buttonsStyling: false,
              confirmButtonText: 'Ok',
              customClass: {
                confirmButton: 'btn fw-bold btn-primary',
              },
            })
          } else {
            set_payment({ ...initialPayment, transaction_guid: transaction_guid })
            setShowPaymentModal(true)
          }
          return
        }

        toast.error(data?.response?.message_en)
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (order) {
          setLoadingOrder(false)
        } else {
          setLoadingPayment(false)
        }
      })
  }

  const clearCustomer = () => {
    set_customer(initialCustomer)
  }

  const loadSalesTypes = async (inputValue: any) => {
    try {
      const requestBody = initialFilterSalesType
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name_value = inputValue
      requestBody!.sort = 'ASC'
      const data = await getSalesTypes(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.id,
        label: item.name,
      }))

      console.log('1111');
      if(!Boolean(selectedSalesTypeRequest?.value) && (options ?? []).length > 0){
        console.log('dsadasd');
        setSelectedOutletRequest({value: options![0]})
      }

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  useEffect(() => {
    setLayout(config)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config])

  useEffect(() => {
    const toggleAside = document.getElementById('kt_aside_toggle')
    // if (toggleAside) {
    //   toggleAside.click()
    // }

    // change header
    updateData({
      header: {
        ...config.header,
        posPage: true,
      },
      aside: {
        ...config.aside,
        minimized: true,
      },
    })

    return () => {
      if (toggleAside) {
        toggleAside.click()
      }
      setLayout({ ...config, header: { ...config.header, posPage: false } })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const localCart = localStorage.getItem('cart')
    const localCustomer = localStorage.getItem('customer')
    const localRemarks = localStorage.getItem('remarks')
    if (localCart) {
      const cartParseds = JSON.parse(localCart);
      set_carts(cartParseds)
    }
    if (localCustomer) {
      const customerParseds = JSON.parse(localCustomer);
      set_customer(customerParseds)
    }

    if (localRemarks) {
      set_remarks(localRemarks)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {

    if (!currentUser) {
      return
    }

    setSelectedOutletRequest(
      {
        label: currentUser.detail_data?.outlet?.name,
        value: currentUser.detail_data?.outlet?.guid
      }
    )

    setOutletSelected(
      {
        name: currentUser.detail_data?.outlet?.name,
        guid: currentUser.detail_data?.outlet?.guid
      }
    )

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])



  return (
    <>
      <div className='d-flex flex-column flex-xl-row'>
        <div className='d-flex flex-column me-xl-9 mb-10 mb-xl-0 w-100'>
          <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
            <div className='card-body p-5'>
              <div className='row'>
                <div className='col'>
                  <span className='text-muted fs-6'>Date</span>

                  <div className='d-flex align-items-center position-relative w-100'>
                    <SingleDatePicker
                      startDate={moment().format('MM/DD/yyyy')}
                      onCallback={(start) => {
                        // setFieldValue('join_date', moment(start).format('yyyy-MM-DD'))
                      }}
                      placeholder='Select Date'
                      disabled
                      customInput={
                        <div className='position-relative w-100'>
                          <span
                            className={clsx('form-control w-100 pe-10', {
                              'bg-disabled': true,
                            })}
                            style={{ zIndex: 1 }}
                          >
                            {moment().format('DD MMMM yyyy')}
                          </span>
                          <input
                            type='text'
                            disabled
                            className='position-absolute form-control w-100 h-100 pe-10'
                            style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                            readOnly={true}
                          />
                        </div>
                      }
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </div>
                <div className='col'>
                  <span className='text-muted fs-6'>Outlet</span>
                  <div className='text-dark fw-bold fs-3 mb-0'>
                    {/* {currentUser?.detail_data?.outlet?.outlet_name!} */}
                    <FilterDropdownOutlet
                      currentValue={selectedOutletRequest || null}
                      onValueChange={(newValue) => {
                        setSelectedOutletRequest(newValue)
                        if (newValue) {
                          setOutletSelected(
                            {
                              guid: newValue.value,
                              name: newValue?.label
                            })
                        }
                      }}
                    />
                  </div>
                </div>
                <div className='col'>
                  <span className='text-muted fs-6'>Select Type</span>
                  <DropdownAsyncSelect
                    loadOptions={loadSalesTypes}
                    placeholder='Select Type'
                    value={
                      selectedSalesTypeRequest
                    }
                    onChange={(e: any) =>
                      setSelectedSalesTypeRequest(e)
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          <ProductListWrapper />
        </div>
        <div className='flex-row-auto w-xl-450px'>
          <div className='card card-flush bg-body' id='kt_pos_form'>
            <div className='card-header'>
              <div className="card-title">
                <div className="row">
                  <div className="col">
                    <span className="text-muted text-hover-primary fs-6">Customer</span>
                    <h1 className="page-heading d-flex text-dark fw-bold fs-2 flex-column justify-content-center mt-2 mb-0">{customer?.full_name ?? 'Guest'}</h1>
                  </div>
                  {customer.guid !== '' &&
                    <button
                      onClick={clearCustomer}
                      type='button'
                      className='btn btn-icon btn-sm btn-light btn-icon-danger'
                      data-kt-dialer-control='increase'
                    >
                      <i className="ki-solid ki-cross-square fs-2x" />
                    </button>}
                </div>
              </div>
              <div className='card-toolbar'>
                <div className="row">
                  <div className="col-auto">
                    <button type="button" className="btn btn-light-primary p-2">
                      <i className="ki-duotone ki-user-edit fs-2hx                        ">
                        <span className="path1"></span>
                        <span className="path2"></span>
                        <span className="path3"></span>
                      </i>
                    </button>
                  </div>
                  <div className="col-auto">
                    <button type="button" className="btn btn-light-primary p-2" onClick={() => showModal()}>
                      <i className="ki-duotone ki-menu fs-2hx">
                        <span className="path1"></span>
                        <span className="path2"></span>
                        <span className="path3"></span>
                        <span className="path4"></span>
                      </i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className='card-body pt-0'>
              <CartListWrapper />
              {cart_data.length > 0 && <div className='bg-body' id='kt_pos_form'>
                <div className='row'>
                  <div className="col-4 mb-5">
                    <h1
                      className='btn btn-light-warning fw-bold py-2 w-100'
                      onClick={() => setShowDiscountTotalModal(true)}
                    >
                      Discount
                    </h1>
                  </div>
                  <div className="col-4 mb-5">
                    <h1
                      className='btn btn-light-info fw-bold py-2 w-100'
                      onClick={() => setShowNoteModal(true)}
                    >
                      Note
                    </h1>
                  </div>
                  <div className="col-4 mb-5">
                    <h1
                      className='btn btn-light-danger fw-bold py-2 w-100'
                      onClick={() => remove_data(null!)}
                    >
                      Clear
                    </h1>
                  </div>
                </div>
              </div>}
              {/* <div className='card card-flush bg-body mb-5' id='kt_pos_form'>
                <div className='card-header'>
                  <h1 className='page-heading d-flex text-primary fw-bold fs-4 my-0 flex-column cursor-pointer text-hover-primary justify-content-center'>Shipping</h1>
                </div>
              </div> */}
              <CalculateCart />
              <div className='row'>
                <div className='col-6'>
                  <button
                    className='btn btn-outline btn-outline-primary fs-2 w-100'
                    disabled={cart_data.length === 0 || isLoadingOrder}
                    onClick={() => handleTransaction(true)}>
                    {isLoadingOrder ? (
                      <Spinner animation='border' color='white' size='sm' />
                    ) : (
                      'Save'
                    )}
                  </button>
                </div>
                <div className='col-6'>
                  <button
                    disabled={cart_data.length === 0 || isLoadingPayment}
                    className='btn btn-primary fs-2 w-100'
                    onClick={() => handleTransaction()}>
                    {isLoadingPayment ? (
                      <Spinner animation='border' color='white' size='sm' />
                    ) : (
                      'Payment'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PaymentModal
        show={showPaymentModal}
        closeModal={() => setShowPaymentModal(false)}
        showNoteModal={() => setShowPaymentNoteModal(true)} />
      <PaymentNoteModal
        show={showPaymentNoteModal}
        closeModal={() => setShowPaymentNoteModal(false)}
        closeModalPayment={() => setShowPaymentModal(false)} />
      <CartTotalDiscountFormModal
        show={showDiscountTotalModal}
        closeModal={() => setShowDiscountTotalModal(false)}
      />
      <CartNoteFormModal show={showNoteModal} closeModal={() => setShowNoteModal(false)} />
      <SelectCustomerModal
        prevData={customer!}
        onSave={(data: Customer) => {
          set_customer(data)
          closeModal()
        }}
      />
      {cart !== undefined && <CartPriceFormModal />}
    </>
  )
}

const PosListWrapper = () => {
  return (
    <CartProvider>
      <PaymentProvider>
        <ModalProvider>
          <PosList />
        </ModalProvider>
      </PaymentProvider>
    </CartProvider>
  )
}

export { PosListWrapper }
