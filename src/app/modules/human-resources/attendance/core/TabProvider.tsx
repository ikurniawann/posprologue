import {createContext, FC, useContext, useState} from 'react'
import {WithChildren} from '@/_metronic/helpers'

type TabContextProps = {
  selectedTab: number
  onChangeTab: (number) => void
}

const tabContextInitial: TabContextProps = {
  selectedTab: 0,
  onChangeTab: () => {},
}

const TabContext = createContext<TabContextProps>(tabContextInitial)

const TabProvider: FC<WithChildren> = ({children}) => {
  const [selectedTab, setSelectedTab] = useState<number>(0)

  const onChangeTab = (index: number) => {
    setSelectedTab(index)
  }

  return <TabContext.Provider value={{selectedTab, onChangeTab}}>{children}</TabContext.Provider>
}

const useAttendanceTab = () => useContext(TabContext)

export {TabProvider, useAttendanceTab}
