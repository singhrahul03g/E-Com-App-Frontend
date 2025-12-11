import './style.css'
import ReactDOM from 'react-dom'
import { BsCheckCircleFill } from "react-icons/bs";

const StripeCard = () =>{
    return(
       ReactDOM.createPortal(<div className='stripeModal'>
        <h2>Purchase Successful</h2>

<BsCheckCircleFill />
       </div>,
        document.getElementById("modal-root")
       )
    )
}

export default StripeCard;

