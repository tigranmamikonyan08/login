import { forwardRef } from 'react'
import './Input.css'

type InputProps = {
  type: string
  label: string
  inputId: string
  inputValue: string
  error: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Input = forwardRef<HTMLInputElement, InputProps>(({type, label, inputId, inputValue, error, onChange}: InputProps,ref) => {  
  return (
    <div className='inputWrapper'>
      <label htmlFor={inputId}>{label}</label>
      <input className={error && 'wrongValue'} ref={ref} type={type} id={inputId} value={inputValue} onChange={onChange} />
      {error && <p className='errorMessage'>{error === 'error' ? '' : error}</p>}
    </div>
  )
})

export default Input