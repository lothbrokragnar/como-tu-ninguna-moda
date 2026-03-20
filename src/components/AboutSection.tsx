import { motion } from "framer-motion";
import aboutImg from "@/assets/about-hands.jpg";

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(4px)", x: -20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 relative"
          >
            <div className="relative">
              <img
                src={aboutImg}
                alt="Manos trabajando en máquina de coser vintage en el taller"
                className="w-full aspect-[3/4] object-cover rounded-xl shadow-md"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-xl -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-accent" />
              <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground font-medium">
                Sobre nosotros
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-8 leading-tight" style={{ textWrap: "balance" }}>
              Cada puntada cuenta una historia
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p style={{ textWrap: "pretty" }}>
                En <strong className="text-foreground font-medium">Como Tú Ninguna</strong> creemos que la ropa es una extensión de tu personalidad. No se trata solo de coser o cortar — se trata de entender quién eres y traducirlo en cada prenda.
              </p>
              <p style={{ textWrap: "pretty" }}>
                Nuestro taller combina técnicas tradicionales de sastrería con una visión contemporánea del diseño. Desde un simple arreglo hasta la creación completa de un vestuario, cada proyecto recibe la misma atención al detalle.
              </p>
              <p style={{ textWrap: "pretty" }}>
                Trabajamos con materiales de calidad y plazos realistas porque entendemos que lo bueno toma su tiempo.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { number: "8+", label: "Años de experiencia" },
                { number: "1.2k", label: "Prendas transformadas" },
                { number: "100%", label: "Trabajo artesanal" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="text-3xl lg:text-4xl font-serif font-semibold text-foreground tabular-nums">{stat.number}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
