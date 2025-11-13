import Image from "next/image"
import { programsDossier } from "@/util/constants"
import SupportItem from "@/components/SupportItem"

export async function generateStaticParams() {
  return Object.keys(programsDossier).map((programName) => ({
    name: programName
  }))
}

export default async function Page({ params }) {
  const { name } = await params;
  const program = programsDossier[name];
  return (
    <main className="flex flex-col bg-gray text-black">
      <div className={`w-full xs:h-6 sm:h-8 md:h-10 lg:h-12 bg-${program.color}`}/>
      <div className="
        flex flex-col
        xl:my-10 xl:gap-10
        lg:my-8 lg:gap-8
        md:my-6 md:gap-6
        xs:my-4 xs:gap-4
      ">  {/* Header */}
        <div className="relative flex flex-col items-center mx-10">
            <Image alt={`seyva-${name}-logo`} src={program.logo} width={600} height={600}/>
        </div>
        <div className="flex flex-col text-center">
          <h1 className={`font-bold text-${program.color}
            xl:text-5xl
            md:text-4xl
            sm:text-3xl
            xs:text-2xl
          `}>
            {program.title}
          </h1>
          <h2 className="font-bold text-black
            xl:text-5xl
            md:text-4xl
            sm:text-3xl
            xs:text-2xl
          ">
            {program.subtitle}
          </h2>
      </div>
      </div>
      <div className="relative flex flex-col xs:h-60 sm:h-80 md:h-100 lg:h-120 xl:h-160"> {/* Main image */}
        <Image alt={name} src={program.headerImage} fill objectFit="cover" />
      </div>
      <div className="
        flex flex-col
        xl:m-20 xl:gap-10
        lg:m-16 lg:gap-8
        md:m-12 md:text-left md:gap-6
        sm:m-10
        xs:m-6 xs:text-center xs:gap-4
      "> {/* Content  */}
        <h1 className={`font-bold text-${program.color}
          xl:text-7xl
          md:text-5xl
          xs:text-2xl
        `}>
          Programa &quot;{program.name}&quot;
        </h1>
        <div className="flex flex-col gap-4"> {/* Paragraph  */}
          <h2 className={`font-bold text-${program.color}
            xl:text-5xl
            md:text-3xl
            xs:text-xl
          `}>
            Nuestro objetivo
          </h2>
          <p className="xs:text-sm xs:text-justify md:text-xl md:text-left">
            {program.objective}
          </p>
        </div>
        <div className="flex flex-col gap-8"> {/* Support items  */}
          <h2 className={`font-bold text-${program.color}
            xl:text-5xl
            md:text-3xl
            xs:text-xl
          `}>
            ¿Qué hacemos?
          </h2>
          <div className="flex xs:flex-col lg:flex-row gap-10">
            {
              program.activities.map((activity,index) => (
                <SupportItem
                  key={index}
                  logoPath={activity.logo}
                  title={activity.name}
                  description={activity.description}
                  color={program.color}
                />
              ))
            }
          </div>
        </div>
      </div>
    </main>
  )
}
