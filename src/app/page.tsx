import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LastLook } from "@/components/LastLook";
import { Rooms } from "@/components/Rooms";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";
import { Suds } from "@/components/Suds";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Suds />
        <Rooms />
        <Services />
        <LastLook />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
