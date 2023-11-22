import { FC } from 'react'
import { GeneralLedger } from '../../../core/_models'

type Props = {
  generalLedger: GeneralLedger
}

const GeneralLedgerDateCell: FC<Props> = ({ generalLedger }) => {

  return <div>
    {generalLedger.detail?.map((detail) => (
      <tr key={detail?.id!}>
        <td className='min-w-150px'>
          <label>
            {detail.account_name?.en}
          </label>
        </td>
      </tr>
    ))}
  </div>

}

export { GeneralLedgerDateCell }
