/* eslint-disable jsx-a11y/anchor-is-valid */
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon, KTSVG, QUERIES} from '@/_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {FC, useEffect, useState} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {AssistanceTherapistModal} from '../../../components/AssistanceTherapistModal'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {updateAssistanceTherapist} from '../../../core/_requests'

type Props = {
  id: string
  status?: string
}

const AssistanceTherapistActionsCell: FC<Props> = ({id, status}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request, refetch} = useQueryResponse()
  const queryClient = useQueryClient()

  const [showAssistanceTherapistModal, setShowAssistanceTherapistModal] = useState<boolean>(false)
  const [modalPage, setModalPage] = useState<string>('')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  // const deleteItem = useMutation(() => deleteAssistanceTherapist(id), {
  //   // 💡 response of the mutation is passed to onSuccess
  //   onSuccess: () => {
  //     // ✅ update detail view directly
  //     queryClient.invalidateQueries([
  //       `${QUERIES.ASSISTANCE_THERAPIST_LIST}-${JSON.stringify(request)}`,
  //     ])
  //   },
  // })

  const updateItem = useMutation(() => updateAssistanceTherapist(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([
        `${QUERIES.ASSISTANCE_THERAPIST_LIST}-${JSON.stringify(request)}`,
      ])
      refetch()
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {/* <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          type='button'
          onClick={() => {
            setShowAssistanceTherapistModal(true)
            setModalPage('Detail')
          }}
        >
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </button> */}
        {status?.toLowerCase() !== 'kembali' && (
          <button
            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
            type='button'
            onClick={() => {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin mengubah data ini?',
                  icon: 'warning',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, Ubah!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-primary',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    await updateItem.mutateAsync()
                    swal.fire({
                      title: 'Data berhasil diubah',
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
            {/* <KTIcon iconName='pencil' className='fs-3 text-primary' /> */}
            <span className='svg-icon svg-icon-1'>
              <KTSVG
                path='/media/icons/duotune/arrows/arr092.svg'
                className='svg-icon-info svg-icon-1hx'
              />
            </span>
          </button>
        )}

        {/* <button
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
        </button> */}
      </div>
      <AssistanceTherapistModal
        modal_page={modalPage}
        show={showAssistanceTherapistModal}
        closeModal={() => setShowAssistanceTherapistModal(false)}
        id={id || ''}
        onSuccess={() => {
          setShowAssistanceTherapistModal(false)
          // refetch()
          // setRequest({...request, page: 1})
        }}
      />
    </>
  )
}

export {AssistanceTherapistActionsCell}
