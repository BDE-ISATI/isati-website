import useNextEvent from "@/features/home/hooks/queries/useNextEvent";
import pb from "@/shared/lib/pocketbase";
import { buttonVariants } from "@/shared/components/ui/Button";
import IsatIcon from "@/assets/logos/isati_notext.svg?react";

const posterClassName = "aspect-[3/4] h-[min(60vh,32rem)] max-w-full rounded-xl shadow-2xl";

export default function NextEvent() {

  const { data: event, isPending } = useNextEvent();

  return (
    <section id="a-la-une" className="bg-accent px-6 py-10 text-accent-foreground lg:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-16">

        {isPending ? (
          <div className={`${posterClassName} animate-pulse bg-brand-700/60`} />
        ) : event ? (
          <img
            src={pb.files.getURL(event, event.poster, { thumb: "600x0" })}
            alt={`Affiche : ${event.title}`}
            className={`${posterClassName} w-auto object-cover`}
          />
        ) : (
          <div className={`${posterClassName} flex flex-col items-center justify-center gap-6 bg-brand-800 p-8 text-center`}>
            <IsatIcon className="h-20 w-20 text-brand-300" />
            <p className="text-2xl font-extrabold text-brand-100">Nous travaillons sur le prochain évènement</p>
            <p className="text-brand-300">Restez connectés !</p>
          </div>
        )}

        <div className="flex flex-col items-center text-center lg:flex-1 lg:items-start lg:text-left">
          <p className="text-lg font-bold uppercase tracking-widest text-brand-200">Prochain évènement</p>

          {event ? (
            <>
              <h2 className="mt-2 text-[clamp(2rem,5vw,4rem)] leading-tight font-extrabold">{event.title}</h2>
              <p className="mt-4 text-xl font-semibold first-letter:uppercase">
                {new Date(event.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                {event.location && <span className="text-brand-200"> · {event.location}</span>}
              </p>
              {event.description && <p className="mt-6 max-w-xl whitespace-pre-line text-white/90">{event.description}</p>}
              {event.link && (
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "secondary", size: "large", className: "mt-8" })}
                >
                  En savoir plus
                </a>
              )}
            </>
          ) : !isPending && (
            <h2 className="mt-2 text-[clamp(2rem,5vw,4rem)] leading-tight font-extrabold">Bientôt sur vos écrans</h2>
          )}
        </div>
      </div>
    </section>
  );
}
