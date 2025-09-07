import namaskar from "../Assets/namaskar-removebg.png"
import Arrow from "../Assets/Arrow.png"
import { useNavigate } from "react-router";




const Home = () => {
    const navigate = useNavigate();

    return (
        <div style={{height:"100vh", width:"100vw", display:"flex",flexDirection:"column" ,justifyContent:"center", alignItems:"center", backgroundColor:"#f76c2bff", color:"green", textAlign:"center", gap:"20px", padding:"20px",fontSize:"90px", fontWeight:"bold"  }}>

            <div style={{display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"center", gap:"20px", marginBottom:"20px"}}>
                <img src={namaskar} alt="Namaskar" style={{width:"150px", height:"150px", marginRight:"10px"}} />
                Please Welcome Our Movies World
                <img src={namaskar} alt="Namaskar" style={{width:"150px", height:"150px", marginRight:"10px"}} />
            </div>

            <h1 style={{color:"maroon", fontSize:"100px", marginTop:"-30px"}}>
                Welcome to our CinemaElk
            </h1>

            <h1 style={{color:"teal", fontSize:"60px", marginTop:"-30px"}}>
                Your ultimate destination for movie enthusiasts!
            </h1>

            <h2 style={{color:"aqua", fontSize:"30px"}}>
                Sign in here get started our movies shows by booking.
            </h2>

            <div style={{display:"flex", flexDirection:"row", alignItems:"center", justifyItems:"center", gap:"20px", marginTop:"-20px"}}>
            <p style={{color:"indigo", fontSize:"50px"}}><i>Signin for Click Me</i> </p>  
            <img onClick={() => navigate("/signin")} src={Arrow} alt="Arrow" style={{width:"300px", height:"150px", marginLeft:"10px", marginTop:"10px",cursor:"pointer"}} />
            </div>

        </div>
    );
}

export default Home;