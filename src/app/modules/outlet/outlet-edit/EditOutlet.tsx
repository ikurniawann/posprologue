import { FC } from 'react'
import { KTCard } from '../../../../_metronic/helpers'
import { ModalProvider } from '../../order/core/_ModalProvider'
import { ConfigurationFormPage } from './components/ConfigurationForm'
import { GeneralInformationFormPage } from './components/GeneralInformationForm'
import { OrganizationFormPage } from './components/OrganizationForm'
import { PartnershipContractFormPage } from './components/PartnershipContractForm'

const EditOutletPage: FC = () => {
  return (
    <>
      <ModalProvider>
        <KTCard className='py-0 pt-0 ps-9 pe-9'>
          <div className='d-flex overflow-auto h-55px'>
            <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6 active'
                  data-bs-toggle='tab'
                  href='#kt_tab_general_information'
                >
                  General Information
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_organization'
                >
                  Organization
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_configuration'
                >
                  Configuration
                </a>
              </li>
              {/* <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_partnership_contract'
                >
                  Partnership Contract
                </a>
              </li> */}
            </ul>
          </div>
        </KTCard>
        <KTCard className='py-4 mt-9'>
          <div className='tab-content' id='myTabContent'>
            <div
              className='tab-pane fade show active'
              id='kt_tab_general_information'
              role='tabpanel'
            >
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>General Information</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <GeneralInformationFormPage />
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_organization' role='tabpanel'>
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>Organization</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <OrganizationFormPage />
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_configuration' role='tabpanel'>
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>Configuration</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <ConfigurationFormPage />
              </div>
            </div>
            {/* <div className='tab-pane fade' id='kt_tab_partnership_contract' role='tabpanel'>
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_detail_information'
                aria-expanded='true'
                aria-controls='kt_detail_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>Partnership Contract</h3>
                </div>
              </div>
              <div id='kt_detail_information' className='collapse show'>
                <PartnershipContractFormPage />
              </div>
            </div> */}
          </div>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const EditOutletWrapper: FC = () => {
  return (
    <>
      <EditOutletPage />
    </>
  )
}

export default EditOutletWrapper
