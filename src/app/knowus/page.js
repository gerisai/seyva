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
          mediante el desarrollo de <strong>programas sociales enfocados en materia de salud, educación, vivienda y alimentación</strong>,
          para crear oportunidades para su integración y desarrollo dentro de la sociedad y mejorar su calidad de vida.
          </p>
        </Paragraph>
        <Paragraph title="Visión">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          <strong>Ser reconocidos por nuestros donantes, comunidades y sociedad en general</strong> como una fundación transparente, justa y honesta, <strong>cuyo personal pone el corazón por delante para transformar la vida de las personas y comunidades en situación de vulnerabilidad</strong>,
          dándoles una oportunidad para integrarse y desarrollarse dentro de la sociedad.
          </p>
        </Paragraph>
        <Paragraph title="Objetivo General">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          Implementar programas asistenciales para atender las necesidades básicas de subsistencia en
          materia de salud, educación, vivienda y alimentación, para fortalecer la dignidad humana, <strong>la inclusión
          social y la mejora de calidad de vida</strong> de los sectores más desfavorecidos.
          </p>
        </Paragraph>
        <Paragraph title="Objetivos Específicos">
          <ol className="text-xl xs:text-center lg:text-start text-gray-800 list-[lower-alpha] list-inside">
            <li><strong>Salud:</strong> Promover el acceso oportuno a apoyos en materia de salud para personas y comunidades en situación de vulnerabilidad, contribuyendo a la atención de necesidades básicas y al fortalecimiento del bienestar de la población beneficiaria.</li>
            <br/>
            <li><strong>Educación:</strong> Favorecer el acceso, la permanencia y la continuidad educativa de niñas, niños y jóvenes, mediante acciones que fortalezcan su desarrollo académico y contribuyan a reducir el rezago y la deserción escolar.</li>
            <br/>
            <li><strong>Vivienda:</strong> Contribuir al mejoramiento de las condiciones de habitabilidad de familias en situación de vulnerabilidad, mediante acciones que promuevan espacios dignos, seguros y adecuados para su bienestar.</li>
            <br/>
            <li><strong>Alimentación:</strong> Impulsar acciones orientadas a disminuir la inseguridad alimentaria en personas y familias, mediante apoyos y mecanismos que faciliten el acceso a una alimentación nutritiva y adecuada.</li>
            <br/>
            <li><strong>Administración:</strong> Garantizar la administración estratégica, eficiente y transparente de los recursos otorgados a la Fundación, mediante la implementación de procesos de mejora continua, mecanismos de control y rendición de cuentas, que aseguren su uso óptimo en la atención efectiva de necesidades en salud, educación, vivienda y alimentación, bajo principios de integridad, ética y generación de impacto social verificable.</li>
          </ol>
        </Paragraph>
        <Paragraph title="Valores">
          <ol className="text-xl xs:text-center lg:text-start text-gray-800 list-decimal list-inside ">
            <li><strong>Humanismo:</strong> Actuamos con empatía, respeto y cercanía hacia las personas y en las comunidades que nos necesitan.</li>
            <br/>
            <li><strong>Equidad:</strong> Priorizamos a quienes más lo necesitan, promoviendo justicia social e inclusión en todas nuestras acciones.</li>
            <br/>
            <li><strong>Participación:</strong> Creemos en la construcción colectiva, el trabajo comunitario y el poder del voluntariado.</li>
            <br/>
            <li><strong>Solidaridad:</strong> Acompañamos a cada beneficiario con compromiso genuino, promovemos su bienestar y fomentamos el trabajo colaborativo de las comunidades para contribuir a una vida digna.</li>
            <br/>
            <li><strong>Transparencia:</strong> Gestionamos recursos y apoyos con responsabilidad, apertura y rendición de cuentas hacia nuestros donantes, aliados y beneficiarios actuando con honestidad y claridad en todas nuestras acciones.</li>
            <br/>
            <li><strong>Innovación:</strong> Aplicamos soluciones creativas y adaptables al contexto social para resolver problemáticas estructurales de la sociedad en general.</li>
            <br/>
            <li><strong>Integralidad:</strong> Trabajamos desde un enfoque integral, articulando salud, educación, vivienda y alimentación basados en los derechos humanos.</li>
            <br/>
            <li><strong>Responsabilidad:</strong> Conocemos, comprendemos y respetamos las realidades y necesidades de las personas y sus comunidades, y actuamos para influir en mejores condiciones.</li>
            <br/>
            <li><strong>Inclusión:</strong> Garantizamos la igualdad de oportunidades y el acceso equitativo a nuestros apoyos, asegurando una atención libre de discriminación y orientada al respeto de la dignidad humana, bajo un enfoque de derechos humanos, equidad e inclusión social.</li>
            <br/>
            <li><strong>Resiliencia:</strong> Impulsamos acciones que permitan a las personas y sus comunidades enfrentar, adaptarse y superar las condiciones de desigualdad, y promovemos el fortalecimiento de sus capacidades y generación de oportunidades que contribuyan a un desarrollo digno y sostenible.</li>
          </ol>
        </Paragraph>
        <Paragraph title="Política de calidad Fundación SEYVA">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
            En <strong> Fundación SEYVA, A.C. </strong> estamos comprometidos 
            <strong>con apoyar a las personas y sus comunidades que se encuentran en situación vulnerable, mediante la ejecución de</strong> programas, proyectos y acciones 
            que nos permitan dar certeza a nuestros donantes y confianza a la sociedad en general sobre el uso óptimo de los recursos, transformados en impacto social en 
            <strong> materia de salud, educación, vivienda y alimentación.</strong>
          <br/>
          <br/>
          Con el propósito de generar valor social, nos comprometemos a:
          </p>
          <br/>
          <ul className="text-xl xs:text-center lg:text-start text-gray-800 list-disc list-inside ">
            <li><strong>Garantizar la eficacia y eficiencia </strong>en cada uno de nuestros programas, promoviendo el uso responsable de los recursos y haciendo posible un impacto positivo y duradero en la vida de quienes atendemos.</li>
            <br/>
            <li><strong>Fomentar la mejora continua</strong>, a través de la innovación, la capacitación constante y la revisión permanente de nuestros procesos para adaptarnos a las necesidades cambiantes de nuestras comunidades.</li>
            <br/>
            <li><strong>Sustentar la transparencia, honestidad y responsabilidad</strong>, fundamentales para fortalecer la confianza de nuestros aliados, benefactores y la comunidad en general, fomentando un actuar íntegro, ético y libre de soborno.</li>
            <br/>
            <li><strong>Proteger la información institucional</strong> y los datos de beneficiarios, donantes, aliados y colaboradores, promoviendo su uso responsable, confidencialidad y resguardo conforme a las disposiciones aplicables.</li>
            <br/>
            <li><strong>Promover un enfoque humanista</strong>, poniendo siempre en el centro el respeto, la dignidad y la empatía hacia las personas y comunidades que acompañamos.</li>
            <br/>
            <li><strong>Impulsar una cultura organizacional</strong> basada en el compromiso, la colaboración y la solidaridad, que inspire a todo nuestro equipo a cumplir con los más altos estándares éticos y de calidad.</li>
            <br/>
            <li>Fomentar un espacio de <strong>Innovación – Laboratorio Social</strong> para la creación y prueba de nuevas soluciones sociales, modelos y metodologías que respondan a los desafíos actuales y futuros de nuestras comunidades, utilizando la innovación como motor de transformación social y desarrollo sostenible.
            </li>
            <br/>
            En <strong>Fundación SEYVA, A.C.</strong> nuestra promesa es transformar vidas y construir un mejor futuro, actuando con responsabilidad social, profesionalismo, convicción y un corazón dedicado al bienestar de quienes más lo necesitan.
          </ul>
        </Paragraph>
        <Paragraph title="Política de Inclusión">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          En <strong>Fundación SEYVA, A.C.</strong> trabajamos en la difusión, planeación y desarrollo de programas sociales que ayuden a que la población más vulnerable tenga oportunidades de mejorar su calidad de vida de manera integral.
          <br/><br/>
          Nuestra estrategia de inclusión se basa en atender las necesidades en materia de salud, educación, vivienda y alimentación a hombres, mujeres, niños, niñas, personas con discapacidad, adultos mayores y jóvenes.
          <br/><br/>
          Por ello, todas las actividades y programas que impulsamos cuentan con acciones para:
          </p>
          <br/>
          <ul className="text-xl xs:text-center lg:text-start text-gray-800 list-disc list-inside ">
            <li>Promover entornos libres de discriminación, trato desigual o exclusión.</li>
            <br/>
            <li>Facilitar la participación y el acceso equitativo de las personas, especialmente de aquellas que se encuentran en situación de vulnerabilidad o desigualdad.</li>
            <br/>
            <li>Identificar y reducir barreras que limiten la participación de las personas en nuestras iniciativas, fomentando condiciones de accesibilidad e igualdad de oportunidades.</li>
            <br/>
            <li>Sensibilizar a colaboradores, voluntarios y aliados sobre la importancia de la inclusión, el respeto y la diversidad.</li>
            <br/>
            <li>Fomentar relaciones basadas en la empatía, el respeto y la colaboración con las comunidades con las que trabajamos.</li>
          </ul>
          <p className="text-xl xs:text-center lg:text-start text-gray-800 mt-6">
          A través de esta política, <strong>Fundación SEYVA, A.C.</strong> reafirma su compromiso con construir entornos más justos, incluyentes y solidarios, contribuyendo al desarrollo integral de las personas y comunidades.
          </p>
        </Paragraph>
        <Paragraph title="Política de Igualdad de Género y No Discriminación">
          <p className="text-xl xs:text-center lg:text-start text-gray-800">
          En <strong>Fundación SEYVA, A.C.</strong> promovemos apoyos mediante programas sociales con base en una cultura basada en el respeto, la igualdad de oportunidades y la equidad de género, reconociendo que la participación plena de todas las personas es fundamental para el desarrollo social y el bienestar de las comunidades.
          <br/><br/>
          Nuestro actuar se rige por valores como el humanismo, la equidad, la inclusión y la responsabilidad, orientando nuestras acciones hacia el respeto de la dignidad humana, la igualdad de oportunidades y la promoción de entornos libres de discriminación, bajo un enfoque de derechos humanos y perspectiva de género.
          <br/><br/>
          En este sentido, nuestros programas se desarrollan con un enfoque de <strong>igualdad de género</strong> para promover el acceso equitativo a oportunidades en materia de salud, educación, vivienda y alimentación para mujeres, hombres, jóvenes, niñas y niños, así como para grupos en situación de vulnerabilidad, promoviendo su participación en beneficio de sus comunidades.
          <br/><br/>
          En <strong>Fundación SEYVA, A.C.</strong>, nos comprometemos a:
          </p>
          <br/>
          <ul className="text-xl xs:text-center lg:text-start text-gray-800 list-disc list-inside ">
            <li>Promover entornos libres de discriminación, violencia o trato desigual por motivos de género.</li>
            <br/>
            <li>Fomentar la igualdad de oportunidades para mujeres y hombres en el acceso a programas, servicios y actividades de <strong>Fundación SEYVA, A.C.</strong></li>
            <br/>
            <li>Sensibilizar a colaboradores, voluntarios y aliados sobre la importancia de la igualdad y la equidad de género.</li>
            <br/>
            <li>Fortalecer la participación activa de las mujeres y otros grupos vulnerables en la toma de decisiones y en los procesos de desarrollo comunitario.</li>
            <br/>
            <li>Promover iniciativas que contribuyan a reducir brechas de desigualdad y a generar condiciones de bienestar para todas las personas.</li>
            <br/>
            <li>Incorporar la perspectiva de género en los procesos de planeación, presupuestación, desarrollo, comunicación, vinculación y difusión de todos los programas que se desarrollen.</li>
          </ul>
          <p className="text-xl xs:text-center lg:text-start text-gray-800 mt-6">
          A través de esta política, <strong>Fundación SEYVA, A.C.</strong> reafirma su compromiso de impulsar acciones que contribuyan a una sociedad más justa, equitativa, igualitaria, respetuosa e incluyente, promoviendo el desarrollo integral de las personas y comunidades en igualdad de condiciones y libres de violencia y discriminación.
          </p>
        </Paragraph>
        <Quote{...quotes['nelsonMandela']}/>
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
