import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {initialFilter as initialFilterRawMaterial} from '@/app/modules/raw-material/core/_models'
import {
  getActivePriceRawMaterials,
  getRawMaterials,
} from '@/app/modules/raw-material/core/_requests'

export default function DropdownRawMaterial({value, onChange}) {
  const loadRawMaterial: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterRawMaterial = {
        ...initialFilterRawMaterial,
        filter: {
          ...initialFilterRawMaterial.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getActivePriceRawMaterials(requestBody)

      if (data?.response?.code === RESP.SUCCESS) {
        // Transform data to options format expected by react-select
        const options =
          data.response?.data?.map((item) => ({
            value: item.guid,
            label: item.name,
            // job_level: 'Job 1',
            // job_level: item?.level?.guid,
            raw: {
              ...item,
              large_unit_id: item.small_unit_id,
              large_unit_name: item.small_unit_name,
              raw_material_id: item.guid,
              raw_material_name: item.name,
            },
          })) || []

        return {
          options,
          hasMore: page < (data?.response?.total_page || 0),
          additional: {
            page: page + 1,
          },
        }
      }

      return {
        options: [],
        hasMore: false,
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  return (
    <>
      <DropdownSelectAsyncPaginate
        value={value}
        onChange={onChange}
        loadOptions={loadRawMaterial}
      />
    </>
  )
}
