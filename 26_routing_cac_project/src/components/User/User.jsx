import React from 'react'

import { useParams } from 'react-router-dom'

function User() {
  const { userid } = useParams()   // <-- get userid from URL

  return (
    <div>User : {userid}</div>     // <-- display userid
  )
}

export default User