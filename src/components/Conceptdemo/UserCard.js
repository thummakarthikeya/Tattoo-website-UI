import React from 'react'

const cardStyle = {
        background: "#f0f0f0",
        padding: "15px",
        borderRadius: "10px",
        maxWidth: "300px"
    };


const UserCard = ({name, role}) => {
  return (
    <div style={cardStyle}>
        <h2>{name}</h2>
        <p>{role}</p>
      UserCard
    </div>
  )
}

export default UserCard
