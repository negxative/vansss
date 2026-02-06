import happyImage from './assets/happy.png'
import sadImage from './assets/sad.png'
import earthImage from './assets/earth.png'
import './Reasons.css'

function Reasons() {
  return (
    <div className="reasons-container">
      <div className="reasons-content">
        <h1 className="reasons-title">Why should we hangout on 14th</h1>
        
        <ul className="reasons-list">
          <li className="reason-item">
            <span>I will be very happy if you come</span>
            <img src={happyImage} alt="Happy cat" className="reason-image happy-img" />
          </li>
          <li className="reason-item">
            <span>We can have good food, chai and snacks</span>
          </li>
          <li className="reason-item">
            <span>We can go for midnight ride on my bike</span>
          </li>
          <li className="reason-item">
            <span>I'll make u try tres leches</span>
          </li>
        </ul>

        <h2 className="reasons-title secondary">What will happen if we don't hangout</h2>
        
        <ul className="reasons-list sad-list">
          <li className="reason-item">
            <span>It will make me very sad</span>
            <img src={sadImage} alt="Sad cat" className="reason-image sad-img" />
          </li>
          <li className="reason-item">
            <span>The world if we don't hangout</span>
            <img src={earthImage} alt="Earth on fire" className="reason-image earth-img" />
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Reasons
