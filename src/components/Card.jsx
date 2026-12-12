import React from 'react'
import {ArrowBigDown, Bookmark, BookmarkOff, Check, DollarSign} from 'lucide-react'

const Card = (prop) => {
  return (
    <div className="card">
                <div className="top">
                        <img src={prop.logo} alt="" />
                        <button>Save <Bookmark size={14} /></button>
                        
                </div>
                <div className="center">
                        <div>
                          <h3>{prop.company} <span>{prop.posted}</span></h3>
                          <h2>{prop.designation}</h2>
                        </div>
                        <div className='tags'>
                          <h4>{prop.jobtype}</h4>
                          <h4>{prop.experience}</h4>
                        </div>
                </div>
    
                <div className="bottom">
                        <div>
                          <h3><DollarSign size={14} fontWeight={10}/>{prop.salary}/hr</h3>
                          <p>{prop.location}</p>
                        </div>
                        <button>Apply Now</button>
                </div>
          </div>
  )
}

export default Card
