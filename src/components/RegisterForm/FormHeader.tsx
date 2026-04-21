import './RegisterForm.css'

type FormHeaderProps = {
  heading: string
  paragraph: string
}

const FormHeader = ({heading, paragraph}:FormHeaderProps) => {
  return (
    <div className='formHeader'>
      <h1>{heading}</h1>
      <p>{paragraph}</p>
    </div>
  )
}

export default FormHeader