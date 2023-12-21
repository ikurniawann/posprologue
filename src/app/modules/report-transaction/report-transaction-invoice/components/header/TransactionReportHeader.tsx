import { SingleDatePicker } from "@/_metronic/partials/content/single-datepicker/SingleDatePicker"
import clsx from "clsx"
import moment from "moment"
import { useState } from "react"
import { CloseModal } from "../../../close/CloseModal"

const TransactionReportHeader = () => {

  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  
  const [showCloseModal, setShowCloseModal] = useState<boolean>(false)

  // const contentRef = useRef(null);

  // const generatePdf = async () => {
	// 	const content = contentRef.current;

	// 	const canvas = await html2canvas(content!, { useCORS: true });
	// 	const imgData = canvas.toDataURL('image/png');

	// 	const pdf = new jsPDF();
	// 	const imgProps = pdf.getImageProperties(imgData);
	// 	const pdfWidth = pdf.internal.pageSize.getWidth();
	// 	const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

	// 	pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
	// 	pdf.save('page.pdf');
	// };

	// const handleDownload = (
	// 	employeeName: string,
	// 	property: string,
	// 	trainingName: string,
	// 	trainerName: string,
	// 	tbd: string,
	// ) => {
	// 	renderImage(employeeName, property, trainingName, trainerName, tbd);

	// 	setTimeout(() => {
	// 		const canvas = canvasRef.current as any;
	// 		const dataUrl = canvas
	// 			?.toDataURL('image/png')
	// 			.replace('image/png', 'image/octet-stream');
	// 		const link = document.createElement('a');
	// 		link.href = dataUrl;
	// 		link.download = employeeName + ' - ' + trainingName + '.png';
	// 		link.click();
	// 	}, 1000);
	// };

  return <>
    <div className='card-header border-0 pt-6'>
      <div className='row'>
        <div className='d-flex align-items-center position-relative my-1 col-lg-6'>
          <div className='col-4 me-4'>
            <label className='required form-label'>From</label>
            <div className='d-flex align-items-center position-relative w-100'>
              <SingleDatePicker
                startDate={moment().format('MM/dd/yyyy')}
                placeholder='Select Date From'
                timePicker
                onCallback={(start) => {
                  // setFieldValue('start_of_contract', moment(start).format('yyyy-MM-DD'))
                }}
                customInput={
                  <div className='position-relative w-100'>
                    <span
                      className={clsx('form-control w-100 pe-10')}
                      style={{ zIndex: 1 }}
                    >
                      {fromDate
                        ? moment(fromDate).format('DD MMMM yyyy')
                        : 'Select Date From'}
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
          <div className='col-4 me-6'>
          <label className='required form-label'>To</label>
            <div className='d-flex align-items-center position-relative w-100'>
              <SingleDatePicker
                startDate={moment().format('MM/dd/yyyy')}
                placeholder='Select Date To'
                timePicker
                onCallback={(start) => {
                  // setFieldValue('start_of_contract', moment(start).format('yyyy-MM-DD'))
                }}
                customInput={
                  <div className='position-relative w-100'>
                    <span
                      className={clsx('form-control w-100 pe-10')}
                      style={{ zIndex: 1 }}
                    >
                      {toDate
                        ? moment(toDate).format('DD MMMM yyyy')
                        : 'Select Date To'}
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
            className='btn btn-primary btn-sm me-5'
            type='button'
            onClick={() => { }}>
            Search
          </button>
          </div>
        </div>
        <div className='card-toolbar col-lg-6'>
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              //   disabled={isLoading}
                onClick={()=> setShowCloseModal(true)}
              className='btn btn-danger fw-bold px-6 me-3'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Close
            </button>
            <button
              type='button'
              //   disabled={isLoading}
              //   onClick={resetData}
              className='btn btn-success fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Print
            </button>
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
