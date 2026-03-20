import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Scissors } from "lucide-react";
import heroImg from "@/assets/hero-sewing.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-accent" />
              <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground font-medium">
                Taller de vestuario
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-foreground mb-8"
              style={{ textWrap: "balance" }}
            >
              Como Tú
              <br />
              <span className="italic font-normal text-accent">Ninguna</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl text-muted-foreground max-w-lg mb-12 leading-relaxed"
              style={{ textWrap: "pretty" }}
            >
              Transformamos tu ropa en piezas únicas. Costura, sastrería, diseño de vestuario e intervención de prendas con dedicación artesanal.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.97] transition-all px-8 py-6 text-base">
                <Scissors className="mr-2 h-4 w-4" />
                Agenda tu cita
              </Button>
              <Button variant="outline" size="lg" className="active:scale-[0.97] transition-all px-8 py-6 text-base border-foreground/20">
                Ver servicios
              </Button>
            </motion.div>
          </div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="relative">
              <img
                src={heroImg}
                alt="Herramientas de costura artesanal: tijeras doradas, cinta métrica, hilos y telas sobre lino"
                className="w-full h-[560px] object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-accent/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-accent/15 rounded-xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
