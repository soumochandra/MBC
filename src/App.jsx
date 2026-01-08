import './App.css';
import Header from './MyComponents/Header';
import Footer from './MyComponents/Footer';
import Crptcard from './MyComponents/Crptcard';
import BookingForm from './MyComponents/BookingForm.js';
import CarpetCleaning from './MyComponents/CarpetCleaning.jsx';
import SofaCleaning from './MyComponents/SofaCleaning.jsx';

function App() {
  return (
    <>
      <Header />
      <Crptcard />
      <BookingForm />
      <CarpetCleaning />
      <SofaCleaning />
      
      <Footer />
    </>
  );
}

export default App;
