export type MembershipTierType = 'basic' | 'silver' | 'gold' | 'platinum'
export type MembershipStatusType = 'active' | 'expired'
export type CardStatusType = 'linked' | 'not_linked'

export interface CustomerV2 {
  id: string
  fullName: string
  phoneNumber: string
  email?: string
  membershipType: MembershipTierType
  xpBalance: number
  status: MembershipStatusType
  cardStatus: CardStatusType
  avatarInitials?: string
}

export interface CustomerDetailV2 extends CustomerV2 {
  outlet?: string
  gender?: string
  province?: string
  city?: string
  dateOfBirth?: string
  membershipLevel?: string
  referralCode?: string
  downline?: string
  profilePicture?: string
  nfcCardUid?: string
  creditBalance: number
  debitBalance: number
  totalBalance: number
}

export interface TopupHistoryItem {
  id: string
  date: string
  amount: number
  xpReceived: number
  paymentMethod: string
  admin: string
}

export interface MembershipHistoryItem {
  id: string
  date: string
  membershipTier: string
  status: string
  note: string
}

export const MEMBERSHIP_TIERS: { value: MembershipTierType; label: string; subLabel: string }[] = [
  { value: 'basic', label: 'Basic', subLabel: 'STANDARD' },
  { value: 'silver', label: 'Silver', subLabel: 'POPULAR' },
  { value: 'gold', label: 'Gold', subLabel: 'PREMIUM' },
  { value: 'platinum', label: 'Platinum', subLabel: 'ELITE' },
]

// Dropdown options for customer detail form (dummy data; replace with API later)
export const OUTLET_OPTIONS = [
  'Cabang Senayan City Mall',
  'Cabang Grand Indonesia',
  'Cabang Pacific Place',
  'Cabang Plaza Senayan',
  'Cabang Kota Kasablanka',
]

export const GENDER_OPTIONS = [
  { value: 'Laki-laki', label: 'Laki-laki' },
  { value: 'Perempuan', label: 'Perempuan' },
]

export const PROVINCE_OPTIONS = [
  'DKI Jakarta',
  'Jawa Barat',
  'Jawa Tengah',
  'Jawa Timur',
  'Banten',
  'Bali',
]

export const CITY_OPTIONS: Record<string, string[]> = {
  'DKI Jakarta': ['Jakarta Selatan', 'Jakarta Utara', 'Jakarta Barat', 'Jakarta Timur', 'Jakarta Pusat'],
  'Jawa Barat': ['Bandung', 'Bogor', 'Bekasi', 'Depok', 'Cirebon'],
  'Jawa Tengah': ['Semarang', 'Solo', 'Yogyakarta', 'Magelang'],
  'Jawa Timur': ['Surabaya', 'Malang', 'Sidoarjo', 'Madiun'],
  'Banten': ['Tangerang', 'Serang', 'Cilegon'],
  'Bali': ['Denpasar', 'Badung', 'Gianyar'],
}

export const MEMBERSHIP_STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'expired', label: 'Expired' },
]

export const MEMBERSHIP_LEVEL_OPTIONS = [
  'Basic Member',
  'Silver Member',
  'Gold Member',
  'Platinum Member',
]

// Dummy data for list (Indonesian standard)
export const dummyCustomers: CustomerV2[] = [
  {
    id: '1',
    fullName: 'Budi Santoso',
    phoneNumber: '+62 812-3456-7890',
    membershipType: 'platinum',
    xpBalance: 45200,
    status: 'active',
    cardStatus: 'linked',
    avatarInitials: 'BS',
  },
  {
    id: '2',
    fullName: 'Siti Aminah',
    phoneNumber: '+62 821-9876-5432',
    membershipType: 'gold',
    xpBalance: 28100,
    status: 'active',
    cardStatus: 'linked',
    avatarInitials: 'SA',
  },
  {
    id: '3',
    fullName: 'Agus Wijaya',
    phoneNumber: '+62 856-1234-5678',
    membershipType: 'silver',
    xpBalance: 12500,
    status: 'expired',
    cardStatus: 'not_linked',
    avatarInitials: 'AW',
  },
  {
    id: '4',
    fullName: 'Dewi Lestari',
    phoneNumber: '+62 878-5555-1234',
    membershipType: 'basic',
    xpBalance: 3400,
    status: 'active',
    cardStatus: 'not_linked',
    avatarInitials: 'DL',
  },
]

// Dummy detail (Indonesian standard)
export const dummyCustomerDetail: CustomerDetailV2 = {
  id: '1',
  fullName: 'Budi Santoso',
  phoneNumber: '+62 812-3456-7890',
  email: 'budi.santoso@email.com',
  membershipType: 'gold',
  xpBalance: 11250,
  status: 'active',
  cardStatus: 'linked',
  avatarInitials: 'BS',
  outlet: 'Cabang Senayan City Mall',
  gender: 'Laki-laki',
  province: 'DKI Jakarta',
  city: 'Jakarta Selatan',
  dateOfBirth: '14-08-1994',
  membershipLevel: 'Gold Member',
  referralCode: '',
  downline: '',
  nfcCardUid: '04A7F2B991',
  creditBalance: 5250000,
  debitBalance: 1125000,
  totalBalance: 4125000,
}

export const dummyTopupHistory: TopupHistoryItem[] = [
  { id: '1', date: '24 Okt 2023', amount: 500000, xpReceived: 5000, paymentMethod: 'BCA VA', admin: 'Siti J.' },
  { id: '2', date: '15 Sep 2023', amount: 250000, xpReceived: 2500, paymentMethod: 'Tunai', admin: 'Bambang R.' },
]

export const dummyMembershipHistory: MembershipHistoryItem[] = [
  { id: '1', date: '01 Jan 2023', membershipTier: 'Gold Member', status: 'ACTIVE', note: 'Perpanjangan Otomatis' },
  { id: '2', date: '01 Jan 2022', membershipTier: 'Silver Member', status: 'EXPIRED', note: 'Upgrade Reguler' },
]
