import { Link, useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="empty">
      <h1 className="big-404">404</h1>
      <h2>This one wandered off the wall</h2>
      <p>The page you are looking for does not exist.</p>
      <div className="row center">
        <Link to="/" className="btn">Go to Home</Link>
        <button className="btn-outline" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    </div>
  )
}

export default NotFound
