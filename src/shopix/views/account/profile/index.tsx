// Component Imports
import PersonalInformationForm from '@/shopix/views/account/profile/personal-information-form'
import AddressForm from '@/shopix/views/account/profile/address-form'
import ChangePasswordForm from '@/shopix/views/account/profile/change-password-form'

const ProfileView = () => {
  return (
    <div className='space-y-3.5'>
      <PersonalInformationForm />
      <AddressForm />
      <ChangePasswordForm />
    </div>
  )
}

export { ProfileView }
export default ProfileView
