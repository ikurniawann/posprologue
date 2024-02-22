import { SingleDatePicker } from "@/_metronic/partials/content/single-datepicker/SingleDatePicker"
import clsx from "clsx"
import { Moment } from 'moment'
import { FC, useEffect, useState } from "react"
import { CloseModal } from "../../../close/CloseModal"
import { Dropdown, DropdownButton, Spinner } from 'react-bootstrap'
import { useReportTransaction } from "../../../core/RequestProvider"
import moment from "moment"
import html2canvas from "html2canvas"
// eslint-disable-next-line import/no-extraneous-dependencies
import jsPDF from "jspdf"
import { start } from "@popperjs/core"
import { FilterReportTransaction, initialFilter } from "../../../core/_models"
import { useAuth } from "@/app/modules/auth"
import { getReportTransactions } from "../../../core/_requests"
import { FilterDropdownOutlet } from "../FilterDropdownOutlet"

const TransactionReportHeader = () => {

  const { currentUser } = useAuth()
  const { contentRef, start, end, setStart, setEnd, setDetail, setReportTransactionResponse, isInit, setInit } = useReportTransaction()
  const [fromDate, setFromDate] = useState<Moment>()
  const [toDate, setToDate] = useState<Moment>()
  const [isLoading, setLoading] = useState(false)
  const [selectedOutletRequest, setSelectedOutletRequest] = useState<any>(null)
  const [filterReportTransaction] = useState<FilterReportTransaction>(initialFilter)

  const [showCloseModal, setShowCloseModal] = useState<boolean>(false)

  const generatePdf = async (isDetail: boolean) => {
    setDetail(isDetail)
    setTimeout(async () => {
      const content = contentRef?.current!;
      const canvas = await html2canvas(content!, { useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      setDetail(true)

      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('page.pdf');
    }, 1000);
  };

  const getTransactionReport = async (start: Moment, end: Moment, outlet_guid: string) => {
    // queryClient.invalidateQueries()
    // filterReportTransaction!.outlet_guid = currentUser?.detail_data?.outlet?.outlet_id!
    setLoading(true)

    const start_init = moment().format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const end_init = moment().format('YYYY-MM-DD') + 'T23:59:59.000Z'
    try {
      const res = await getReportTransactions(
        {
          ...filterReportTransaction,
          start_date: start ? start?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]') : start_init,
          end_date: end ? end?.local().format('yyyy-MM-DD[T]HH:mm:ss[Z]') : end_init,
          outlet_guid: outlet_guid
        }!).finally(() => setLoading(false))
      setReportTransactionResponse(res?.response?.data!)
    } catch (error) { }
  }

  useEffect(() => {
    if (
      currentUser?.detail_data?.outlet?.outlet_id &&
      currentUser?.detail_data?.outlet?.outlet_name
    ) {
      const selected = {
        label: currentUser?.detail_data?.outlet?.outlet_name,
        value: currentUser?.detail_data?.outlet?.outlet_id,
      }
      setSelectedOutletRequest(selected)
    }
  }, [])

  return <>
    <div className='card-header border-0 pt-6'>
      <div className='row'>
        <div className='d-flex align-items-center position-relative col-lg-9'>
          <div className='col-lg-3 me-4'>
            <label className='required form-label'>Select Outlet</label>
          </div>
          <div className='col-lg-3 me-4'>
            <div className='d-flex align-items-center position-relative w-100'>
              <label className='required form-label'>Select Date</label>
            </div>
          </div>
          <div className='col-lg-3 me-6'>
          </div>
          <div className='d-flex align-items-end'>
          </div>
        </div>
        <div className='d-flex align-items-center position-relative col-lg-9'>
          <div className='col-lg-3 me-4'>
            {/* <label className='required form-label'>From</label> */}
            <FilterDropdownOutlet
              placeholder='Select Outlet'
              currentValue={selectedOutletRequest || null}
              onValueChange={(newValue) => {
                setSelectedOutletRequest(newValue)
              }}
              isDisabled={false}
            />
            {/* {Boolean(errors.start_of_contract) && (
                  <span className='text-danger mt-2'>{errors.start_of_contract}</span>
                )} */}
          </div>
          <div className='col-lg-3 me-4'>
            {/* <label className='required form-label'>From</label> */}
            <div className='d-flex align-items-center position-relative w-100'>
              <SingleDatePicker
                startDate={moment().format('MM/DD/yyyy HH:mm')}
                placeholder='Select Date From'
                timePicker
                onCallback={(start) => {
                  setFromDate(start)
                }}
                customInput={
                  <div className='position-relative w-100'>
                    <span
                      className={clsx('form-control w-100 pe-10')}
                      style={{ zIndex: 1 }}
                    >
                      {fromDate
                        ? fromDate.format('DD MMMM yyyy hh:mm A')
                        : moment().local().format('DD MMMM yyyy 00:00')+' AM'}
                    </span>
                    <input
                      type='text'
                      className='position-absolute form-control w-100 h-100 pe-10'
                      style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                      readOnly={true}
                    />
                  </div>
                }
              />
              <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
            </div>
            {/* {Boolean(errors.start_of_contract) && (
                  <span className='text-danger mt-2'>{errors.start_of_contract}</span>
                )} */}
          </div>
          <div className='col-lg-3 me-6'>
            {/* <label className='required form-label'>To</label> */}
            <div className='d-flex align-items-center position-relative w-100'>
              <SingleDatePicker
                startDate={moment().format('MM/DD/yyyy HH:mm')}
                placeholder='Select Date To'
                timePicker
                onCallback={(to) => {
                  setToDate(to)
                }}
                customInput={
                  <div className='position-relative w-100'>
                    <span
                      className={clsx('form-control w-100 pe-10')}
                      style={{ zIndex: 1 }}
                    >
                      {toDate
                        ? toDate.format('DD MMMM yyyy hh:mm A')
                        : moment().local().format('DD MMMM yyyy 23:59')+' PM'}
                    </span>
                    <input
                      type='text'
                      className='position-absolute form-control w-100 h-100 pe-10'
                      style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                      readOnly={true}
                    />
                  </div>
                }
              />
              <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
            </div>
            {/* {Boolean(errors.start_of_contract) && (
                  <span className='text-danger mt-2'>{errors.start_of_contract}</span>
                )} */}
          </div>
          <div className='d-flex align-items-end'>
            <button
              className='btn btn-outline btn-outline-primary btn-outline-default me-5'
              type='button'
              disabled={isLoading && (!fromDate! || !toDate! || !selectedOutletRequest)}
              onClick={() => {
                setStart(fromDate!)
                setEnd(toDate!)
                setInit(true)
                getTransactionReport(fromDate!, toDate!, selectedOutletRequest?.value)
              }}>
              {isLoading ? (
                <Spinner animation='border' color='white' size='sm' />
              ) : 'Search'}
            </button>
          </div>
        </div>
        <div className='card-toolbar col-lg-3'>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={!isInit}
              onClick={() => setShowCloseModal(true)}
              className='btn btn-primary fw-bold px-6 me-3'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Close Report
            </button>
            <Dropdown>
              <DropdownButton
                disabled={!isInit}
                variant="secondary"
                id="dropdown-basic-button"
                title="Print">
                <Dropdown.Item>
                  <div
                    onClick={() => generatePdf(false)}>
                    General
                  </div>
                </Dropdown.Item>
                <Dropdown.Item>
                  <div
                    onClick={() => generatePdf(true)}>
                    Detail
                  </div>
                </Dropdown.Item>
              </DropdownButton>
            </Dropdown>
          </div>
        </div>
      </div>
    </div>

    <CloseModal
      id={''}
      show={showCloseModal}
      closeModal={() => setShowCloseModal(false)}
    />
  </>
}

export { TransactionReportHeader }
