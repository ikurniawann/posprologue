/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { QUERIES, KTIcon } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { useQueryClient, useMutation } from 'react-query'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { updateRewardPoint } from '../../../core/_requests'
import { RewardPoint } from '../../../core/_models'

type Props = {
  data: RewardPoint
}

const RewardPointStatusCell: FC<Props> = ({ data }) => {
  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const updateStatus = useMutation(() => updateRewardPoint(data?.guid!,
    {
      ...data,
      status: !data.status,
      rule_terms_condition: data.rule_terms_condition,
      rule_start_date: data?.rule_start_date ? (data?.rule_start_date + '.000Z') : null,
      rule_end_date: data?.rule_end_date ? (data?.rule_end_date + '.000Z') : null,
    }
  ),
    {
      // 💡 response of the mutation is passed to onSuccess
      onSuccess: () => {
        // ✅ update detail view directly
        queryClient.invalidateQueries([`${QUERIES.REWARD_POINT_LIST}-${JSON.stringify(request)}`])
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

export { RewardPointStatusCell }
