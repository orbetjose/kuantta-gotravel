import "aos/dist/aos.css";
import { MoveRightIcon } from "lucide-react";
import AosInitializer from "./aos-initializer";

const bullets = [
  {
    image: "/assets/images/ico-ventas.png",
    imageAlt: "Icono ventas diarias",
    title: "Ventas diarias",
    badge: "100% de ventas centalizadas",
    description:
      "Registra y centraliza cada venta en tiempo real. Todos los asesores, todos los servicios, en un solo lugar.",
  },
  {
    image: "/assets/images/ico-facturacion.png",
    imageAlt: "Icono facturacion",
    title: "Facturación lista",
    badge: "Factura en minutos",
    description:
      "Convierte ventas en facturas con un clic. Sin reprocesos, sin errores, sin retrasos.",
  },
  {
    image: "/assets/images/ico-cartera.png",
    imageAlt: "Icono control de cartera",
    title: "Control de cartera",
    badge: "0 cuentas perdidas",
    description:
      "Conoce exactamente cuánto te deben, quién te tebe y cuándo vence, Cero sorpresas al cierre del mes.",
  },
  {
    image: "/assets/images/ico-indicadores.png",
    imageAlt: "Icono indicadores en tiempo real",
    title: "Indicadores en tiempo real",
    badge: "Decisiones con datos",
    description:
      "Dashboards con ventas por asesor, por servicio, ingresos y márgenes. Toma decisiones con datos, no con intuición.",
  },
];

const benefits = [
  {
    title: "100% en la nube",
    image: "/assets/images/ico-nube.png",
    description:
      "Accede desde cualquier dispositivo, en cualquier momento. Sin instalaciones ni servidores.",
  },
  {
    title: "0 caos operativo",
    image: "/assets/images/ico-operacion.png",
    description:
      "Una sola plataforma reemplaza Excel, WhatsApp y sistemas desconectados.",
  },
  {
    title: "Disponibilidad 24/7",
    image: "/assets/images/ico-disponibilidad.png",
    description:
      "Tu agencia no para. Kuantta siempre disponible cuando lo necesitas.",
  },
  {
    title: "Una sola plataforma",
    image: "/assets/images/ico-kuantta.png",
    description:
      "Ventas, cartera, facturación e indicadores integrados, todo conectado.",
  },
];

export default function Home() {
  return (
    <>
      <AosInitializer />
      <main>
        <section className="bg-body bg-center bg-cover ">
          <div className="mx-auto flex md:flex-row flex-col h-[70vh] max-w-6xl 3xl:max-w-8xl items-center justify-center md:justify-start gap-8 md:gap-16 px-6 lg:px-8 md:h-[90vh] 3xl:h-[80vh] relative">
            <div className="flex md:w-2/5 flex-col justify-center gap-8 md:pt-14">
              <div className="flex flex-col justify-center gap-4 font-inter">
                <h1 className="text-[clamp(1.8rem,3.6vw,2.5rem)] leading-tight tracking-tight text-white font-bold">
                  ¿Cuánto vendiste hoy?
                </h1>
                <h2 className="text-[clamp(1.8rem,3.6vw,2.5rem)] leading-tight tracking-tight text-white font-bold">
                  ¿Cuánto te deben?
                </h2>
                <h2 className="text-[clamp(1.8rem,3.6vw,2.5rem)] leading-tight tracking-tight text-white font-bold">
                  ¿Cuánto facturaste?
                </h2>
              </div>

              <p className="text-white md:text- font-inter">
                Kuantta centraliza ventas, cartera y facturación de tu agencia
                en una sola plataforma.
              </p>
              <div className="flex gap-4 font-inter font-bold">
                <div className="rounded-xl bg-third-blue px-3 py-1.5 flex gap-4 transition-all duration-300 cursor-pointer">
                  <a href="/login" className=" text-white transition ">
                    Solicitar demo
                  </a>
                  <MoveRightIcon className="text-white" />
                </div>

                <a
                  href=""
                  className="rounded-xl px-3 py-1.5 border border-secondary-blue text-white"
                >
                  Ver como funciona
                </a>
              </div>
            </div>
            <img
              className="absolute right-0 md:max-h-110 3xl:max-h-120 bottom-10 md:block hidden"
              src="/assets/images/kuantta.png"
              alt="Kuantta logo"
            />
            <img
              className="absolute right-0 md:max-h-110 3xl:max-h-120 bottom-0 z-1 md:block hidden"
              src="/assets/images/resource-hero.webp"
              alt="Persona usando kuantta en portatil"
            />
          </div>
        </section>
        <section className="bg-white px-6 py-16 font-inter lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold text-fourth-blue md:text-2xl">
                La mayoría de agencias operan así
              </h2>
              <p className="mt-2 text-sm text-third-gray md:text-base">
                El caos que frena tu agencia cada día.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <article
                data-aos="fade-up"
                data-aos-delay="0"
                className="rounded-xl bg-fourth-gray p-6 shadow-xl font-inter"
              >
                <img
                  src="/assets/images/ico-excel.png"
                  className="mb-6 h-16 mx-auto"
                />
                <h3 className="mb-2 font-bold text-fourth-blue">
                  Excel y hojas de cálculo
                </h3>
                <p className="text-sm text-third-gray">
                  Ventas registradas en múltiples archivos sin conexión entre
                  sí. Errores manuales, versiones desactualizadas y pérdida de
                  información.
                </p>
              </article>

              <article
                data-aos="fade-up"
                data-aos-delay="200"
                className="rounded-xl bg-fourth-gray p-6 shadow-xl font-inter"
              >
                <img
                  src="/assets/images/ico-wsp.png"
                  className="mb-6 h-14 mx-auto"
                />
                <h3 className="mb-2 font-bold text-fourth-blue">
                  WhatsApp y mensajes
                </h3>
                <p className="text-sm text-third-gray">
                  Confirmaciones de ventas por chat, sin trazabilidad. Imposible
                  saber qué se vendió, a quién y cuánto se cobró.
                </p>
              </article>

              <article
                data-aos="fade-up"
                data-aos-delay="400"
                className="rounded-xl bg-fourth-gray p-6 shadow-xl font-inter"
              >
                <img
                  src="/assets/images/ico-sistemas.png"
                  className="mb-6 h-16 mx-auto"
                />
                <h3 className="mb-2 font-bold text-fourth-blue">
                  Sistemas separados
                </h3>
                <p className="text-sm text-third-gray">
                  Un sistema para reservas, otro para facturación, otro para
                  cartera. Reprocesos constantes y retrasos en el cierre del
                  mes.
                </p>
              </article>
            </div>

            <div className="mt-14 text-center">
              <a
                href="/login"
                className="inline-block rounded-full bg-fifth-blue px-6 py-3 font-bold text-white shadow-xl transition hover:brightness-95"
              >
                Existe una mejor forma
              </a>
            </div>
          </div>
        </section>
        <section className="features relative bg-features bg-center bg-cover overflow-hidden">
          <div className="mx-auto flex md:flex-row flex-col py-12 md:py-0 max-w-6xl 3xl:max-w-8xl items-center md:justify-end gap-8 md:gap-16 px-6 lg:px-8 md:h-[90vh] 3xl:h-[70vh] relative">
            <div className="flex md:w-1/2 flex-col justify-center items-end gap-2 md:pt- font-inter text-white">
              <h3 className="font-bold text-2xl">
                Kuantta: el puente entre tu operación y tu facturación
              </h3>
              <p className="text-sm">
                No es un sistema de reservas. Es el puente entre la operación y
                la facturación de tu agencia.
              </p>
              <div className="mt-2 flex flex-col gap-4" id="bullets">
                {bullets.map((bullet, index) => (
                  <div
                    key={bullet.title}
                    data-aos="fade-left"
                    data-aos-delay={index * 100}
                    className="border border-sixth-blue px-7 py-2 rounded-3xl flex gap-4 items-center"
                  >
                    <img
                      src={bullet.image}
                      className="h-12"
                      alt={bullet.imageAlt}
                    />
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sixth-blue font-bold">
                          {bullet.title}
                        </span>
                        <span className="text-xs font-bold text-third-green">
                          {bullet.badge}
                        </span>
                      </div>
                      <p className="text-sm">{bullet.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <img
            className="absolute md:-left-60 3xl:-left-60 md:max-h-180 3xl:max-h-190 -bottom-10 md:block hidden"
            src="/assets/images/kuantta.png"
            alt="Kuantta logo"
          />
          <img
            className="absolute left-40 3xl:left-60 md:max-h-110 3xl:max-h-140 bottom-0 z-1 md:block hidden"
            src="/assets/images/resource-features.webp"
            alt="Persona usando kuantta en portatil"
          />
        </section>
        <section className="bg-white px-6 py-16 font-inter lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-fourth-blue md:text-2xl">
                Un dashboard diseñado para agencias de viajes
              </h2>
              <p className="mt-2 text-sm text-third-gray md:text-base">
                Todo lo que necesitas ver, en un solo lugar.
              </p>
            </div>

            <div className="relative mx-auto mt-10 max-h-75 max-w-5xl">
              <img
                src="/assets/images/diseño-dashboard.png"
                alt="Diseño dashboard kuantta"
                className="md:h-80 mx-auto"
              />
            </div>

            {/*
          <div className="relative mx-auto mt-10 h-[330px] max-w-5xl md:h-[430px]">
            <div className="absolute left-0 top-[20%] z-0 h-[42%] w-[38%] md:left-[3%] md:w-[36%]">
              
            </div>
            <div className="absolute right-0 top-[20%] z-0 h-[42%] w-[38%] md:right-[3%] md:w-[36%]">
              
            </div>
            <div className="absolute bottom-0 left-1/2 z-10 h-[68%] w-[82%] -translate-x-1/2 md:w-[62%]">
              
            </div>
          </div>
          */}
          </div>
        </section>

        <section className="bg-white px-6 pb-16 font-inter lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold text-fourth-blue md:text-2xl">
                Diseñamos para el control total
              </h2>
              <p className="mt-2 text-sm text-third-gray md:text-base">
                Control total. Potencia sin límites.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <article
                  key={benefit.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="rounded-xl bg-third-blue px-5 py-6 text-center text-white shadow-xl"
                >
                  <div className="mx-auto mb-4 ">
                    <img src={benefit.image} className="h-14 mx-auto" />
                  </div>
                  <h3 className="mb-2 font-bold text-seventh-blue">
                    {benefit.title}
                  </h3>
                  <p className="text-xs">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid w-full overflow-hidden lg:grid-cols-2">
          <div
            className="flex items-center bg-center bg-cover px-6 py-10 text-white md:px-10 lg:px-16 xl:px-24"
            style={{
              backgroundImage: "url('/assets/images/bg-tuagencia.png')",
            }}
          >
            <div className="mx-auto flex w-full max-w-xl flex-col items-start gap-4 font-inter">
              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                <span className="block text-seventh-blue">
                  Tu agencia merece operar
                </span>
                <span className="block">sin caos.</span>
              </h2>
              <p className="text-sm md:text-base">
                Sin tarjeta de crédito. Configuración en minutos.
              </p>
              <a
                href="/login"
                className="inline-flex items-center gap-3 rounded-xl bg-fifth-blue px-4 py-3 font-bold text-white transition hover:brightness-95"
              >
                Solicitar Demo
                <MoveRightIcon aria-hidden="true" size={20} />
              </a>
            </div>
          </div>
          <div className="relative min-h-56 lg:min-h-[320px]">
            <img
              src="/assets/images/img-tuagencia.png"
              alt="Equipo de una agencia trabajando"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </section>
      </main>
      <footer className="bg-eighth-blue px-6 py-12 font-inter text-white lg:px-8">
        <div className="mx-auto grid max-w-6xl 3xl:max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <img
              src="/assets/images/logo_kuantta.png"
              alt="Kuantta"
              className="mb-6 h-20 w-auto object-contain object-left"
            />
            <p className="max-w-sm text-sm">
              Ventas y facturación en un solo lugar para agencias de viajes.
            </p>
          </div>

          <div className="flex flex-col gap-10">
            <nav
              aria-label="Navegación del pie de página"
              className="flex flex-wrap gap-x-6 gap-y-3 text-sm"
            >
              <a
                href="#plataforma"
                className="transition hover:text-third-blue"
              >
                Plataforma
              </a>
              <a
                href="#funcionalidades"
                className="transition hover:text-third-blue"
              >
                Funcionalidades
              </a>
              <a href="#precios" className="transition hover:text-third-blue">
                Precios
              </a>
              <a href="#contacto" className="transition hover:text-third-blue">
                Contacto
              </a>
            </nav>

            <div className="max-w-sm">
              <h2 className="mb-4 text-base font-regular">
                ¿Listo para eliminar el caos operativo de tu agencia?
              </h2>
              <a
                href="/login"
                className="inline-flex items-center gap-3 rounded-xl bg-fifth-blue px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
              >
                Solicitar Demo
                <MoveRightIcon aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
