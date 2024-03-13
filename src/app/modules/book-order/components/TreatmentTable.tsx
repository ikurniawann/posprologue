import {FC, useEffect, useMemo, useRef, useState} from 'react'
import {BookingOrderDetail} from '../core/_models'
import {BookingOrder} from '../../order-list/core/_models'
import {addTreatment, deleteTreatment, getBookingDetail} from '../core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {useSwal} from '@/app/core/SwalProvider'
import {SelectTreatmentModal} from '../../order/components/SelectTreatmentModal'
import {ProductPrice} from '../../order/core/_models'
import {useSelectTreatmentModal} from '../../order/core/_ModalProvider'
import {useAuth} from '../../auth'

type Props = {
  order?: BookingOrder
  show?: boolean
}

const TreatmentTable: FC<Props> = ({order, show}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [bookingDetail, setBookingDetail] = useState<BookingOrderDetail | undefined>(undefined)
  const [treatments, setTreatments] = useState<any[]>([])
  const {swal} = useSwal()
  const {showModal, closeModal: closeSelectTreatment} = useSelectTreatmentModal()

  const {hasAccess} = useAuth()

  const fetchBookingOrderDetail = async () => {
    try {
      setIsLoading(true)
      const res = await getBookingDetail(order?.guid || '')
      if (res?.response?.code === RESP.SUCCESS) {
        setBookingDetail(res?.response?.data || undefined)
        setTreatments(
          (res?.response?.data?.detail || []).map((detail: any) => {
            return {
              ...detail,
              product: {
                ...detail.product,
                name: detail?.product?.product_name || '',
              },
            }
          })
        )
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const doDeleteTreatment = async (skus: any) => {
    try {
      const body = {sku: skus}
      const res = await deleteTreatment(order?.guid || '', body)
      if (res?.response === RESP.MSG_SUCCESS) {
        // const newTreatments = treatments?.slice(0)
        // swal
        //   ?.fire({
        //     title: 'Data berhasil dihapus',
        //     icon: 'success',
        //     buttonsStyling: false,
        //     confirmButtonText: 'Ok, mengerti!',
        //     customClass: {
        //       confirmButton: 'btn fw-bold btn-primary',
        //     },
        //   })
        //   .then((result) => {
        //     if (result.isConfirmed) {
        //       setForm({
        //         ...form,
        //         treatment: treatments?.filter((x) => x.product?.varian_sku !== sku),
        //       })
        //     }
        //   })
      }
    } catch (error) {
      console.error(error)
    }
  }

  const qtyRef = useRef<NodeJS.Timeout>()

  const treatmentCrud = async (data: Array<ProductPrice>) => {
    try {
      setIsLoading(true)
      const treatmentData = data.map((x) => {
        const obj = {
          book_detail_guid: null,
          product: {
            ...x.product,
            sell_price: x.price?.[0]?.sell_price,
            varian_sku: x.sku,
            qty: x.qty,
          },
        }

        return obj as any
      })
      console.log({data, treatmentData})

      // search deleted treatment
      const deletedTreatments: any = []
      bookingDetail?.detail?.forEach((tr) => {
        if (data.filter((x) => x.sku === tr.product?.varian_sku).length === 0) {
          deletedTreatments.push(tr)
        }
      })

      if (deletedTreatments.length) {
        await doDeleteTreatment(deletedTreatments.map((x) => x.product?.varian_sku))
      }

      // add/update treatment
      if (treatmentData?.length) {
        const newTreatments: any[] = []
        treatmentData?.forEach((tr) => {
          newTreatments.push({sku: tr.product?.varian_sku, qty: tr.product?.qty})
        })

        if (newTreatments?.length) {
          const body = {
            product: newTreatments,
          }
          await addTreatment(order?.guid || '', body)
        }
      }
      fetchBookingOrderDetail()
      // setTreatments(treatmentData)
      closeSelectTreatment()
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteTreatment = async (sku: string) => {
    try {
      setIsLoading(true)
      await doDeleteTreatment([sku])
      fetchBookingOrderDetail()
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }

    swal?.fire({
      title: 'Data berhasil dihapus',
      icon: 'success',
      buttonsStyling: false,
      confirmButtonText: 'Ok, mengerti!',
      customClass: {
        confirmButton: 'btn fw-bold btn-primary',
      },
    })
    // .then((result) => {
    //   if (result.isConfirmed) {
    //     result?.dismiss()
    //   }
    // })
  }

  useEffect(() => {
    if (order) {
      fetchBookingOrderDetail()
    }
  }, [order])

  const checkAccess = () => {
    let access = true
    if (!hasAccess) return false
    Object.keys(hasAccess).forEach((key) => {
      if (hasAccess[key] === false) {
        access = false
      }
    })
    return access
  }

  const isComplete = useMemo(() => {
    const statuses = ['complete', 'canceled']
    return statuses.includes(order?.status_booking?.toLowerCase() || '') || !checkAccess()
  }, [order])

  const prevData = useMemo(() => {
    return treatments?.map(
      (x) =>
        ({
          product: {...x.product},
          sku: x.product?.varian_sku,
          price: [
            {
              sell_price: x.product?.sell_price,
            },
          ],
          // sell_price: x.product?.sell_price,
          qty: x.product?.qty,
        } as ProductPrice)
    )
  }, [treatments])

  return (
    <>
      <div className='col-12 position-relative'>
        {treatments?.length > 0 && (
          <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
            {/* begin::Table head */}
            <thead>
              <tr className='fw-bold text-muted'>
                <th className='min-w-150px'>Treatment</th>
                <th className='min-w-140px'>Durasi</th>
                <th className='min-w-120px'>Quantity</th>
                <th className='min-w-120px'>Harga</th>
                <th className='min-w-120px'>Subtotal</th>
                {!isComplete && <th className='min-w-120px'></th>}
              </tr>
            </thead>
            {/* end::Table head */}
            {/* begin::Table body */}
            <tbody>
              {treatments.map((treat: any) => (
                <tr key={treat.book_detail_guid}>
                  <td>{treat.product?.name}</td>
                  <td>{treat.product?.varian_name}</td>
                  <td>
                    <div className='d-flex flex-row gap-3 align-items-center'>
                      {!isComplete && (
                        <i
                          className='bi bi-plus-circle-fill fs-1'
                          style={{cursor: 'pointer'}}
                          onClick={(event) => {
                            if (isLoading) return
                            const qty = (treat.product?.qty || 0) + 1
                            if (qty < 1) return
                            const treatmentData = treatments?.map((x) => {
                              if (x.product?.varian_sku === treat.product?.varian_sku) {
                                return {...x, product: {...x.product, qty}}
                              }

                              return x
                            })
                            setTreatments(treatmentData)

                            if (qtyRef.current) {
                              clearTimeout(qtyRef.current)
                            }

                            qtyRef.current = setTimeout(async () => {
                              if (treatmentData?.length) {
                                const newTreatments: any[] = []
                                treatmentData?.forEach((tr) => {
                                  newTreatments.push({
                                    sku: tr.product?.varian_sku,
                                    qty: tr.product?.qty,
                                  })
                                })

                                if (newTreatments?.length) {
                                  const body = {
                                    product: newTreatments,
                                  }
                                  await addTreatment(order?.guid || '', body)
                                }
                              }
                              fetchBookingOrderDetail()
                            }, 1000)
                            //   setForm({...form, treatment})
                          }}
                        ></i>
                      )}
                      <span className='fs-3'>{treat.product?.qty || '0'}</span>
                      {!isComplete && (
                        <i
                          className='bi bi-dash-circle-fill fs-1'
                          style={{cursor: 'pointer'}}
                          onClick={(event) => {
                            if (isLoading) return
                            const qty = (treat.product?.qty || 0) - 1
                            if (qty < 1) return
                            const treatmentData = treatments?.map((x) => {
                              if (x.book_detail_guid === treat.book_detail_guid) {
                                return {...x, product: {...x.product, qty}}
                              }

                              return x
                            })
                            setTreatments(treatmentData)

                            if (qtyRef.current) {
                              clearTimeout(qtyRef.current)
                            }

                            qtyRef.current = setTimeout(async () => {
                              if (treatmentData?.length) {
                                const newTreatments: any[] = []
                                treatmentData?.forEach((tr) => {
                                  newTreatments.push({
                                    sku: tr.product?.varian_sku,
                                    qty: tr.product?.qty,
                                  })
                                })

                                if (newTreatments?.length) {
                                  const body = {
                                    product: newTreatments,
                                  }
                                  await addTreatment(order?.guid || '', body)
                                }
                              }
                              fetchBookingOrderDetail()
                            }, 1000)
                          }}
                        ></i>
                      )}
                    </div>
                  </td>
                  {/* <td>{treat.product?.qty || 1}</td> */}
                  <td>
                    <IntlProvider locale='id'>
                      Rp. <FormattedNumber value={treat.product?.sell_price || 0} />
                    </IntlProvider>
                  </td>
                  <td>
                    <IntlProvider locale='id'>
                      Rp.{' '}
                      <FormattedNumber
                        value={(treat.product?.sell_price || 0) * (treat.product?.qty || 0)}
                      />
                    </IntlProvider>
                  </td>
                  {!isComplete && (
                    <td>
                      <button
                        className='btn btn-sm'
                        disabled={isLoading}
                        onClick={() => {
                          swal
                            ?.fire({
                              html: 'Apakah anda yakin ingin menghapus treatment ini?',
                              icon: 'warning',
                              buttonsStyling: false,
                              confirmButtonText: 'Ya, hapus!',
                              cancelButtonText: 'Tidak, batal',
                              showCancelButton: true,
                              customClass: {
                                confirmButton: 'btn fw-bold btn-danger',
                                cancelButton: 'btn fw-bold btn-active-light-primary',
                              },
                            })
                            .then(async (value) => {
                              if (value.isConfirmed) {
                                handleDeleteTreatment(treat.product?.varian_sku || '')
                              }
                            })
                        }}
                      >
                        <i className='fa fa-close fs-4 text-danger'></i>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              <tr>
                <td colSpan={4} className='text-end fw-bold'>
                  Total
                </td>
                <td className='fw-bold'>
                  <IntlProvider locale='id'>
                    Rp.{' '}
                    <FormattedNumber
                      value={
                        treatments.reduce(
                          (partialSum, a) =>
                            partialSum + (a.product?.sell_price || 0) * (a.product?.qty || 0),
                          0
                        ) || 0
                      }
                    />
                  </IntlProvider>
                </td>
              </tr>
            </tbody>
            {/* end::Table body */}
          </table>
        )}
        {!isComplete && (
          <div className='d-flex justify-content-center mt-5'>
            <button
              className='btn btn-primary w-25 btn-sm'
              onClick={showModal}
              disabled={isLoading}
            >
              Tambah Treatment
            </button>
          </div>
        )}
      </div>
      {show && (
        <SelectTreatmentModal
          outlet_id={order?.outlet?.guid || ''}
          ids='assign'
          fetchLoading={isLoading}
          prevData={prevData}
          onSave={treatmentCrud}
        />
      )}
    </>
  )
}

export {TreatmentTable}
