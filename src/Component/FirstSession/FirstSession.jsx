import React, { useEffect } from 'react'
// import ritesh from '../FirstSession/image/Ritesh.jpeg'
import ritesh from '../FirstSession/image/Myphoto.jpg'
import { useTypewriter, cursor } from 'react-simple-typewriter';
import './Firstsession.css';

function FirstSession() {

  const [text] = useTypewriter({
    words: ["Web developer", "Java Developer", "Reactjs Developer"],
    loop: {},
    typeSpeed: 100,
    deleteSpeed: 40,

  })
  return (
    <div className='d-flex session' style={{
      flex: "1", height: "100vh",
      // background: "#ffe259",
      // background: "  -webkit-linear-gradient(to left, #ffa751, #ffe259)",
      // background: "linear-gradient(to left, #ffa751, #ffe259)"

    }}>

      <div className="row mainDiv" style={{ width: "100%"}}>
        <div className="col-lg-6 col-sm-12 border border-2 border-danger imagecol">
          <div className="image">
            <img src={ritesh} className="img-thumbnail" alt="..." style={{ width: "100%", height: "100%" }}></img>
          </div>
        </div>
        <div className="col-lg-6 col-sm-12 border border-2 border-danger d-flex flex-column justify-content-center align-items-center secondcol">
          <div className="text d-flex flex-column justify-content-center align-items-center">
            {/* <h1 style={{ color: "#2D2D2D" }} className=' fw-bold'>Welcome to Portfolio Website</h1> */}
            <h3 style={{ color: "#2D2D2D" }} className=' fw-bold'>Welcome to Portfolio Website</h3>
            {/* <h4 style={{ color: "#2D2D2D" }} className='element text-center'>My name is <span className='fw-bold' style={{ color: "#D72638" }}>Ritesh Dafale </span> I'm <span className=' fw-bold' style={{ color: "#D72638" }}>Java Developer</span></h4> */}
            <h6 style={{ color: "#2D2D2D" }} className='element text-center'>My name is <span className='fw-bold' style={{ color: "#D72638" }}>Ritesh Dafale </span> I'm <span className=' fw-bold' style={{ color: "#D72638" }}>Java Developer</span></h6>
            <div className="para fs-6 mt-2" style={{ color: "#3B3B3B" }}>
              <p>👋 Hi, I’m <span className='fw-bolder'>Ritesh Dafale</span>. I completed my MCA in 2024 and I work as a Full Stack Java Developer with a strong passion for web development. 💻    My expertise includes working with technologies like Java, Spring, Spring MVC, React, Bootstrap, and Tailwind CSS.🚀 I enjoy building responsive, user-friendly, and scalable web applications  .If you're looking to build a website, need help with freelancing work, or are interested in collaborating on a project, feel free to reach out!📬 You can contact me via email or simply fill out the contact form — I’d be happy to connect!</p>
            </div>
            <div className="container-fluid ">
              <div className="socialIcon d-flex flex-row   justify-content-center align-item-center p-2">
                <div className="github">
                  <i class="fa-brands fa-github " style={{fontSize: "32px",color:"black"}}></i>
                </div>
                <div className="linkedin">
                  <i class="fa-brands fa-linkedin" style={{fontSize: "32px",color:"black"}}></i>
                </div>
                <div className="gmail">
                  <i class="fa-solid fa-envelope" style={{fontSize: "32px",color:"black"}}></i>
                </div>
                <div className="whatsapp">
                  <i class="fa-brands fa-whatsapp" style={{fontSize: "32px",color:"black"}}></i>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  )
}

export default FirstSession
