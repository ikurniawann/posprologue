import {KTCard} from '@/_metronic/helpers'

const ProductionRawMaterialInHouseProcessGrid = () => {
  return (
    <div className='row px-10 pt-6'>
      <div className='col-6 col-md-3 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-calendar fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-0'>Draft</p>
              <h3>IDR 500,000,000</h3>
              <p className='mb-0'>from 10 documents</p>
            </div>
          </div>
        </KTCard>
      </div>
      <div className='col-6 col-md-3 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-repeat fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-0'>In Process</p>
              <h3>IDR 12,500,000</h3>
              <p className='mb-0'>from 5 documents</p>
            </div>
          </div>
        </KTCard>
      </div>
      <div className='col-6 col-md-3 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-credit-card fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-0'>Partial</p>
              <h3>IDR 52,000,000</h3>
              <p className='mb-0'>from 7 documents</p>
            </div>
          </div>
        </KTCard>
      </div>
      <div className='col-6 col-md-3 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-currency-dollar fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-0'>Finished</p>
              <h3>IDR 1,250,000,000</h3>
              <p className='mb-0'>from 250 documents</p>
            </div>
          </div>
        </KTCard>
      </div>
    </div>
  )
}

export {ProductionRawMaterialInHouseProcessGrid}
