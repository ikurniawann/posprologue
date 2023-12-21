import { useState } from 'react'
import { KTCardBody, toAbsoluteUrl } from '../../../../_metronic/helpers'

const TransactionReportInvoice = () => {

  return <>
    <KTCardBody className='py-4'>
      <div className='card'>
        {/*begin::Body*/}
        <div className='card-body p-lg-20'>
          {/*begin::Layout*/}
          <div className='d-flex flex-column flex-xl-row'>
            {/*begin::Content*/}
            <div className='flex-lg-row-fluid me-xl-18 mb-10 mb-xl-0'>
              {/*begin::Invoice 2 content*/}
              <div className='mt-n1'>
                {/*begin::Top*/}
                <div className='d-flex flex-stack pb-12'>
                  {/*begin::Logo*/}
                  <a href='#'>
                    <img
                      alt='Logo'
                      src={toAbsoluteUrl('/media/logos/logo-alaya.png')}
                      className='w-150px'
                    />
                  </a>
                  {/*end::Logo*/}
                  {/*begin::Label*/}
                  <div className='fw-bold fs-1 text-gray-800 mb-8'>
                    Laporan Tutup Kasir Keseluruhan
                  </div>
                  {/*end::Label*/}
                </div>
                {/*end::Top*/}
                {/*begin::Wrapper*/}
                <div className='m-0'>
                  {/*begin::Row*/}
                  <div className='row g-5 mb-12'>
                    {/*end::Col*/}
                    <div className='col-sm-6'>
                      {/*end::Label*/}
                      <div className='fw-semibold fs-7 text-gray-600 mb-1'>Report Date:</div>
                      {/*end::Label*/}
                      {/*end::Col*/}
                      <div className='fw-bold fs-6 text-gray-800'>20 September 2023</div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Col*/}
                  </div>
                  {/*end::Row*/}

                  {/*begin::Label*/}
                  <div className='fw-bold fs-3 text-gray-800'>Treatment</div>
                  {/*end::Label*/}

                  {/*begin::Content*/}
                  <div className='flex-grow-1'>
                    {/*begin::Table*/}
                    <div className='table-responsive border-bottom mb-9'>
                      <table className='table mb-3'>
                        <thead>
                          <tr className='border-bottom fs-6 fw-bold text-muted'>
                            <th className='min-w-175px pb-2'>Therapist Name / Variant</th>
                            <th className='min-w-70px text-end pb-2'></th>
                            <th className='min-w-80px text-end pb-2'>Quantity</th>
                            <th className='min-w-100px text-end pb-2'>Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className='fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6 text-gray-600'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'>
                                  Vani
                                </div>
                                <div className='ms-5'>Thm 90</div>
                                <div className='ms-5'>Thm 60</div>
                              </div>
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>25</div>
                                <div className='ms-5'>25</div>
                              </div>
                            </td>
                            <td className='pt-6 text-dark fw-bolder'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>Rp 12.000.000</div>
                                <div className='ms-5'>Rp 12.000.000</div>
                              </div>
                            </td>
                          </tr>
                          <tr className='fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6 text-gray-600'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'>
                                  Diana
                                </div>
                                <div className='ms-5'>Thm 90</div>
                                <div className='ms-5'>Thm 60</div>
                              </div>
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>25</div>
                                <div className='ms-5'>25</div>
                              </div>
                            </td>
                            <td className='pt-6 text-dark fw-bolder'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>Rp 12.000.000</div>
                                <div className='ms-5'>Rp 12.000.000</div>
                              </div>
                            </td>
                          </tr>
                          <tr className='fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6 text-gray-600'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'>
                                  Indah
                                </div>
                                <div className='ms-5'>Thm 90</div>
                              </div>
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>25</div>
                              </div>
                            </td>
                            <td className='pt-6 text-dark fw-bolder'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>Rp 12.000.000</div>
                              </div>
                            </td>
                          </tr>
                          <tr className='fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6 text-gray-600'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'>
                                  Dea
                                </div>
                                <div className='ms-5'>Thm 90</div>
                              </div>
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>25</div>
                              </div>
                            </td>
                            <td className='pt-6 text-dark fw-bolder'>
                              <div className='d-flex flex-column'>
                                <div
                                  className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                  style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}>
                                  Empty
                                </div>
                                <div className='ms-5'>Rp 12.000.000</div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/*end::Table*/}
                  </div>
                  {/*end::Content*/}

                  {/*begin::Label*/}
                  <div className='fw-bold fs-3 text-gray-800 mt-12'>Type</div>
                  {/*end::Label*/}

                  {/*begin::Content*/}
                  <div className='flex-grow-1'>
                    {/*begin::Table*/}
                    <div className='table-responsive border-bottom mb-9'>
                      <table className='table mb-3'>
                        <thead>
                          <tr className='border-bottom fs-6 fw-bold text-muted'>
                            <th className='min-w-175px pb-2'>Description</th>
                            <th className='min-w-70px text-end pb-2'></th>
                            <th className='min-w-80px text-end pb-2'></th>
                            <th className='min-w-100px text-end pb-2'>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6'>
                              <i className='fa fa-genderless text-success fs-2 me-2' />
                              Completed
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'></td>
                            <td className='pt-6 text-dark fw-bolder'>Rp. 20.162.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-warning fs-2 me-2' />
                              Awaiting Payment
                            </td>

                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>Rp. 750.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-danger fs-2 me-2' />
                              Canceled
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>Rp. 200.000</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/*end::Table*/}
                  </div>
                  {/*end::Content*/}

                  {/*begin::Label*/}
                  <div className='fw-bold fs-3 text-gray-800 mt-12'>Method Payment</div>
                  {/*end::Label*/}

                  {/*begin::Content*/}
                  <div className='flex-grow-1'>
                    {/*begin::Table*/}
                    <div className='table-responsive border-bottom mb-9'>
                      <table className='table mb-3'>
                        <thead>
                          <tr className='border-bottom fs-6 fw-bold text-muted'>
                            <th className='min-w-175px pb-2'>Description</th>
                            <th className='min-w-70px text-end pb-2'></th>
                            <th className='min-w-80px text-end pb-2'></th>
                            <th className='min-w-100px text-end pb-2'>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Cash
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'></td>
                            <td className='pt-6 text-dark fw-bolder'>Rp. 12.200.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Transfer
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>Rp. 1.000.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              QRIS
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>Rp. 7.912.000</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/*end::Table*/}
                  </div>
                  {/*end::Content*/}
                </div>
                {/*end::Wrapper*/}
              </div>
              {/*end::Invoice 2 content*/}
            </div>
            {/*end::Content*/}
            {/*begin::Sidebar*/}
            <div className='m-0'>
              {/*begin::Invoice 2 sidebar*/}
              <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                {/*begin::Title*/}
                <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>DETAILS</h6>
                {/*end::Title*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Outlet Name:</div>
                  <div className='fw-bold text-gray-800 fs-6'>Hotel VIO Simatupang Jakarta</div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Address Outlet:</div>
                  <div className='fw-bold text-gray-800 fs-6'>Simatupang, Jakarta</div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Print Date:</div>
                  <div className='fw-bold text-gray-800 fs-6'>20 September 2023 17:00</div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='m-0'>
                  <div className='fw-semibold text-gray-600 fs-7'>Printed by:</div>
                  <div className='fw-bold text-gray-800 fs-6'>Jane</div>
                </div>
                {/*end::Item*/}
              </div>
              {/*end::Invoice 2 sidebar*/}
              {/*begin::Section*/}
              <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten mt-8'>
                {/*begin::Title*/}
                <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>Summary</h6>
                {/*end::Title*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Walk In</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>70</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Cabin</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>70</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>In Room</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>70</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>70</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Transaction</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>46</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountnumber*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</div>
                  {/*end::Accountnumber*/}
                  {/*begin::Number*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 18.200.000</div>
                  {/*end::Number*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Discount</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 200.000</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 2.002.000</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 910.000</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack  mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Grand Total</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue exclude tax and service</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue share to Outlet</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue share to Hotel</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service share to Outlet</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                <div className='d-flex flex-stack'>
                  {/*begin::Code*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service share to Hotel</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 21.112.000</div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
              </div>
              {/*end::Section*/}
            </div>
            {/*end::Sidebar*/}
          </div>
          {/*end::Layout*/}
        </div>
        {/*end::Body*/}
      </div>
    </KTCardBody>
  </>
}

export { TransactionReportInvoice }
