import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Outlet} from '../../outlet/core/_models'

type BookOrderContextProps = {
  outlet: Outlet | null | undefined
  updateOutlet: (outlet: Outlet) => void
}

const BookOrderContext = createContext<BookOrderContextProps>({
  outlet: null,
  updateOutlet: () => {},
})

const BookOrderProvider: FC<WithChildren> = ({children}) => {
  const [outlet, setOutlet] = useState<Outlet | undefined | null>(null)
  const updateOutlet = (outlet: Outlet) => {
    setOutlet(outlet)
  }
  return (
    <BookOrderContext.Provider
      value={{
        outlet,
        updateOutlet,
      }}
    >
      {children}
    </BookOrderContext.Provider>
  )
}

const useBookOrder = () => useContext(BookOrderContext)

export {BookOrderProvider, useBookOrder}
