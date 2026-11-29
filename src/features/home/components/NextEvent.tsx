import useNextEvent from "@/features/home/hooks/queries/useNextEvent";
import pb from "@/shared/lib/pocketbase";
import IsatIcon from "@/assets/logos/isati_notext.svg?react";

const placeholderClassName = "relative z-10 -my-[2vw] aspect-[3/4] h-[40vh] max-w-full shadow-2xl lg:h-[50vh]";

export default function NextEvent() {

  const { data: event, isPending } = useNextEvent();

  return (
    <section id="a-la-une" className="relative overflow-hidden bg-accent px-6 py-6 text-accent-foreground">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center">
        <span className="pointer-events-none z-0 select-none text-[8vw] leading-none font-extrabold text-brand-300">
          Prochain
        </span>

        {isPending ? (
          <div className={`${placeholderClassName} animate-pulse bg-brand-700/60`} />
        ) : event ? (
          <img
            src={pb.files.getURL(event, event.poster, { thumb: "600x0" })}
            alt={`Affiche : ${event.title}`}
            className="relative z-10 -my-[2vw] max-h-[40vh] w-auto max-w-full shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-115 lg:max-h-[50vh]"
          />
        ) : (
          <div className={`${placeholderClassName} flex flex-col items-center justify-center gap-4 bg-brand-800 p-6 text-center`}>
            <IsatIcon className="h-16 w-16 text-brand-300" />
            <p className="text-xl font-extrabold text-brand-100 lg:text-2xl">Nous travaillons sur le prochain évènement</p>
          </div>
        )}

        <span className="pointer-events-none z-20 select-none text-[8vw] leading-[0.8] font-extrabold text-brand-900">
          Évènement
        </span>
      </div>
    </section>
  );
}
