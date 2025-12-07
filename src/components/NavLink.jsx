import { Link } from 'react-router-dom'

const NavLink = ({ to, children, ...props }) => {
  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  )
}

export default NavLink