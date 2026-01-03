import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img
          src={props.image}
          alt=""
        />
        <button>
          Save <Bookmark />
        </button>
      </div>

      <div className="center">
        <h3>{props.name}</h3>
        <h2>senior UI/UX designer</h2>
      </div>

      <div className="bottom">
        <button>Apply now</button>
      </div>
    </div>
  );
}

export default Card