import usePastEvents from "@/features/home/hooks/queries/usePastEvents";
import { currentSeason } from "@/features/home/libs/season";
import pb from "@/shared/lib/pocketbase";
import Carousel from "@/shared/components/ui/Carousel";

export default function PastEvents() {

  const { data: events = [], isPending } = usePastEvents();

  return (
    <section id="evenements" className="bg-brand-800 px-6 py-10 text-brand-100 lg:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="lg:w-1/3">
          <h2 className="text-4xl font-bold sm:text-5xl xl:text-6xl">Les évènements précédents</h2>
          <p className="mt-2 text-4xl font-bold text-brand-400 sm:text-5xl xl:text-6xl">{currentSeason().label}</p>
          <p className="mt-6 text-brand-200/80">
            Soirées à thème, afterworks, lundis isatiens, tournois, évènements sportifs et culturels : un aperçu de
            tout ce qui s'est passé cette année.
          </p>
        </div>

        <div className="min-w-0 flex-1">
          {!isPending && (
            <Carousel
              mode="page"
              ariaLabel="Affiches des évènements précédents"
              items={events}
              getKey={(event) => event.id}
              slideClassName="aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg"
              renderItem={(event) => (
                <img
                  src={pb.files.getURL(event, event.poster, { thumb: "600x0" })}
                  alt={`Affiche : ${event.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
              empty={
                <p className="text-center text-xl text-brand-200/80 lg:text-left">
                  Pas encore d'affiche pour cette saison, revenez bientôt !
                </p>
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
