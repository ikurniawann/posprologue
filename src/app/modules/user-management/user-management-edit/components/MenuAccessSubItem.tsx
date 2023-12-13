import {Toggle} from '@/_metronic/partials/content/toggle/Toggle'
import clsx from 'clsx'
import {snakeCase} from 'lodash'
import {FC, useCallback, useMemo} from 'react'
import {useUserManagementForm} from '../core/UserManagementFormProvider'
import {MenuAccess} from '../core/_model'

type Props = {
  sub?: MenuAccess
}

const MenuAccessSubItem: FC<Props> = ({sub}) => {
  if (sub?.text?.toLowerCase().includes('book order')) {
    console.log(sub)
  }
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
      // const clonedAccesses = cloneDeep(accesses)
      const clonedAccesses = [...accesses]
      const copyArray = clonedAccesses?.map((obj) => {
        return searchAndUpdate({
          obj,
          id: sub.id,
          value,
        })
      })

      updateAccesses(copyArray)
    },
    [accesses, sub]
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
    <div className='row w-100'>
      <div
        className={clsx({
          'col-12 border-bottom pb-3 pe-0 mb-3 fw-bold d-flex flex-row justify-content-between align-items-center':
            Boolean(sub?.sub_menu),
          'col d-flex flex-row align-items-center pe-0': !Boolean(sub?.sub_menu),
        })}
      >
        {Boolean(sub?.sub_menu) ? (
          <h5>{sub?.text}</h5>
        ) : (
          <span className='text-muted'>{sub?.text}</span>
        )}
        {Boolean(sub?.sub_menu) && (
          <Toggle
            id={`has_access_${snakeCase(sub?.text)}`}
            checked={checkedAll(sub)}
            showMargin={false}
            onChange={(e) => {
              onCheckedChange(sub, {
                ...sub?.has_access,
                is_create: e.target.checked,
                is_read: e.target.checked,
                is_update: e.target.checked,
                is_delete: e.target.checked,
                is_change_project: e.target.checked,
              })
            }}
          />
        )}
      </div>
      <div
        className={clsx({
          'col-12 mb-3 pe-0': Boolean(sub?.sub_menu),
          'col-8 mb-3 pe-0': !Boolean(sub?.sub_menu),
        })}
      >
        <div className='row'>
          {sub?.sub_menu && (
            <div className='col'>
              {sub?.sub_menu!.map((menu) => (
                <MenuAccessSubItem sub={menu} />
              ))}
            </div>
          )}
          {!sub?.sub_menu && sub?.has_access && (
            <div className='col d-flex flex-row justify-content-end mt-4'>
              <div className='row'>
                <div className='col-auto'>
                  <Toggle
                    name='Has Access'
                    id={`has_access_${snakeCase(sub?.text)}`}
                    checked={
                      sub?.has_access?.is_create &&
                      //   sub?.has_access?.is_read &&
                      sub?.has_access?.is_update &&
                      sub?.has_access?.is_delete
                      //   && sub?.has_access?.is_change_project
                    }
                    onChange={(e) => {
                      onCheckedChange(sub, {
                        ...sub.has_access,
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
                    checked={sub?.has_access?.is_create || false}
                    id={`create_${snakeCase(sub?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(sub, {
                        ...sub.has_access,
                        is_create: e.target.checked,
                      })
                    }}
                  />
                </div>
                <div className='col-auto'>
                  <Toggle
                    name='Update'
                    checked={sub?.has_access?.is_update || false}
                    id={`update_${snakeCase(sub?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(sub, {
                        ...sub.has_access,
                        is_update: e.target.checked,
                      })
                    }}
                  />
                </div>
                <div className='col-auto'>
                  <Toggle
                    name='Delete'
                    checked={sub?.has_access?.is_delete || false}
                    id={`delete_${snakeCase(sub?.text)}`}
                    onChange={(e) => {
                      onCheckedChange(sub, {
                        ...sub.has_access,
                        is_delete: e.target.checked,
                      })
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export {MenuAccessSubItem}
