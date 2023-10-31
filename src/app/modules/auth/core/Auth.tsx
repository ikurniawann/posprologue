import {
  FC,
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
  Dispatch,
  SetStateAction,
} from 'react'
import {LayoutSplashScreen} from '@/_metronic/layout/core'
import {AuthModel, GenerateTokenRequest, ProfileModel, UserModel} from './_models'
import * as authHelper from './AuthHelpers'
import {doLogout, generateToken, getUserByToken} from './_requests'
import {WithChildren} from '@/_metronic/helpers'
import {useLocation} from 'react-router-dom'

type AuthContextProps = {
  auth: AuthModel | undefined
  token: string | null
  saveAuth: (auth: AuthModel | undefined) => void
  currentUser: ProfileModel | undefined
  setCurrentUser: Dispatch<SetStateAction<ProfileModel | undefined>>
  logout: () => void
}

const initAuthContextPropsState = {
  auth: authHelper.getAuth(),
  token: authHelper.getToken(),
  saveAuth: () => {},
  currentUser: undefined,
  setCurrentUser: () => {},
  logout: () => {},
}

const AuthContext = createContext<AuthContextProps>(initAuthContextPropsState)

const useAuth = () => {
  return useContext(AuthContext)
}

const AuthProvider: FC<WithChildren> = ({children}) => {
  const [auth, setAuth] = useState<AuthModel | undefined>(authHelper.getAuth())
  const [token, setToken] = useState<string | null>(authHelper.getToken())
  const [currentUser, setCurrentUser] = useState<ProfileModel | undefined>()
  const saveAuth = (auth: AuthModel | undefined) => {
    setAuth(auth)
    if (auth) {
      authHelper.setAuth(auth)
    } else {
      authHelper.removeAuth()
    }
  }

  const logout = () => {
    doLogout()
    saveAuth(undefined)
    setCurrentUser(undefined)
  }

  useEffect(() => {
    if (!token) {
      // generate token
      getToken()
    }
  }, [token])

  const getToken = async () => {
    const accessToken = await authHelper.fetchToken()
    setToken(accessToken)
  }

  return (
    <AuthContext.Provider value={{auth, token, saveAuth, currentUser, setCurrentUser, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

const AuthInit: FC<WithChildren> = ({children}) => {
  const {token, logout, setCurrentUser} = useAuth()
  const didRequest = useRef(false)
  const [showSplashScreen, setShowSplashScreen] = useState(true)
  const location = useLocation()
  // We should request user by authToken (IN OUR EXAMPLE IT'S API_TOKEN) before rendering the application
  useEffect(() => {
    const requestUser = async (apiToken: string) => {
      try {
        if (!didRequest.current) {
          const {data} = await getUserByToken(apiToken)
          if (data) {
            setCurrentUser(data?.response?.data)
          }
        }
      } catch (error) {
        console.error(error)
        if (!didRequest.current) {
          logout()
        }
      } finally {
        setShowSplashScreen(false)
      }

      return () => (didRequest.current = true)
    }

    if (!location?.pathname?.startsWith('/order/') && !location?.pathname?.startsWith('/rating/')) {
      if (token) {
        requestUser(token)
      } else {
        logout()
        setShowSplashScreen(false)
      }
    } else {
      // didRequest.current = true
      setShowSplashScreen(false)
    }
    // eslint-disable-next-line
  }, [])

  return showSplashScreen ? <LayoutSplashScreen /> : <>{children}</>
}

export {AuthProvider, AuthInit, useAuth}
