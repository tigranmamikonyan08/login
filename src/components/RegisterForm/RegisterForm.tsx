import FormFields from "./FormFields"
import FormFooter from "./FormFooter"
import FormHeader from "./FormHeader"

const RegisterForm = () =>{
  return (
    <div className="regiserForm">
      <FormHeader
        heading = {'Create an account'}
        paragraph = {'Access your tasks, notes, and projects anytime, anywhere - and keep everything   flowing in one place.'}
      />
      <FormFields />
      <FormFooter />
    </div>
  )
}

export default RegisterForm