/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { QUERIES, KTIcon } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { useQueryClient, useMutation } from 'react-query'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { updateVoucher } from '../../../core/_requests'
import { Voucher } from '../../../core/_models'

type Props = {
  data: Voucher
}

const VoucherStatusCell: FC<Props> = ({ data }) => {
  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const updateStatus = useMutation(() => updateVoucher(data?.guid!,
    {
      ...data,
      rule_terms_condition: data.rule_terms_condition,
      start_claim_date: data?.start_claim_date ? (data?.start_claim_date + '.000Z') : null,
      end_claim_date: data?.end_claim_date ? (data?.end_claim_date + '.000Z') : null,
      expired_date: data?.expired_date ? (data?.expired_date + '.000Z') : null,
      status: !data.status
    }
  ),
    {
      // 💡 response of the mutation is passed to onSuccess
      onSuccess: () => {
        // ✅ update detail view directly
        queryClient.invalidateQueries([`${QUERIES.VOUCHER_LIST}-${JSON.stringify(request)}`])
      },
    })

  return (
    <>
      <div className='switch switch-icon'>
        <div className='form-check form-check-custom form-check-solid form-switch mb-2'>
          <input
            className='form-check-input'
            type='checkbox'
            name='layout-builder[layout][aside][minimize]'
            checked={data.status}
            onChange={() => updateStatus.mutateAsync()}
          />
        </div>
      </div>
    </>
  )
}

export { VoucherStatusCell }
