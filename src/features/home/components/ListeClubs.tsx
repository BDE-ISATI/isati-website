import useClubs from "@/features/home/hooks/queries/useClubs";
import pb from "@/shared/lib/pocketbase";
import Carousel from "@/shared/components/ui/Carousel";

export default function ListeClubs() {

  const { data: clubs = [], isPending, error } = useClubs();

  if (isPending || error) return null;

  const withPoster = clubs.filter((club) => club.poster);

  return (
    <section id="clubs" className="flex flex-col items-center bg-background px-4 py-14 font-bold text-foreground lg:py-20">

      <h2 className="text-center text-4xl sm:text-6xl">
        <span className="text-5xl text-accent sm:text-7xl">ISATI</span> c'est aussi{" "}
        <span className="text-5xl text-accent sm:text-7xl">{clubs.length}</span> clubs
      </h2>

      <Carousel
        mode="center"
        autoplay={3500}
        showArrows={false}
        ariaLabel="Affiches des clubs"
        items={withPoster}
        getKey={(club) => club.id}
        slideWidth="clamp(12rem, 55vw, 20rem)"
        className="mt-10 max-w-6xl text-accent"
        renderItem={(club) => (
          <img
            src={pb.files.getURL(club, club.poster)}
            alt={`Affiche du club ${club.name}`}
            loading="lazy"
            className="aspect-[3/4] w-full rounded-xl object-cover shadow-xl"
          />
        )}
      />
    </section>
  );
}
