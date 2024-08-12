import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {initialFilter as initialFilterRawMaterial} from '@/app/modules/raw-material/core/_models'
import {getRawMaterials} from '@/app/modules/raw-material/core/_requests'

export default function DropdownOverhead({value, onChange}) {
  const loadRawMaterial: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterMasterData = {
        ...initialFilterRawMaterial,
        filter: {
          ...initialFilterRawMaterial.filter,
          set_value: Boolean(inputValue),
          value: inputValue,
          set_category: true,
          category: 'Production Overhead',
        },
        limit: 10,
        page,
      }

      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.value,
        })) || []

      return {
        options,
        hasMore: page < (data?.response?.total_page || 0),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return []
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
