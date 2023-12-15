import {KTCard} from '@/_metronic/helpers'
import {Toggle} from '@/_metronic/partials/content/toggle/Toggle'
import {cloneDeep, snakeCase} from 'lodash'
import {FC, useCallback} from 'react'
import {useUserManagementForm} from '../core/UserManagementFormProvider'
import {MenuAccess} from '../core/_model'
import {MenuAccessSubItem} from './MenuAccessSubItem'

type Props = {
  menu?: MenuAccess
}

const MenuAccessItem: FC<Props> = ({menu}) => {
  const {accesses, updateAccesses} = useUserManagementForm()
  const searchAndUpdate = ({obj, id, value}) => {
    if (obj?.id === id) {
      return {
        ...obj,
        has_access: value,
        sub_menu:
          obj?.sub_menu?.length > 0
            ? obj?.sub_menu?.map((x) => {
                return searchAndUpdate({obj: x, id: x.id, value})
              })
            : obj?.sub_menu,
      }
    }

    if (obj?.sub_menu && obj?.sub_menu?.length) {
      return {
        ...obj,
        sub_menu: obj?.sub_menu?.map((x) => {
          return searchAndUpdate({obj: x, id, value})
        }),
      }
    }

    return obj
  }

  const onCheckedChange = useCallback(
    (sub, value) => {
      const clonedAccesses = cloneDeep(accesses)
      const copyArray = clonedAccesses?.map((obj) => {
        return searchAndUpdate({
          obj,
          id: sub.id,
          value,
        })
      })

      updateAccesses(copyArray)
    },
    [accesses]
  )

  const checkedAll = (access) => {
    const checkChecked = (obj): boolean => {
      if (!Boolean(obj?.sub_menu?.length)) {
        const hasAccess = obj?.has_access

        if (!hasAccess?.is_create || !hasAccess?.is_update || !hasAccess?.is_delete) {
          return false
        }

        return true
      }

      let hasChecked = true
      obj?.sub_menu?.forEach((access) => {
        if (!checkChecked(access)) {
          hasChecked = false
        }
      })

      return hasChecked
    }

    return checkChecked(access)
  }

  return (
    <>
      <KTCard className='py-4 shadow-wit-2 mt-10'>
        <div className='card-header border-0'>
          <div className='card-title m-0 w-100'>
            <div className='d-flex flex-row justify-content-between align-items-center w-100'>
              <h3 className='fw-bolder m-0'>{menu?.text?.replaceAll('&amp;', '&')}</h3>
              <Toggle
                id={`has_access_${snakeCase(menu?.text)}`}
                checked={checkedAll(menu)}
                onChange={(e) => {
                  onCheckedChange(menu, {
                    ...menu?.has_access,
                    is_create: e.target.checked,
                    is_read: e.target.checked,
                    is_update: e.target.checked,
                    is_delete: e.target.checked,
                    is_change_project: e.target.checked,
                  })
                }}
              />
            </div>
          </div>
        </div>
        {!menu?.sub_menu && menu?.has_access && (
          <div className='card-body border-top p-9'>
            <div className='mt-4'>
              <div className='row'>
                <div className='col-auto'>
                  <Toggle
                    name='Has Access'
                    id={`has_access_${snakeCase(menu?.text)}`}
                    checked={
                      menu?.has_access?.is_create &&
                      //   menu?.has_access?.is_read &&
                      menu?.has_access?.is_update &&
                      menu?.has_access?.is_delete
                      //   && menu?.has_access?.is_change_project
                    }
                    onChange={(e) => {
                      onCheckedChange(menu, {
                        ...menu.has_access,
                        is_create: e.target.checked,
                        is_read: e.target.checked,
                        is_update: e.target.checked,
                        is_delete: e.target.checked,
                        is_change_project: e.target.checked,
                      })
                    }}
                  />
                </div>
                <div className='col-auto'>
                  <Toggle
                    name='Create'
                    checked={menu?.has_access?.is_create || false}
                    id={`create_${snakeCase(menu?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(menu, {
                        ...menu.has_access,
                        is_create: e.target.checked,
                      })
                    }}
                  />
                </div>
                <div className='col-auto'>
                  <Toggle
                    name='Update'
                    checked={menu?.has_access?.is_update || false}
                    id={`update_${snakeCase(menu?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(menu, {
                        ...menu.has_access,
                        is_update: e.target.checked,
                      })
                    }}
                  />
                </div>
                <div className='col-auto'>
                  <Toggle
                    name='Delete'
                    checked={menu?.has_access?.is_delete || false}
                    id={`delete_${snakeCase(menu?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(menu, {
                        ...menu.has_access,
                        is_delete: e.target.checked,
                      })
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        {menu?.sub_menu && (
          <div id='kt_detail_information'>
            <div className='card-body border-top p-9'>
              {/* <div className='d-flex flex-wrap align-items-center gap-5 w-100'> */}
              {menu.sub_menu?.map((sub) => (
                <>
                  <MenuAccessSubItem key={sub.url_path} sub={sub} />
                </>
              ))}
              {/* </div> */}
            </div>
          </div>
        )}
      </KTCard>
    </>
  )
}

export {MenuAccessItem}
