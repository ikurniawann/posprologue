export type GenerateTokenModel = {
  name?: string
  device_id?: string
  device_type?: string
  token?: string
  token_expired?: Date
  refresh_token?: string
  refresh_token_expired?: Date
  is_login?: boolean
  user_login?: string
}

export type AuthModel = {
  guid?: string
  users_guid?: string
  username?: string
  roles?: Roles
  employee_detail?: DetailData
  is_active?: boolean
  created_at?: string
  created_by?: string
}

export type Roles = {
  guid?: string
  name?: string
}

export type ProfileModel = {
  authentication_guid?: string
  username?: string
  is_active?: boolean
  role?: Role
  last_login?: Date
  created_at?: Date
  created_by?: string
  updated_at?: null
  updated_by?: null
  detail_data?: DetailData
}

export type DetailData = {
  guid?: string
  fullname?: string
  nickname?: string
  date_of_birth?: Date
  gender?: string
  address_id_card?: string
  address_domicile?: string
  marital_status?: string
  education?: string
  email?: string
  phone_number?: string
  id_card?: string
  npwp?: string
  bank_name?: string
  bank_account?: string
  insurance_number?: string
  insurance_institution?: string
  bpjs_ketenagakerjaan?: string
  url_profile_picture?: string
  about_me?: string
  skills?: string[]
  interests?: string
  expertise?: string
  cv_file_url?: string
  url_social_media?: URLSocialMedia[]
  job?: Job
  outlet?: Outlet
  brand?: Brand
  status?: string
  created_at?: Date
  created_by?: string
  updated_at?: Date
  updated_by?: string
}

export type Job = {
  join_date?: Date
  nik?: string
  job_id?: string
  job_name?: string
  department_id?: string
  department_name?: string
  guid?: string
  name?: string
}

export type Outlet = {
  outlet_id?: string
  outlet_name?: string
  brand_id?: string
  brand_name?: string
  group_id?: string
  group_name?: string
  guid?: string
  name?: string
}

export type Brand = {
  guid?: string
  name?: string
}

export type URLSocialMedia = {
  url?: string
  platform?: string
  usernames?: string
}

export type Role = {
  guid?: string
  roles?: string
  name?: string
}

export interface UserAddressModel {
  addressLine: string
  city: string
  state: string
  postCode: string
}

export interface UserCommunicationModel {
  email: boolean
  sms: boolean
  phone: boolean
}

export interface UserEmailSettingsModel {
  emailNotification?: boolean
  sendCopyToPersonalEmail?: boolean
  activityRelatesEmail?: {
    youHaveNewNotifications?: boolean
    youAreSentADirectMessage?: boolean
    someoneAddsYouAsAsAConnection?: boolean
    uponNewOrder?: boolean
    newMembershipApproval?: boolean
    memberRegistration?: boolean
  }
  updatesFromKeenthemes?: {
    newsAboutKeenthemesProductsAndFeatureUpdates?: boolean
    tipsOnGettingMoreOutOfKeen?: boolean
    thingsYouMissedSindeYouLastLoggedIntoKeen?: boolean
    newsAboutStartOnPartnerProductsAndOtherServices?: boolean
    tipsOnStartBusinessProducts?: boolean
  }
}

export interface UserSocialNetworksModel {
  linkedIn: string
  facebook: string
  twitter: string
  instagram: string
}

export interface UserModel {
  id: number
  username: string
  password: string | undefined
  email: string
  first_name: string
  last_name: string
  fullname?: string
  occupation?: string
  companyName?: string
  phone?: string
  roles?: Array<number>
  pic?: string
  language?: 'en' | 'de' | 'es' | 'fr' | 'ja' | 'zh' | 'ru'
  timeZone?: string
  website?: 'https://keenthemes.com'
  emailSettings?: UserEmailSettingsModel
  auth?: AuthModel
  communication?: UserCommunicationModel
  address?: UserAddressModel
  socialNetworks?: UserSocialNetworksModel
}

export type GenerateTokenRequest = {
  app_name?: string
  app_key?: string
  device_id?: string
  device_type?: string
  fcm_token?: string
  ip_address?: string
}
