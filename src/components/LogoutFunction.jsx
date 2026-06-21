import Popup from 'reactjs-popup'

import { useNavigate } from 'react-router-dom';



const LogoutFunction = () => {
  const navigate = useNavigate();

  return (
 <div>
   <Popup
     modal
     trigger={
       <button type="button" className="logout-btn">
        Logout
       </button>
     }
   >
     {close => (
       <div className="total-popup-container">
       <div className="popup-container">
         <div >
           <p>Are you sure you want to logout?</p>
         </div >
         <div className="NoAndLogoutConform">
         <button type="button" className="No-button" onClick={() => close()}>
           No
         </button>
         <button className="logout-btn" onClick={() => { localStorage.removeItem('token'),localStorage.removeItem('selectedTripId'); navigate('/login'); }}>
          Confirm Logout
        </button> 
        </div>
       </div>
       </div>
     )}
   </Popup>
 </div>
)}
export default LogoutFunction