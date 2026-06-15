import './App.css';
import Navbar from './Components/Navbar';
//import Pizza from "./components/Pizza";
//import Cart from './Components/Cart';
import Home from './Components/Home';
// import Register from './Components/Register';
// import Login from './Components/Login';
import Footer  from './Components/Footer';



function App() {

  return (
    <>

<div className="d-flex flex-column min-vh-100">
      <Navbar />
       <Home /> 
       {/* <Register/>
       <Login/>  */}
      {/* <Cart/>       */}
      {/* <Pizza /> */}
      <Footer />



    </div>
    </>
  )
}

export default App
