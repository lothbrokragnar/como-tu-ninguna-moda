import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensaje enviado",
      description: "Te responderemos a la brevedad. ¡Gracias!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, filter: "blur(4px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-accent" />
            <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground font-medium">
              Contacto
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-foreground leading-tight" style={{ textWrap: "balance" }}>
            Hablemos de tu proyecto
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nombre</label>
                <Input
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background border-border/60 focus-visible:ring-accent h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border/60 focus-visible:ring-accent h-12"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Cuéntanos tu idea</label>
              <Textarea
                placeholder="Describe lo que necesitas: arreglos, diseño nuevo, transformación..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-background border-border/60 focus-visible:ring-accent min-h-[140px] resize-none"
                required
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 active:scale-[0.97] transition-all px-8 py-6 text-base"
            >
              <Send className="mr-2 h-4 w-4" />
              Enviar mensaje
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, filter: "blur(4px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <p className="text-lg text-muted-foreground leading-relaxed" style={{ textWrap: "pretty" }}>
              ¿Tienes una prenda que quieres transformar? ¿Necesitas un diseño desde cero? Escríbenos y conversemos sobre cómo hacer realidad tu idea.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Ubicación", value: "Santiago, Chile" },
                { icon: Phone, label: "Teléfono", value: "+56 9 1234 5678" },
                { icon: Clock, label: "Horario", value: "Lunes a viernes, 10:00 - 19:00" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="text-foreground font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
