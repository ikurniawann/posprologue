import {FC, useState} from 'react'
import * as Yup from 'yup'
import {useFormik} from 'formik'
import clsx from 'clsx'
import {useListView} from '../core/ListViewProvider'
import {useQueryResponse} from '../core/QueryResponseProvider'
import { initialUser } from '../../user-management/users-list/core/_models'
import { toAbsoluteUrl, isNotEmpty } from '@/_metronic/helpers'
import { UsersListLoading } from '../../dashboard-forecast/forecast-list/components/loading/UsersListLoading'
import { updateUser, createUser } from '../../dashboard-forecast/forecast-list/core/_requests'
import { User } from '../../apps/user-management/users-list/core/_models'
import MappingOutletPicEdit from '../mapping-outlet-pic-edit/MappingOutletPicEdit'

type Props = {
}

const editUserSchema = Yup.object().shape({
  email: Yup.string()
    .email('Wrong email format')
    .min(3, 'Minimum 3 symbols')
    .max(50, 'Maximum 50 symbols')
    .required('Email is required'),
  name: Yup.string()
    .min(3, 'Minimum 3 symbols')
    .max(50, 'Maximum 50 symbols')
    .required('Name is required'),
})

const MappingOutletPicEditModalForm: FC<Props> = () => {

  return (
    <>
      <div >
        {/* begin::Scroll */}
        <div
        >
         <MappingOutletPicEdit/>
        </div>
        {/* end::Scroll */}

      </div>
    </>
  )
}

export {MappingOutletPicEditModalForm}
