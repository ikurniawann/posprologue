import { initialFilterPaymentChannel } from "@/app/modules/pos/payment/core/_model_payment_methods"
import { Summary } from "./Summary"
import { UGrid, initialFilter, initialFilterSalesInvoice } from "../../../core/_models"
import { useEffect, useState } from "react"
import { getUGridInvoices } from "../../../core/_requests"
import { formatRupiah } from "@/app/utils"

const SalesInvoiceSummaryComponentTable = () => {

    const [uGrid, setUGrids] = useState<UGrid>()

    const getPaymentMethodList = async () => {

        try {
            const res = await getUGridInvoices({
                ...initialFilterSalesInvoice,
            })


            setUGrids(res.response?.data!)
        } catch (error) { }
    }

    useEffect(() => {
        getPaymentMethodList()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return <div className='d-flex flex-row gap-4'>
        <div className='flex-fill'>
            <Summary
                className='card-xl'
                // className='card-xl-stretch mb-xl-8'
                svgIcon='chart-simple'
                color='primary'
                iconColor='white'
                title={formatRupiah(uGrid?.unpaid_invoices?.total_amount ?? 0)}
                titleColor='white'
                descriptionColor='white'
                description='Unpaid Invoice'
            />
        </div>
        <div className='flex-fill'>
            <Summary
                className='card-xl'
                // className='card-xl-stretch mb-xl-8'
                svgIcon='book'
                color='info'
                iconColor='white'
                title={formatRupiah(uGrid?.overdue_invoices?.total_amount ?? 0)}
                titleColor='white'
                descriptionColor='white'
                description='Overdue Invoice'
            />
        </div>
        <div className='flex-fill'>
            <Summary
                className='card-xl'
                // className='card-xl-stretch mb-xl-8'
                svgIcon='dollar'
                color='success'
                iconColor='white'
                title={formatRupiah(uGrid?.paid_invoices?.total_amount ?? 0)}
                titleColor='white'
                descriptionColor='white'
                description='Paid Invoice'
            />
        </div>
    </div>
}

export {SalesInvoiceSummaryComponentTable}