import Image from "next/image";
import Navbar from "@/components/Navbar";
import LandingPage from "@/components/LandingPage";
import RangePage from "@/components/RangePage";
import Products from "@/components/Products";
import Carousel from "@/components/Carousel";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
   <Navbar></Navbar>
   <LandingPage></LandingPage>
   <RangePage></RangePage>
   <Products></Products>
   <Carousel></Carousel>
   <Gallery></Gallery>
   <Footer></Footer>
   </>
  );
}
