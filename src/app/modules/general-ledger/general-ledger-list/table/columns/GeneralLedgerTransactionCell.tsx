import { FC } from 'react'
import { GeneralLedger } from '../../../core/_models'

type Props = {
  generalLedger: GeneralLedger
}

const GeneralLedgerTransactionCell: FC<Props> = ({ generalLedger }) => {

  return <div>
    {generalLedger.detail?.map((detail) => (
      <tr key={detail?.id!}>
        <td className='min-w-150px'>
          <label>
            {detail.account_name?.id}
          </label>
        </td>
      </tr>
    ))}
  </div>

}

export { GeneralLedgerTransactionCell }
