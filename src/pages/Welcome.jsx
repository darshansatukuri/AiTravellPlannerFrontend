


const Welcome = () => {
  return (
    <div className="welcome-container color-change-5x">
        <nav className="welcome-nav ">
            <img src="https://res.cloudinary.com/dmesipub7/image/upload/v1781966235/images_xxbtyf.jpg" alt="Logo" className="logo" />
            <div className="login-register-links">
            <a href="/login" className="login-link">Login</a>
            <a href="/register" className="register-link">Register</a>
            </div>

        </nav>

        <div className="welcome-content ">
             <h1 className="tracking-in-expand">Welcome to AI Travel Planner</h1>
             <br/>
      <p className="text-focus-in ">Plan your perfect trip with the help of AI</p>
      <br/>
      <p className="text-focus-in">Get personalized recommendations for destinations, activities, and packing lists based on your preferences.</p>
      <br/>
      <p className="text-focus-in">Start planning your next adventure today</p>
      <br/>
      <a href="https://drive.google.com/file/d/1EbnIZnQquEI5DQuBJezwslKDjJ8nXKaz/view?usp=drivesdk" target="_blank"><button className="before-Register-btn">Before Register Check User Manual</button></a>
      <br/>
      <a href="/register" className="get-started-btn roll-in-left">Get Started</a>
      </div>
     <div className="images-container bounce-in-top">
      <div className="image-background-container">
        <img src ="https://res.cloudinary.com/dmesipub7/image/upload/v1782016348/image-16_hki6gm.jpg" alt="image" className="welcome-Image"/>
       
      </div>

<div className="image-background-container">
        <img src ="https://res.cloudinary.com/dmesipub7/image/upload/v1782041577/ChatGPT-Image-Jun-20-2026-11_42_49-AM-850x567_mc1yad.jpg" alt="image" className="welcome-Image"/>
       
      </div>

<div className="image-background-container">
        <img src ="https://res.cloudinary.com/dmesipub7/image/upload/v1782054629/AI-in-personalised-travel_js6tgx.jpg" alt="image" className="welcome-Image"/>
       
      </div>

     </div>
   
      
     </div>
  );
};

export default Welcome