import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useState} from 'react'
import {Rating} from './_models'

type ModalRatingContextProps = {
  show: boolean
  setShow: (show: boolean) => void
  order: Rating | undefined
  setOrder: (order: Rating) => void
}

const initialValues: ModalRatingContextProps = {
  show: false,
  setShow: () => {},
  order: undefined,
  setOrder: () => {},
}

const ModalRatingContext = createContext<ModalRatingContextProps>(initialValues)

const ModalRatingProvider: FC<WithChildren> = ({children}) => {
  const [show, setShow] = useState<boolean>(false)
  const [order, setOrder] = useState<Rating | undefined>(undefined)

  useEffect(() => {
    if (!show) {
      setOrder(undefined)
    }
  }, [show])

  return (
    <ModalRatingContext.Provider value={{show, setShow, order, setOrder}}>
      {children}
    </ModalRatingContext.Provider>
  )
}

const useModalRating = () => useContext(ModalRatingContext)

export {ModalRatingProvider, useModalRating}
