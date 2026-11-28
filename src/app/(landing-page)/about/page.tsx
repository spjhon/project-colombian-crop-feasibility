
import Image from "next/image";

import LogoLight from "../../../../public/Logo/Logo Geo Empresa.png";

export default function AboutPage() {
  const content = {
    label: "Quiénes somos",
    title: "Tecnología para un origen responsable.",
    paragraphs: [
      "Somos un emprendimiento enfocado en el desarrollo de soluciones de inteligencia geográfica y análisis territorial. Nuestro objetivo es construir una base de datos geoespacial que permita a las empresas que compran frutas y productos agrícolas identificar las condiciones de los terrenos de donde provienen sus productos, ayudándolas a evitar abastecerse de zonas con restricciones ambientales, reservas naturales, conflictos territoriales o deforestación ilegal.",

      "Actualmente somos un equipo de tres personas que comparte la visión de utilizar la tecnología y los datos geográficos para promover cadenas de suministro más transparentes y responsables. Estamos construyendo este proyecto desde sus primeras etapas, con el propósito de ofrecer herramientas que faciliten la toma de decisiones empresariales y contribuyan a una producción agrícola más sostenible.",
    ],
    team: {
      title: "Un equipo de 3 personas",
      subtitle: "Un emprendimiento en crecimiento",
      members: [1, 2, 3],
    },
    logoAlt: "Logo de la empresa",
  };

  return (
    <section className="w-full px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="flex flex-col items-center gap-8 p-6 md:flex-row md:gap-12 md:p-10">
          {/* LOGO */}
          <div className="flex w-full shrink-0 items-center justify-center md:w-70">
            <Image
              src={LogoLight}
              alt={content.logoAlt}
              priority
              className="h-auto w-full max-w-60 object-contain"
            />
          </div>

          {/* DESCRIPCIÓN */}
          <div className="flex flex-col gap-5">
            <div className="space-y-2">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {content.label}
              </span>

              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {content.title}
              </h1>
            </div>

            <div className="space-y-4 text-sm leading-7 text-muted-foreground md:text-base">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* EQUIPO */}
            <div className="mt-2 flex items-center gap-3 border-t border-border pt-5">
              <div className="flex -space-x-2">
                {content.team.members.map((person) => (
                  <div
                    key={person}
                    className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-primary"
                  >
                    <span className="text-xs font-bold">{person}</span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground">
                  {content.team.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {content.team.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
