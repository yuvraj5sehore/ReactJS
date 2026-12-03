import React from 'react'

function Card({username, btnText}) {
    console.log(username);
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="https://images.pexels.com/photos/35434882/pexels-photo-35434882.jpeg"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{username}</h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">{btnText}</button>
          </div>
        </div>
      </div>
  )
}

export default Card