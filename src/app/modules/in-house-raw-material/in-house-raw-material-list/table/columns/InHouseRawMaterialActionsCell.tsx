/* eslint-disable jsx-a11y/anchor-is-valid */
import {useSwal} from '@/app/core/SwalProvider'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, QUERIES} from '@/_metronic/helpers'
import {FC, useEffect, useMemo, useState} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {toast} from 'react-toastify'
import {deleteInHouse, updateInHouse} from '../../../core/_request'
import {useInHouseRawMaterialRequest} from '../../../core/_store'
import moment from 'moment'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {OverlayTrigger, Tooltip} from 'react-bootstrap'

type Props = {
  id: string
  status: string
  data: InHouseRawMaterial
}

const InHouseRawMaterialActionsCell: FC<Props> = ({id = 'asdf', status = 'draft', data}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const {state} = useInHouseRawMaterialRequest()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteInHouse(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.IN_HOUSE_RAW_MATERIAL}-${JSON.stringify(state)}`])
      toast.success('In House Raw Material berhasil dihapus')
    },
  })

  const {mutateAsync: updateProduction, isLoading: updateProductionLoading} = useMutation(
    ['update-production'],
    (data: any) => {
      return updateInHouse(data.id, data)
    },
    {
      onSuccess: (res: any) => {
        if (res?.response?.code === RESP.SUCCESS) {
          queryClient.invalidateQueries([])
          // toast.success('In House Raw Material berhasil diubah')
          // navigate('/raw-material/in-house-raw-material/list')

          swal?.fire({
            title: 'Data berhasil diubah',
            icon: 'success',
            buttonsStyling: false,
            confirmButtonText: 'Ok, mengerti!',
            customClass: {
              confirmButton: 'btn fw-bold btn-primary',
            },
          })
        }
      },
      onError: (err) => {
        console.error(err)
      },
    }
  )

  const isDraft = useMemo(() => {
    return status === 'draft'
  }, [status])

  const handleFinish = () => {
    swal
      ?.fire({
        html: 'Apakah anda yakin ingin mengubah status data ini?',
        icon: 'warning',
        buttonsStyling: false,
        confirmButtonText: 'Ya, ubah!',
        cancelButtonText: 'Tidak, batal',
        showCancelButton: true,
        customClass: {
          confirmButton: 'btn fw-bold btn-danger',
          cancelButton: 'btn fw-bold btn-active-light-primary',
        },
      })
      .then(async (value) => {
        if (value.isConfirmed) {
          // await deleteItem.mutateAsync()
          const updateBody: any = {
            id,
            outlet_id: data?.outlet_id,
            outlet_name: data?.outlet_name,
            pic_id: data?.pic_id,
            pic_name: data?.pic_name,
            start_date: moment(data?.start_date).format('yyyy-MM-DD HH:mm:ss'),
            due_date: moment(data?.due_date).format('yyyy-MM-DD HH:mm:ss'),
            remarks: data?.remarks,
            status_po: 'finished',
            total_cost_custom: data?.total_cost_custom,
            status_po_hpp: data?.status_po_hpp,
            grandtotal: data?.grand_total,
          }
          await updateProduction(updateBody)
        }
      })
  }

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0 gap-5'>
        <Link to={`/raw-material/in-house-raw-material/detail/${id}`} className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
            <KTIcon iconName='eye' className='fs-3 text-info' />
          </a>
        </Link>
        {isDraft && (
          <Link to={`/raw-material/in-house-raw-material/edit/${id}`} className='link-primary'>
            <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
              <KTIcon iconName='pencil' className='fs-3 text-primary' />
            </a>
          </Link>
        )}
        {isDraft && (
          <OverlayTrigger
            placement='bottom'
            overlay={
              <Tooltip>
                <span>Update status</span>
              </Tooltip>
            }
          >
            <button
              className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
              type='button'
              onClick={handleFinish}
            >
              <KTIcon iconName='file-up' className='fs-3 text-primary' />
            </button>
          </OverlayTrigger>
        )}
        {isDraft && (
          <button
            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
            type='button'
            onClick={() => {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin menghapus data ini?',
                  icon: 'warning',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, hapus!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-danger',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    await deleteItem.mutateAsync()
                    // swal.fire({
                    //   title: 'Data berhasil dihapus',
                    //   icon: 'success',
                    //   buttonsStyling: false,
                    //   confirmButtonText: 'Ok, mengerti!',
                    //   customClass: {
                    //     confirmButton: 'btn fw-bold btn-primary',
                    //   },
                    // })
                  }
                })
            }}
          >
            <KTIcon iconName='trash' className='fs-3 text-danger' />
          </button>
        )}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {InHouseRawMaterialActionsCell}
