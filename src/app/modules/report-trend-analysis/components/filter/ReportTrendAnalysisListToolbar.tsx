import { KTIcon } from '@/_metronic/helpers/components/KTIcon'
import { useFilterReportTrendAnalysis } from '../../core/FilterReportTrendAnalysisProvider'
import { useQueryRequest } from '../../core/QueryRequestProvider'
import { useEffect, useState } from 'react'
import { initialFilter } from '../../core/_models'
import { filter } from 'lodash'

const ReportTrendAnalysisListToolbar = () => {
  const { handleShowModal } = useFilterReportTrendAnalysis()
  const { updateFilterReportTrendAnalysisFormValue, filterReportTrendAnalysisFormValue } =
    useFilterReportTrendAnalysis()
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter)
  const currentDate = new Date()

  const filterData = () => {
    filterValue.set_brand_id = filterValue.brand_id && filterValue.brand_id.length > 0
    filterValue.set_sub_brand_id = filterValue.sub_brand_id && filterValue.sub_brand_id.length > 0
    filterValue.set_region_id = filterValue.region_id && filterValue.region_id.length > 0
    filterValue.set_city_id = filterValue.city_id && filterValue.city_id.length > 0
    filterValue.set_area = filterValue.area && filterValue.area.length > 0
    filterValue.set_outlet_id = filterValue.outlet_id && filterValue.outlet_id.length > 0

    updateState(filterValue)
    updateFilterReportTrendAnalysisFormValue({
      ...filterReportTrendAnalysisFormValue,
      brand: filterReportTrendAnalysisFormValue?.brand?.filter(brand => Boolean(filterValue?.brand_id?.find(item => item === brand.value))),
      sub_brand: filterReportTrendAnalysisFormValue?.sub_brand?.filter(sub_brand => Boolean(filterValue?.sub_brand_id?.find(item => item === sub_brand.value))),
      outlet: filterReportTrendAnalysisFormValue?.outlet?.filter(outlet => Boolean(filterValue?.outlet_id?.find(item => item === outlet.value))),
      area: filterReportTrendAnalysisFormValue?.area?.filter(area => Boolean(filterValue?.area?.find(item => item === area.value))),
      region: filterReportTrendAnalysisFormValue?.region?.filter(region => Boolean(filterValue?.region_id?.find(item => item === region.value))),
      city: filterReportTrendAnalysisFormValue?.city?.filter(city => Boolean(filterValue?.city_id?.find(item => item === city.value))),
      month: filterReportTrendAnalysisFormValue?.month?.filter(month => Boolean(filterValue?.month?.find(item => item === month.value))),
    })
  }

  const resetData = () => {
    setFilterValue({
      ...filterValue,
      year: currentDate.getFullYear().toString(),
    })
    updateFilterReportTrendAnalysisFormValue(null)
    updateFilterReportTrendAnalysisFormValue({
      year: { value: currentDate.getFullYear(), label: currentDate.getFullYear() },
    })
    updateState(initialFilter)
  }


  useEffect(() => {
    let monthList: string[] = []
    if (filterReportTrendAnalysisFormValue?.month) {
      filterReportTrendAnalysisFormValue.month.forEach((element) => {
        monthList.push(element.value)
      })
    }
    let areaList: string[] = []
    if (filterReportTrendAnalysisFormValue?.area) {
      filterReportTrendAnalysisFormValue.area.forEach((element) => {
        areaList.push(element.value)
      })
    }
    let outletList: string[] = []
    if (filterReportTrendAnalysisFormValue?.outlet) {
      filterReportTrendAnalysisFormValue.outlet.forEach((element) => {
        outletList.push(element.value)
      })
    }
    let brandList: string[] = []
    if (filterReportTrendAnalysisFormValue?.brand) {
      filterReportTrendAnalysisFormValue.brand.forEach((element) => {
        brandList.push(element.value)
      })
    }
    let subBrandList: string[] = []
    if (filterReportTrendAnalysisFormValue?.sub_brand) {
      filterReportTrendAnalysisFormValue.sub_brand.forEach((element) => {
        subBrandList.push(element.value)
      })
    }
    let regionList: string[] = []
    if (filterReportTrendAnalysisFormValue?.region) {
      filterReportTrendAnalysisFormValue.region.forEach((element) => {
        regionList.push(element.value)
      })
    }
    let cityList: string[] = []
    if (filterReportTrendAnalysisFormValue?.city) {
      filterReportTrendAnalysisFormValue.city.forEach((element) => {
        cityList.push(element.value)
      })
    }

    setFilterValue({
      ...filterValue,
      set_area: Boolean(filterReportTrendAnalysisFormValue?.area),
      area: areaList,
      set_outlet_id: Boolean(filterReportTrendAnalysisFormValue?.outlet),
      outlet_id: outletList,
      set_brand_id: Boolean(filterReportTrendAnalysisFormValue?.brand),
      brand_id: brandList,
      set_sub_brand_id: Boolean(filterReportTrendAnalysisFormValue?.sub_brand),
      sub_brand_id: subBrandList,
      set_region_id: Boolean(filterReportTrendAnalysisFormValue?.region),
      region_id: regionList,
      set_city_id: Boolean(filterReportTrendAnalysisFormValue?.city),
      city_id: cityList,
      month: monthList,
      year: filterReportTrendAnalysisFormValue?.year
        ? filterReportTrendAnalysisFormValue?.year?.value?.toString()
        : currentDate.getFullYear().toString(),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterReportTrendAnalysisFormValue])

  return (
    <div className='d-flex justify-content-end py-3 me-8'>
      <div className='d-flex'>
        <div>
          {filterValue?.brand_id?.map((brand_id, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Brand : {filterReportTrendAnalysisFormValue?.brand?.find(item => item.value === brand_id)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.brand_id?.slice(0, index).concat(filterValue?.brand_id.slice(index + 1));
                  filterValue.brand_id = updatedItems
                  filterValue.set_brand_id = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, brand_id: filterValue.brand_id, set_brand_id: filterValue.set_brand_id })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.sub_brand_id?.map((sub_brand, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Sub Brand : {filterReportTrendAnalysisFormValue?.sub_brand?.find(item => item.value === sub_brand)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.sub_brand_id?.slice(0, index).concat(filterValue?.sub_brand_id.slice(index + 1));
                  filterValue.sub_brand_id = updatedItems
                  filterValue.set_sub_brand_id = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, sub_brand_id: filterValue.sub_brand_id, set_sub_brand_id: filterValue.set_sub_brand_id })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.area?.map((area, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Area : {filterReportTrendAnalysisFormValue?.area?.find(item => item.value === area)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.area?.slice(0, index).concat(filterValue?.area.slice(index + 1));
                  filterValue.area = updatedItems
                  filterValue.set_area = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, area: filterValue.area, set_area: filterValue.set_area })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.region_id?.map((region, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Region : {filterReportTrendAnalysisFormValue?.region?.find(item => item.value === region)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.region_id?.slice(0, index).concat(filterValue?.region_id.slice(index + 1));
                  filterValue.region_id = updatedItems
                  filterValue.set_region_id = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, region_id: filterValue.region_id, set_region_id: filterValue.set_region_id })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.city_id?.map((city, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              City : {filterReportTrendAnalysisFormValue?.city?.find(item => item.value === city)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.city_id?.slice(0, index).concat(filterValue?.city_id.slice(index + 1));
                  filterValue.city_id = updatedItems
                  filterValue.set_city_id = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, city_id: filterValue.city_id, set_city_id: filterValue.set_city_id })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.outlet_id?.map((outlet, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Outlet : {filterReportTrendAnalysisFormValue?.outlet?.find(item => item.value === outlet)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.outlet_id?.slice(0, index).concat(filterValue?.outlet_id.slice(index + 1));
                  filterValue.outlet_id = updatedItems
                  filterValue.set_outlet_id = (updatedItems ?? []).length > 0
                  setFilterValue({ ...filterValue, outlet_id: filterValue.outlet_id, set_outlet_id: filterValue.set_outlet_id })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
          {filterValue?.month?.map((month, index) => {
            return <span className="badge badge-pill badge-light mx-3 mb-3">
              Month : {filterReportTrendAnalysisFormValue?.month?.find(item => item.value === month)?.label}
              <div
                className='cursor-pointer'
                onClick={() => {
                  const updatedItems = filterValue?.month?.slice(0, index).concat(filterValue?.month.slice(index + 1));
                  filterValue.month = updatedItems
                  setFilterValue({ ...filterValue, month: filterValue.month })
                  filterData()
                }}>
                <span className="ki-solid ki-cross fs-2x" />
              </div>
            </span>
          })}
        </div>
        {((filterValue.brand_id! ?? []).length > 0 ||
          (filterValue.sub_brand_id! ?? []).length > 0 ||
          (filterValue.area! ?? []).length > 0 ||
          (filterValue.region_id! ?? []).length > 0 ||
          (filterValue.city_id! ?? []).length > 0 ||
          (filterValue.outlet_id! ?? []).length > 0) &&
          <div
            className='col-auto me-5 d-flex align-items-center h6 text-muted cursor-pointer'
            onClick={() => resetData()}>
            <u>Clear All</u>
          </div>
        }
        <div className='col-auto d-flex align-items-center'>
          <button
            type='button'
            className='btn btn-light-primary'
            data-kt-menu-trigger='click'
            data-kt-menu-placement='bottom-end'
            onClick={() => handleShowModal()}
          >
            <KTIcon iconName='filter' className='fs-2' />
            Filter
          </button>
        </div>
      </div>
    </div>
  )
}

export { ReportTrendAnalysisListToolbar }

