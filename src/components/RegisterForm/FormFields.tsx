import { useEffect, useRef, useState } from "react"
import Button from "../UI/Button/Button"
import Input from "../UI/Input/Input"
import { useNavigate } from "react-router-dom"
import users from "../../data/users"

const FormFields = () =>{
  const emailRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState({
    email: '',
    password: '',
  })

  useEffect(()=>{
    emailRef.current?.focus()
  },[])

  const handelSubmit = (e:React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault()

    const newErrors = {
      email: '',
      password: ''
    }

    if (!email.includes('@')) {
      newErrors.email = 'Invalid email'
    }

    if (password.trim() === '') {
      newErrors.password = 'Password is required'
    }

    setError(newErrors)
    
    if (!newErrors.email && !newErrors.password) {
      const user = users.find((user)=>{
        return(
          user.email === email && user.password === password
        )
      })
      if (user) {
        navigate('/user', {
        state: {email}
        })
      }else{
        setError(
          {
            email: 'error',
            password: 'Invalid email or password'
          }
        )
      }
      
    }
  }

  return (
    <form onSubmit={handelSubmit}>
      <Input error={error.email} onChange={(e)=> {setEmail(e.target.value); setError({...error,email:''})}} inputValue={email} ref ={emailRef} type = "text" label = "Your email" inputId = {Math.random().toString()}/>
      <Input error={error.password} onChange={(e)=> {setPassword(e.target.value); setError({...error,password:''})}} inputValue={password} type = "password" label = "Password" inputId = {Math.random().toString()}/>
      <Button btnTxt = "Get Started"/>
    </form>
  )
}

export default FormFields