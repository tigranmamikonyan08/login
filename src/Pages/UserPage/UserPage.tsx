import { useLocation } from "react-router-dom"

const UserPage = () =>{
  const location = useLocation()
  return (
    <p>Hello {location.state.email}</p>
  )
}

export default UserPage