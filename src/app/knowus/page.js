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
        <Paragraph title="Valores">
          <ol className="text-xl xs:text-center lg:text-start text-gray-800 list-decimal list-inside ">
            <li><strong>Humanismo:</strong> Actuamos con empatía, respeto y cercanía hacia las personas y en las comunidades que asistimos.</li>
            <br/>
            <li><strong>Equidad:</strong> Priorizamos a quienes más lo necesitan, promoviendo justicia social e inclusión en todas nuestras acciones.</li>
            <br/>
            <li><strong>Participación:</strong> Creemos en la construcción colectiva, el trabajo comunitario y el poder del voluntariado.</li>
            <br/>
            <li><strong>Solidaridad:</strong> Acompañamos a cada beneficiario con empatía y compromiso genuino comprometidos con la dignidad y bienestar de las comunidades que atendemos fomentando la colaboración y el apoyo mutuo en nuestras comunidades.</li>
            <br/>
            <li><strong>Transparencia:</strong> Gestionamos con responsabilidad, apertura y rendición de cuentas hacia nuestros donantes, aliados y beneficiarios actuando con honestidad y claridad en todas nuestras acciones.</li>
            <br/>
            <li><strong>Innovación:</strong> Aplicamos soluciones creativas y adaptables al contexto para resolver problemáticas estructurales de la sociedad.</li>
            <br/>
            <li><strong>Integralidad:</strong> Trabajamos desde un enfoque integral, articulando salud, educación, vivienda y alimentación basados en los derechos humanos.</li>
            <br/>
            <li><strong>Responsabilidad:</strong> Conocer, comprender y respetar las realidades y necesidades de las personas.</li>
            <br/>
            <li><strong>Inclusión:</strong> Promover la igualdad de oportunidades para todos.</li>
          </ol>
        </Paragraph>
        <Paragraph title="Política de calidad Fundación SEYVA">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          <strong>
            En Fundación SEYVA estamos comprometidos en apoyar a las comunidades y personas en situaciones vulnerables que confían en nosotros, mediante el desarrollo de procesos que nos permitan dar certeza a nuestros donantes y sociedad en general sobre el uso de sus recursos, transformados en programas sociales en materia de salud, educación, vivienda y alimentación.
          </strong>
          <br/>
          Nos comprometemos a:
          </p>
          <ul className="text-xl xs:text-center lg:text-start text-gray-800 list-disc list-inside ">
            <li><strong>Garantizar la eficacia y eficiencia </strong>en cada uno de nuestros programas, promoviendo el uso responsable de los recursos y haciendo posible un impacto positivo y duradero en la vida de quienes atendemos.</li>
            <br/>
            <li><strong>Fomentar la mejora continua</strong>, a través de la innovación, la capacitación constante y la revisión permanente de nuestros procesos para adaptarnos a las necesidades cambiantes de nuestras comunidades.</li>
            <br/>
            <li><strong>Sustentar la transparencia, honestidad y responsabilidad</strong>, fundamentales para fortalecer la confianza de nuestros aliados, benefactores y la comunidad en general.</li>
            <br/>
            <li><strong>Promover un enfoque humanista</strong>, poniendo siempre en el centro el respeto, la dignidad y la empatía hacia las personas y comunidades que acompañamos.</li>
            <br/>
            <li><strong>Impulsar una cultura organizacional</strong> basada en el compromiso, la colaboración y la solidaridad, que inspire a todo nuestro equipo a cumplir con los más altos estándares éticos y de calidad.</li>
            <br/>
            <li><strong>Fomentar un espacio de Innovación</strong> – Laboratorio Social para la creación y prueba de nuevas soluciones sociales, modelos y metodologías que respondan a los desafíos actuales y futuros de nuestras comunidades, utilizando la innovación como motor de transformación social y desarrollo sostenible.
            </li>
            <br/>
            En la Fundación SEYVA, nuestra promesa es transformar vidas y construir un mejor futuro, actuando con compromiso social, profesionalismo y un corazón dedicado al bienestar de quienes más lo necesitan.
          </ul>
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
