import Carousel from "../components/UI/Carousel"
import ClientCarousel from "../components/UI/ClientCarousel"
import { Industry } from "../components/UI/Industry"
import SpentaGroupGrid from "../components/UI/SpentaGroupGrid"
import Why from "../components/UI/Why"
import { Contact } from "./Contact"
import { Services } from "./Services"

export const Home = () =>{
    return     <>
        <Carousel/>
        <SpentaGroupGrid/>
        <Why/>    
        <Services/>
        <Industry/>
        <ClientCarousel/>
        <Contact/>
  </>
}