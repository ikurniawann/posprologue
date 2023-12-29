import { FC, useState } from "react"
import { Dropdown, DropdownButton } from 'react-bootstrap'
import moment from "moment"
import html2canvas from "html2canvas"
// eslint-disable-next-line import/no-extraneous-dependencies
import jsPDF from "jspdf"
import { useSalesInvoicePrint } from "../../core/RequestProvider"

const SalesInvoicePrintHeader = () => {

  const { contentRef, setDetail } = useSalesInvoicePrint()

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

  return <>
    <div className='card-header border-0 pt-6'>
      <div className='row justify-content-end'>
        <div className='card-toolbar col-lg-6'>
          <div className='d-flex justify-content-end'>
            <Dropdown>
              <DropdownButton
                variant="secondary"
                id="dropdown-basic-button"
                title="Print">
                <Dropdown.Item>
                  <div
                    onClick={()=>generatePdf(false)}>
                    General
                  </div>
                </Dropdown.Item>
                <Dropdown.Item>
                  <div
                    onClick={()=>generatePdf(true)}>
                    Detail
                  </div>
                </Dropdown.Item>
              </DropdownButton>
            </Dropdown>
          </div>
        </div>
      </div>
    </div>
  </>
}

export { SalesInvoicePrintHeader }
