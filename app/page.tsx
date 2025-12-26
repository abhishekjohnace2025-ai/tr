import Image from "next/image";
import Vision from "./components/Vision";
import Hero from "./components/Hero";
import HomePage from "./_home/page";
import Header from "./components/Header";


export default function Home() {
 const name ="My name is john";
  return (
    <div className="grid  justify-center items-center">
   <Header/>
    <HomePage/>
    </div>
  );
}
