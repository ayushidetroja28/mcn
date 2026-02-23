import React from 'react'
import  Alert from 'react-bootstrap/Alert'

const AlertComponent = ({children,variant}) => {
  return (
    <Alert key={variant} variant={variant}>
        {children}
    </Alert>
    
  )
}

export default AlertComponent