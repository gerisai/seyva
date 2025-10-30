import Image from "next/image"
import HorizontalCard from "@/components/HorizontalCard"
import Paragraph from "@/components/Paragraph"
import Quote from "@/components/Quote"
import ProgramCard from "@/components/ProgramCard"
import HorizontalScrollable from "@/components/HorizontalScrollable"
import { horizontalCards, programs, quotes } from "@/util/constants"

export const metadata = {
  title: "Conócenos"
};

export default function Home() {
  return (
    <main className="bg-gray text-black">
      <div className="flex flex-col gap-16 items-center py-16">
        <Image alt='seyva-logo'src='/vertical-imagotipo.svg' width={250} height={250} />
        <h1 className="xs:text-2xl sm:text-3xl text-center">
          Este es el comienzo de un legado que cambiara vidas
        </h1>
        <h1 className="xs:text-4xl sm:text-5xl font-bold text-gray xs:text-center">¿Que abarca la Fundación SEYVA?</h1>
        <div className="flex flex-col w-3/4 gap-12">
        { horizontalCards.map((card,index) => (
          <HorizontalCard key={index} {...card}/>
        ))}
        </div>
        <Paragraph title="Misión">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          <strong>Transformar la vida de personas y comunidades en situaciones vulnerables</strong>,
          mediante el desarrollo de <strong>programas sociales enfocados en materia de salud, eduación, vivienda y alimentación</strong>, 
          creando oportunidades para su integración y desarrollo dentro de la sociedad.
          </p>
        </Paragraph>
        <Paragraph title="Visión">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          <strong>Ser reconocidos por nuestros donantes, comunidades y sociedad en general</strong> como una fundación transparente, justa, honesta, <strong>cuyo personal pone el corazón por delante para transformar la vida de las personas y comunidades en situación de vulnerabilidad</strong>, 
          dándoles una oportunidad para reintegrarse y desarrollarse dentro de la sociedad.
          </p>
        </Paragraph>
        <Paragraph title="Objetivo">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          Implementar y <strong>fortalecer programas asistenciales</strong> que atiendan necesidades básicas de subsistencia, 
          salud, educación, trabajo, justicia y desarrollo comunitario, promoviendo la dignidad humana, 
          <strong>la inclusión social y la mejora</strong> continua de la calidad de vida de los sectores más desfavorecidos.
          </p>
        </Paragraph>
        <Quote {...quotes['nelsonMandela']}/>
      </div>
      <h1 className="font-bold text-gray text-center
        lg:text-7xl
        md:text-6xl
        sm:text-5xl
        xs:text-4xl
      ">
          Nuestros programas
      </h1>
        <HorizontalScrollable>
          { programs.map((program,index) => (
            <ProgramCard key={index} {...program} />
          ))}
        </HorizontalScrollable>
    </main>
  )
}
