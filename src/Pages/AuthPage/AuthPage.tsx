import './AuthPage.css'
import LeftPanel from '../../components/LeftPanel/LeftPanel'
import RegisterForm from '../../components/RegisterForm/RegisterForm'

const AuthPage = () => {
  return (
    <div className='parent'>
      <LeftPanel txt1={'You can easily'} txt2={'Get access your personal hub for clarity and productivity'} />
      <RegisterForm />
    </div>
  )
}

export default AuthPage