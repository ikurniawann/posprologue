import { axios } from '@/_metronic/helpers/network/Axios'
import { BomRawMaterialResponse, initialFilter } from './_models'
import { AxiosResponse } from 'axios'

const RAW_MATERIAL_SERVICE = '/raw-material-services'
const RAW_MATERIAL_BOM = `${RAW_MATERIAL_SERVICE}/raw-material-bom`
const RAW_MATERIAL_BOM_LIST = `${RAW_MATERIAL_BOM}/list`

export const getRawMaterialBomList = (
  body: typeof initialFilter
): Promise<BomRawMaterialResponse> => {
  return axios
    .post(RAW_MATERIAL_BOM_LIST, body)
    .then((d: AxiosResponse<BomRawMaterialResponse>) => d.data)
}
