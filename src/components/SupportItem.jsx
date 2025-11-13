import Image from 'next/image';

export default function SupportItem({ logoPath, title, description, color }) {
  return (
    <div className="flex flex-col w-full items-center gap-2">
      <h3 className={`font-bold text-${color}
        md:hidden
        xs:text-xl
      `}>
        {title}
      </h3>
      <div className="relative w-full h-40 xs:my-6 md:mb-6">
        <Image alt={title} src={logoPath} fill />
      </div>
      <h3 className={`font-bold text-${color}
        lg:text-4xl
        md:text-2xl
        md:block
        xs:hidden
      `}>
        {title}
      </h3>
      <p className="xs:text-sm xs:text-justify sm:text-lg md:text-xl md:text-left">
        {description}
      </p>
    </div>
  )
}
