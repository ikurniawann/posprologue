import {table} from 'console'
import {KTCardBody, toAbsoluteUrl} from '../../../../../_metronic/helpers'

const TransactionReportInvoice = () => {
  return (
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
                <div className='d-flex flex-stack pb-3'>
                  {/*begin::Logo*/}
                  <a href='#'>
                    <img
                      alt='Logo'
                      src={toAbsoluteUrl('/media/logos/wit.png')}
                      className='w-150px'
                    />
                  </a>
                  {/*end::Logo*/}
                  {/*begin::Label*/}
                  <div className='fw-bold fs-1 text-gray-800 mb-8'>Laporan Tutup Kasir Keseluruhan</div>
                  {/*end::Label*/}
                </div>
                {/*end::Top*/}
                  {/*begin::Label*/}
                  <div className='fw-bold fs-5 text-gray-800 mb-8'>WIT.ID - Bandung</div>
                  {/*end::Label*/}
                {/*begin::Wrapper*/}
                <div className='m-0'>
                  {/*begin::Row*/}
                  <div className='row g-5 mb-11'>
                    {/*end::Col*/}
                    <div className='col-sm-6'>
                      {/*end::Label*/}
                      <div className='fw-semibold fs-7 text-gray-600 mb-1'>Date:</div>
                      {/*end::Label*/}
                      {/*end::Col*/}
                      <div className='fw-bold fs-6 text-gray-800'>20 September 2023 17:00</div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Col*/}
                  </div>
                  {/*end::Row*/}

                  {/*begin::Label*/}
                  <div className='fw-bold fs-3 text-gray-800'>Transaction</div>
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
                            <th className='min-w-80px text-end pb-2'>Quantity</th>
                            <th className='min-w-100px text-end pb-2'>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center pt-6'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Treatment 1
                            </td>
                            <td className='pt-6'></td>
                            <td className='pt-6'>45</td>
                            <td className='pt-6 text-dark fw-bolder'>12.200.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Treatment 2
                            </td>
                            <td></td>
                            <td>5</td>
                            <td className='fs-5 text-dark fw-bolder'>1.000.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Treatment 3
                            </td>
                            <td></td>
                            <td>20</td>
                            <td className='fs-5 text-dark fw-bolder'>5.000.000</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/*end::Table*/}
                    {/*begin::Container*/}
                    <div className='d-flex justify-content-end'>
                      {/*begin::Section*/}
                      <div className='mw-300px'>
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
                          <div className='text-end fw-bold fs-6 text-gray-800'>18.200.000</div>
                          {/*end::Number*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>Discount</div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>200.000</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>2.002.000</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service</div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>910.000</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-4'>Grand Total</div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-3 text-gray-800'>21.112.000</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                      </div>
                      {/*end::Section*/}
                    </div>
                    {/*end::Container*/}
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
                            <td className='pt-6 text-dark fw-bolder'>20.162.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-warning fs-2 me-2' />
                              Awaiting Payment
                            </td>

                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>750.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-danger fs-2 me-2' />
                              Canceled
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>200.000</td>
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
                            <td className='pt-6 text-dark fw-bolder'>12.200.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              Transfer
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>1.000.000</td>
                          </tr>
                          <tr className='fw-bold text-gray-700 fs-5 text-end'>
                            <td className='d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-2 me-2' />
                              QRIS
                            </td>
                            <td></td>
                            <td></td>
                            <td className='fs-5 text-dark fw-bolder'>7.912.000</td>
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
                {/*begin::Labels*/}
                <div className='mb-8'>
                  <span className='badge badge-light-success me-2'>Approved</span>
                  <span className='badge badge-light-warning'>Pending Payment</span>
                </div>
                {/*end::Labels*/}
                {/*begin::Title*/}
                <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>PAYMENT DETAILS</h6>
                {/*end::Title*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Paypal:</div>
                  <div className='fw-bold text-gray-800 fs-6'>codelabpay@codelab.co</div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Account:</div>
                  <div className='fw-bold text-gray-800 fs-6'>
                    Nl24IBAN34553477847370033
                    <br />
                    AMB NLANBZTC
                  </div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-15'>
                  <div className='fw-semibold text-gray-600 fs-7'>Payment Term:</div>
                  <div className='fw-bold fs-6 text-gray-800 d-flex align-items-center'>
                    14 days
                    <span className='fs-7 text-danger d-flex align-items-center'>
                      <span className='bullet bullet-dot bg-danger mx-2' />
                      Due in 7 days
                    </span>
                  </div>
                </div>
                {/*end::Item*/}
                {/*begin::Title*/}
                <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>
                  PROJECT OVERVIEW
                </h6>
                {/*end::Title*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Project Name</div>
                  <div className='fw-bold fs-6 text-gray-800'>
                    SaaS App Quickstarter
                    <a href='#' className='link-primary ps-1'>
                      View Project
                    </a>
                  </div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>Completed By:</div>
                  <div className='fw-bold text-gray-800 fs-6'>Mr. Dewonte Paul</div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='m-0'>
                  <div className='fw-semibold text-gray-600 fs-7'>Time Spent:</div>
                  <div className='fw-bold fs-6 text-gray-800 d-flex align-items-center'>
                    230 Hours
                    <span className='fs-7 text-success d-flex align-items-center'>
                      <span className='bullet bullet-dot bg-success mx-2' />
                      35$/h Rate
                    </span>
                  </div>
                </div>
                {/*end::Item*/}
              </div>
              {/*end::Invoice 2 sidebar*/}
            </div>
            {/*end::Sidebar*/}
          </div>
          {/*end::Layout*/}
        </div>
        {/*end::Body*/}
      </div>
    </KTCardBody>
  )
}

export {TransactionReportInvoice}
