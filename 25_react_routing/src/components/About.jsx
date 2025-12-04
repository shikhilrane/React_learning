import { Outlet, useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/dashboard')
  }
  return (
    <div>
      <div>About Page</div>
      <Outlet />
      <button onClick={handleClick}>Move to  Dashboard</button>
    </div>
  )
}

export default About