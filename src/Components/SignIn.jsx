import { Row,Col, Card } from "react-bootstrap";
import cinemaelkLogo from "../assets/CinemaElk-removebg.png";
import Text from "../assets/Text-removebg.png";
import { useNavigate } from "react-router";
import { useState } from "react";
const SignIn=({setUserData}) => {
    const navigate=useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");

    return(
        <div style={{height:"100vh", width:"100vw", backgroundColor:"#f76c2bff", marginTop:0, padding:0}}>
            <Row style={{display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", padding:"5px"}}>
            <Col>
                <img src={cinemaelkLogo} alt="Cinema Elk Logo" style={{ width:"950px",marginTop:"100px",marginRight:"10px"}} />
            </Col>

            <Col>
                <img src={Text} alt="Text Logo" style={{ width:"500px",marginLeft:"150px"}} />
                <div style={{display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"center", gap:"20px",marginBottom:"20px",marginRight:"40px"}}>
                    <input onChange={(e) => setUsername(e.currentTarget.value)} type="text" placeholder="Enter Username" style={{width:"250px", height:"60px", borderRadius:"5px", border:"none", marginTop:"20px", paddingLeft:"10px",fontSize:"16px"}} />
                    <input onChange={(e) => setPassword(e.currentTarget.value)} type="password" placeholder="Enter Password" style={{width:"250px", height:"60px", borderRadius:"5px", border:"none", marginTop:"20px", paddingLeft:"10px",fontSize:"16px"}} />
                </div>
                    <input onChange={(e) => setFullName(e.currentTarget.value)} type="text" placeholder="Enter Full Name" style={{width:"590px", height:"60px", borderRadius:"5px", border:"none", marginTop:"20px",marginBottom:"10px",marginLeft:"180px",paddingLeft:"10px",fontSize:"16px"}} />
                
                <button onClick={() => localStorage.setItem("userData", JSON.stringify({username,password, fullName}))} style={{width:"600px", height:"60px",backgroundColor:"#f76c2bff", color:"#beb7b7ff", fontSize:"20px", marginTop:"20px",marginLeft:"180px", cursor:"pointer",border:"3px solid white"}}>Login Now</button>
                <div style={{color:"white", fontSize:"20px", marginTop:"20px", textAlign:"center"}}>
                <p>Already a member?,<a href="#" style={{color:"white", textDecoration:"underline"}} onClick={()=>navigate('/login')}>Click here</a></p>
                </div>
            </Col>
            </Row>
        </div>
    )
}

export default SignIn;