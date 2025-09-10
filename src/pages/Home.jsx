import Carousel from "../components/UI/Carousel"
import ClientCarousel from "../components/UI/ClientCarousel"
import { Hero } from "../components/UI/Hero"
import { Industry } from "../components/UI/Industry"
import SpentaGroupGrid from "../components/UI/SpentaGroupGrid"
import { Contact } from "./Contact"
import { Services } from "./Services"
import { Why } from '../components/UI/Why'; // ✅ Correct

export const Home = () =>{
    return     <>
        <Hero/>
        <Services/>
        <Why/>    
        {/* <Carousel/> */}
        <SpentaGroupGrid/>
        <Industry/>
        <ClientCarousel/>
        <Contact/>
  </>
}