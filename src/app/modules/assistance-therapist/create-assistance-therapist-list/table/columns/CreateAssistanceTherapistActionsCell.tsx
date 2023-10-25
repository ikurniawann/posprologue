/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, QUERIES } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { FC, useEffect, useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { deleteAssistanceTherapist } from '../../../core/_requests'

type Props = {
  id: string
}

const CreateAssistanceTherapistActionsCell: FC<Props> = ({id}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()

  const [showAssistanceTherapistModal, setShowAssistanceTherapistModal] = useState<boolean>(false)
  const [modalPage, setModalPage] = useState<string>('')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const updateItem = useMutation(() => deleteAssistanceTherapist(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([
        `${QUERIES.ASSISTANCE_THERAPIST_LIST}-${JSON.stringify(request)}`,
      ])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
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
                  console.log(id)
                  // await updateItem.mutateAsync()
                  swal.fire({
                    title: 'Data berhasil dihapus',
                    icon: 'success',
                    buttonsStyling: false,
                    confirmButtonText: 'Ok, mengerti!',
                    customClass: {
                      confirmButton: 'btn fw-bold btn-primary',
                    },
                  })
                }
              })
          }}
        >
          <KTIcon iconName='trash' className='fs-3 text-danger' />
        </button>
      </div>

    </>
  )
}

export { CreateAssistanceTherapistActionsCell }

