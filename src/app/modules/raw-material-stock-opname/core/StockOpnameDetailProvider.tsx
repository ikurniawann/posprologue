import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {RawMaterialStockOpname, RawMaterialStockOpnameDetail} from './_models'
import {RawMaterialStock} from '@/app/modules/raw-material-stock/core/_models'

type StockOpnameDetailContextProps = {
  stockOpnameData: RawMaterialStockOpnameDetail[] | undefined
  stockOpnameDataConfirm: RawMaterialStockOpnameDetail[] | undefined
  mapStockOpnameData: (detail: RawMaterialStockOpnameDetail[] | undefined) => void
  mapStockOpnameDataConfirm: (detail: RawMaterialStockOpnameDetail[] | undefined) => void
  mapStockOpnameDataForEdit: (detail: RawMaterialStockOpnameDetail[] | undefined) => void
  updateStockOpnameDetail: (detail: any, field: string, value: any, type: string) => void
  setInitialUnitForEdit: () => void
  readOnly: boolean
  updateReadOnly: (readOnly: boolean) => void
  confirm: boolean
  updateConfirm: (confirm: boolean) => void
  showAlert: boolean
  updateShowAlert: (alert: boolean) => void
}

const StockOpnameDetailContext = createContext<StockOpnameDetailContextProps>({
  stockOpnameData: undefined,
  stockOpnameDataConfirm: undefined,
  updateStockOpnameDetail: () => {},
  mapStockOpnameData: () => {},
  mapStockOpnameDataConfirm: () => {},
  mapStockOpnameDataForEdit: () => {},
  setInitialUnitForEdit: () => {},
  readOnly: false,
  updateReadOnly: () => {},
  confirm: false,
  updateConfirm: () => {},
  showAlert: false,
  updateShowAlert: () => {},
})

const StockOpnameDetailProvider: FC<WithChildren> = ({children}) => {
  const [stockOpnameData, setStockOpnameData] = useState<
    RawMaterialStockOpnameDetail[] | undefined
  >([])
  const [stockOpnameDataConfirm, setStockOpnameDataConfirm] = useState<
    RawMaterialStockOpnameDetail[] | undefined
  >([])
  const [readOnly, setReadOnly] = useState<boolean>(false)
  const [confirm, setConfirm] = useState<boolean>(false)
  const [showAlert, setShowAlert] = useState<boolean>(false)

  const updateStockOpnameDetail = (detail: any, field: string, value: any, type: string) => {
    let existData
    if (type === 'add') {
      existData = stockOpnameData?.find(
        (item: RawMaterialStockOpnameDetail) => item.raw_material_id === detail?.guid
      )
    } else {
      existData = detail
    }

    console.log({type, existData, detail, value})

    if (!existData) {
      let currentStock = detail?.current_stock ? detail?.current_stock : 0

      setStockOpnameData((prevState: any) => [
        ...prevState,
        {
          raw_material_id: detail?.guid,
          raw_material_name: detail?.name,
          sku: detail?.sku,
          raw_material_category: detail?.category_data?.name,
          unit_id: field === 'unit_type' ? value.value : detail?.small_unit_id,
          unit_name: field === 'unit_type' ? value.label : detail?.small_unit_name,
          conversion: detail?.conversion,
          qty_before: currentStock,
          unit_type: field === 'unit_type' ? value.type : 'small',
          qty_after: field === 'qty_after' ? parseFloat(value) : null,
          qty_difference:
            field === 'qty_after' ? parseFloat(value) - currentStock : detail?.qty_difference,
          reason: field === 'reason' ? value : '',
          large_unit_id: detail?.large_unit_id,
          large_unit_name: detail?.large_unit_name,
          small_unit_id: detail?.small_unit_id,
          small_unit_name: detail?.small_unit_name,
        },
      ])
    } else {
      const updatedData = stockOpnameData?.map(
        (item: RawMaterialStockOpnameDetail, index: number) => {
          if (item === existData) {
            let currentStock = item?.qty_before ? item?.qty_before : 0

            return {
              ...item,
              qty_before: currentStock,
              unit_id: field === 'unit_type' ? value.value : item?.unit_id,
              unit_name: field === 'unit_type' ? value.label : item?.unit_name,
              unit_type: field === 'unit_type' ? value.type : item?.unit_type,
              qty_after: field === 'qty_after' ? parseFloat(value) : item?.qty_after,
              qty_difference: field === 'qty_after' ? value - currentStock : item.qty_difference,
              reason: field === 'reason' ? value : item?.reason,
            }
          } else {
            return item
          }
        }
      )
      setStockOpnameData(updatedData)
    }
  }

  const setInitialUnitForEdit = () => {
    const updatedData: RawMaterialStockOpnameDetail[] = []
    stockOpnameData?.map((item: RawMaterialStockOpnameDetail) => {
      updatedData.push({
        ...item,
        unit_id: item?.unit_id_selected,
        unit_name: item?.unit_name_selected,
        unit_type: item?.unit_type_selected,
      })
    })
    setStockOpnameData(updatedData)
  }

  const mapStockOpnameData = (detail: RawMaterialStockOpnameDetail[] | undefined) => {
    setStockOpnameData(detail)
  }

  const mapStockOpnameDataConfirm = (detail: RawMaterialStockOpnameDetail[] | undefined) => {
    setStockOpnameDataConfirm(detail)
  }

  const mapStockOpnameDataForEdit = (detail: RawMaterialStockOpnameDetail[] | undefined) => {
    let updatedStockData: RawMaterialStockOpnameDetail[] = []
    detail?.forEach((item: RawMaterialStockOpnameDetail) => {
      const qtyAfter = item.qty_after ? item.qty_after : 0
      const conversion = item.conversion ? item.conversion : 0
      updatedStockData.push({
        ...item,
        qty_before:
          item.unit_type_selected === 'large'
            ? (item.qty_before || 0) * conversion
            : item.qty_before || 0,
        // qty_after: item.qty_after,
        unit_wording:
          item.unit_type_selected === 'large' ? item.unit_name_selected : item.unit_name,
        large_unit_name:
          item.unit_type_selected === 'large' ? item.unit_name_selected : item.unit_name,
        small_unit_name:
          item.unit_type_selected !== 'large' ? item.unit_name_selected : item.unit_name,
      })
    })
    console.log({updatedStockData})
    setStockOpnameData(updatedStockData)
  }

  const updateReadOnly = (readOnly: boolean) => {
    setReadOnly(readOnly)
  }

  const updateConfirm = (confirm: boolean) => {
    setConfirm(confirm)
  }

  const updateShowAlert = (alert: boolean) => {
    setShowAlert(alert)
  }

  return (
    <StockOpnameDetailContext.Provider
      value={{
        stockOpnameData,
        stockOpnameDataConfirm,
        updateStockOpnameDetail,
        mapStockOpnameData,
        mapStockOpnameDataConfirm,
        mapStockOpnameDataForEdit,
        setInitialUnitForEdit,
        readOnly,
        updateReadOnly,
        confirm,
        updateConfirm,
        showAlert,
        updateShowAlert,
      }}
    >
      {children}
    </StockOpnameDetailContext.Provider>
  )
}

const useStockOpnameDetail = () => useContext(StockOpnameDetailContext)

export {StockOpnameDetailProvider, useStockOpnameDetail}
