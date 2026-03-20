import { motion } from "framer-motion";
import { Scissors, Ruler, Palette, Sparkles } from "lucide-react";
import serviceImg from "@/assets/service-tailoring.jpg";

const services = [
  {
    icon: Scissors,
    title: "Costura",
    description: "Reparaciones, ajustes y arreglos con terminaciones impecables que devuelven vida a tus prendas favoritas.",
  },
  {
    icon: Ruler,
    title: "Sastrería",
    description: "Confección a medida y ajustes de sastrería para que cada prenda se adapte perfectamente a tu cuerpo.",
  },
  {
    icon: Palette,
    title: "Diseño de Vestuario",
    description: "Creamos piezas originales desde cero, diseñadas especialmente para ti, tu evento o tu proyecto creativo.",
  },
  {
    icon: Sparkles,
    title: "Intervención de Prendas",
    description: "Transformamos ropa existente en algo completamente nuevo. Bordados, parches, reconstrucciones y más.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: header + image */}
          <div>
            <motion.div
              initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-accent" />
                <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground font-medium">
                  Servicios
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-tight" style={{ textWrap: "balance" }}>
                Lo que hacemos por ti
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={serviceImg}
                alt="Vestido confeccionado a medida en maniquí dentro del taller"
                className="w-full h-[340px] object-cover rounded-xl shadow-sm"
              />
            </motion.div>
          </div>

          {/* Right: service cards */}
          <div className="space-y-5">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-background rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1.5 font-serif">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-[0.95rem]" style={{ textWrap: "pretty" }}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
