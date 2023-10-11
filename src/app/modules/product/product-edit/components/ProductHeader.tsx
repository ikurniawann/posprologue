/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import {KTIcon, toAbsoluteUrl} from '@/_metronic/helpers'
import {useLocation, useParams} from 'react-router'
import {useProductTab} from '../core/TabProvider'
import {useDetailResponse} from '../../core/DetailResponseProvider'
import clsx from 'clsx'

const ProductHeader: React.FC = () => {
  const {id} = useParams()
  const {selectedTab, onChangeTab} = useProductTab()
  const {data} = useDetailResponse()

  return (
    <div className='card mb-5'>
      <div
        className={clsx('card-body pb-0', {
          'pt-9': Boolean(id),
          'pt-0': !id,
        })}
      >
        {id && (
          <div className='d-flex flex-wrap flex-sm-nowrap mb-3'>
            <div className='me-7 mb-4'>
              <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
                <img src='https://placehold.co/500x500' alt='Metronic' />
                {/* <div className='position-absolute translate-middle bottom-0 start-100 mb-6 bg-success rounded-circle border border-4 border-white h-20px w-20px'></div> */}
              </div>
            </div>

            <div className='flex-grow-1'>
              <div className='d-flex justify-content-between align-items-start flex-wrap mb-3'>
                <div className='d-flex flex-column'>
                  <div className='d-flex align-items-center mb-2'>
                    <a href='#' className='text-gray-800 text-hover-primary fs-2 fw-bolder me-1'>
                      {data?.name || ''}
                    </a>
                  </div>
                  <span className='text-muted'> {data?.code_product}</span>
                </div>

                {/* <div className='d-flex my-4'>
                <a
                  href='#'
                  className='btn btn-sm btn-primary me-3'
                  data-bs-toggle='modal'
                  data-bs-target='#kt_modal_offer_a_deal'
                >
                  Edit Product
                </a>
              </div> */}
              </div>

              <div className='d-flex flex-wrap flex-stack'>
                <div className='d-flex flex-column flex-grow-1 pe-8'>
                  <div className='d-flex flex-wrap fw-bold fs-6 mb-4 pe-2 gap-3'>
                    <div className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'>
                      <KTIcon iconName='abstract-46' className='me-3' />
                      {data?.category?.name || ''}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className='d-flex overflow-auto h-55px'>
          <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 0 && 'active')}
                onClick={() => onChangeTab(0)}
              >
                General
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 1 && 'active')}
                onClick={() => onChangeTab(1)}
              >
                Variant
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 2 && 'active')}
                onClick={() => onChangeTab(2)}
              >
                Collection
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export {ProductHeader}
