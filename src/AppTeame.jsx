import React,{useState,useEffect,useRef} from "react";



function AppTheme(){

    const [darkTheme, setDarkTheme] = useState(false);

    const togleTheme = () => {
        setDarkTheme(prev => !prev)
    }

    const divStyle={
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: darkTheme ? "#121212" : "#ffffff",
        transition: "0.5s ease",
    }
    const buttonStyle ={
        height:"60px",
        width:"150px",
        borderRadius:"20px",
        boxShadow:"1px 1px 10px ",
        fontFamily:" Arial, Helvetica, sans-serif",
        fontWeight:"bold",
        backgroundColor: darkTheme ? "#ffffff" : "#121212",
        color: darkTheme ? "#121212" : "#ffffff",
        transition: "0.5s ease",
    }

    return(
        <div style={divStyle}>
            <button onClick={togleTheme} style={buttonStyle}>Switch Theme</button>
        </div>
    );
}


export default AppTheme