import { Booking } from "@/components/Booking";
import { AllServices } from "@/components/AllServices";
import { Footer } from "@/components/Footer";
import { Fumigation } from "@/components/Fumigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LastLook } from "@/components/LastLook";
import { Rooms } from "@/components/Rooms";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";
import { Suds } from "@/components/Suds";
import { Team } from "@/components/Team";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Team />
        <Suds />
        <Rooms />
        <Services />
        <Fumigation />
        <AllServices />
        <LastLook />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
