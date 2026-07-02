import'./App.css'
import myimg1 from './assets/congrats-card-bg.png'
import myimg2 from './assets/congrats-card-profile-img.png'
import myimg3 from './assets/congrats-card-watch-img.png'
function App(){
  return(
    <div className='main-container'>
      <h1 className='heading'>Congratulations</h1>
      <div className="sub-container">
      
    <img src={myimg2} alt="#"/>
    <p> kiran V</p>
    <span>vishnu institute of computer Education and Technology,<br />
    bheemavaram</span>
    <img src={myimg3} alt="#"/>
    
      </div>
    </div>



  );
}
export default App;