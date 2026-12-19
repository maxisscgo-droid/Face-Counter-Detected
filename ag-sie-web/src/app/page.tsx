import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ComoFunciona from "@/components/ComoFunciona";
import Diferenciador from "@/components/Diferenciador";
import Simulador from "@/components/Simulador";
import Modulos from "@/components/Modulos";
import Proceso from "@/components/Proceso";
import Prueba from "@/components/Prueba";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ProbarModal from "@/components/ProbarModal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ComoFunciona />
        <Diferenciador />
        <Simulador />
        <Modulos />
        <Proceso />
        <Prueba />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ProbarModal />
    </>
  );
}
