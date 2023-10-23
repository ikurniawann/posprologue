import { ChangeEvent, FC, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { ForecastTargetAnnualForm } from './ForecastTargetAnnualForm'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { createForecastTargetSales, getForecastTargetSalesById, updateForecastTargetSales } from '../../core/_requests'
import { useQuery } from 'react-query'
import { QUERIES, isNotEmpty } from '@/_metronic/helpers'


const forecastScheme = Yup.object().shape({
  outlet_guid: Yup.string().required('Outlet tidak boleh kosong'),
})

const initialForecast = {
  year: 2023,
  month: 1,
  outlet_guid: '',
  outlet_name: '',
  sales_target: 0,
  temp_sales_target: '0',
  product_quantity_target: 0,
  temp_product_quantity_target: 0,
  details: [
    {
      guid: '',
      month: 1,
      sales_target: '0',
      product_quantity_target: '0',
    },]
}

const optionsMonth = [
  {
    value: 1,
    label: 'January',
  },
  {
    value: 2,
    label: 'February',
  },
  {
    value: 3,
    label: 'March',
  },
  {
    value: 4,
    label: 'April',
  },
  {
    value: 5,
    label: 'May',
  },
  {
    value: 6,
    label: 'June',
  },
  {
    value: 7,
    label: 'July',
  },
  {
    value: 8,
    label: 'August',
  },
  {
    value: 9,
    label: 'September',
  },
  {
    value: 10,
    label: 'October',
  },
  {
    value: 11,
    label: 'November',
  },
  {
    value: 12,
    label: 'December',
  },
]


const loadOutlet = async (inputValue: any) => {
  try {
    const requestBody = initialFilterOutlet;
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 50;
    const data = await getOutletDropdown(requestBody);

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }));

    return options;
  } catch (error) {
    console.error(error);
    return [];
  }
};

const MappingOutletPicForm: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { id } = useParams()
  // const [values, setValues] = useState(initialForecast)
  const enabledQuery: boolean = isNotEmpty(id)
  const [configuration, setConfiguration] = useState(true)
  const [generate, setGenerate] = useState(false)
  const [periode, setPeriode] = useState<any>([])
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)


  const { data: response } = useQuery(
    `${QUERIES.FORECAST_TARGET_SALES}-forecast-target-sales-${id}`,
    () => {
      return getForecastTargetSalesById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const handleGenerate = () => {
    setValues({
      ...values,
      sales_target: parseInt(values.temp_sales_target.replaceAll('.', '')),
      product_quantity_target: values.temp_product_quantity_target,
    });
    setGenerate(true)
  };

  const { handleChange, handleBlur, values, errors, handleSubmit, setValues } = useFormik({
    validationSchema: forecastScheme,
    initialValues: initialForecast,
    onSubmit: (values) => {

      if (!configuration) {
        values.details = [
          {
            guid: id!,
            month: values.month,
            sales_target: `${values.temp_sales_target}`,
            product_quantity_target: `${values.temp_product_quantity_target}`,
          }
        ]
      }

      if (!id) {
        createForecastTargetSales(values)
          .then((data) => {
            navigate('/sales-marketing/forecast-target-sales/list')
          })
          .catch((err) => console.error(err))
        return
      }

      updateForecastTargetSales(id, values)
        .then((data) => {
          navigate('/sales-marketing/forecast-target-sales/list')
        })
        .catch((err) => console.error(err))
    },
  })

  const formatNumberWithCommas = (value) => {
    if (!value) return '';
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const formattedSalesTarget = formatNumberWithCommas(values.temp_sales_target);

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        outlet_guid: data?.outlet_guid || '',
        outlet_name: data?.outlet_name || '',
        month: data?.month || 10,
        year: data?.year || 2023,
        sales_target: data?.sales_target || 0,
        temp_sales_target: `${data?.sales_target}` || '0',
        product_quantity_target: data?.product_quantity_target || 0,
        temp_product_quantity_target: data?.product_quantity_target || 0,
        details: data?.details || [],
      })
      setConfiguration(data == null)
    }
  }, [response])

  useEffect(() => {
    const currentYear = new Date().getFullYear() - 4;
    let currentMonth = new Date().getMonth() + 1
    if (currentMonth > 12) {
      currentMonth = 12
    }
    const periods = [] as any
    for (let index = 0; index < 7; index++) {
      const periodeYear = currentYear + (index + 1)
      periods.push({ value: periodeYear, label: periodeYear })
    }
    setPeriode(periods)
    setValues({ ...values, month: currentMonth, year: currentYear + 4 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='row'>
          <div className='col-12'>
            <div className='card card-flush'>
              <div className='card-body pt-0 mt-7'>
                <div className='row'>
                  <div className='col-3'>
                    <label className='form-label'>Select Employee</label>
                    <DropdownAsyncSelect
                      loadOptions={loadOutlet}
                      placeholder='-'
                      isDisabled={ enabledQuery || isReadOnly}
                      isValid={!Boolean(errors?.outlet_guid)}
                      errorMessage={errors?.outlet_guid}
                      value={values?.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                      onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                    />
                  </div>
                  <div className='col-3'>
                    <label className='form-label'>Select Role</label>
                    <DropdownAsyncSelect
                      loadOptions={loadOutlet}
                      placeholder='-'
                      isDisabled={ enabledQuery || isReadOnly}
                      isValid={!Boolean(errors?.outlet_guid)}
                      errorMessage={errors?.outlet_guid}
                      value={values?.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                      onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                    />
                  </div>
                  <div className='col-3'>
                    <label className='form-label'>Select Outlet</label>
                    <DropdownAsyncSelect
                      loadOptions={loadOutlet}
                      placeholder='-'
                      isDisabled={ enabledQuery || isReadOnly}
                      isValid={!Boolean(errors?.outlet_guid)}
                      errorMessage={errors?.outlet_guid}
                      value={values?.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                      onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                    />
                  </div>
                  <div className='d-flex col-2 justify-content-center align-items-center'>
                    {!isReadOnly &&
                      <button className='btn btn-primary align-items-center'>
                        Add
                      </button>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {configuration && generate &&
          <ForecastTargetAnnualForm
            salesTarget={values.sales_target}
            treatmentTarget={values.product_quantity_target}
            onChange={(value: any) => {
              value.map((item: { sales_target: any; product_quantity_target: any }) => (
                {
                  ...item,
                  sales_target: `${item.sales_target}`,
                  product_quantity_target: `${item.product_quantity_target}`
                }
              ))
              setValues({ ...values, details: value });
            }} />
        }
        {!isReadOnly && generate && configuration && (
          <div className='d-flex justify-content-end'>
            <button className='btn btn-primary'>Submit</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { MappingOutletPicForm }
