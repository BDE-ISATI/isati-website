import { useEffect } from "react";

import { useAuthStore } from "@/features/auth/store/useAuthStore";
import useCurrentWei from "@/features/wei/hooks/queries/useCurrentWei";
import useMyParticipation from "@/features/wei/hooks/queries/useMyParticipation";
import weiPhase from "@/features/wei/libs/phase";
import { isWeiEligible, registrationOpen } from "@/features/wei/libs/registration";
import ListeClubs from "@/features/home/components/ListeClubs";
import NextEvent from "@/features/home/components/NextEvent";
import OrganigrammeSection from "@/features/home/components/OrganigrammeSection";
import PastEvents from "@/features/home/components/PastEvents";
import StudentCount from "@/features/home/components/StudentCount";
import { stats } from "@/features/home/homeData";
import { ParticipationsStateOptions } from "@/shared/types/pocketbase-types";

import Accueil from "@/assets/PageAccueil/Fond.jpg";
import Titre from "@/assets/PageAccueil/Titre.svg?react";
import ChevronDown from "@/assets/icons/chevron-down.svg?react";

function Home() {

  useEffect(() => {
    document.title = 'Accueil | ISATI';
  }, []);

  const user = useAuthStore((s) => s.user);
  const currentWei = useCurrentWei();
  const participation = useMyParticipation(currentWei.data?.id);

  const phase = weiPhase(currentWei.data ?? null);

  const eligible = isWeiEligible(user);

  const registered =
    !!participation.data && participation.data.state !== ParticipationsStateOptions.cancelled;

  const message = !phase?.isActive || !eligible
    ? null
    : phase.phase === "registration"
      ? registered
        ? "Inscription au WEI validée. Infos dans l'onglet WEI."
        : "Inscriptions au WEI ouvertes. Rendez-vous dans l'onglet WEI."
      : !registered && registrationOpen(currentWei.data ?? null)
        ? "Le parcours a commencé, tu peux encore t'inscrire. Rendez-vous dans l'onglet WEI."
        : "Le WEI a commencé. Défis et classement dans l'onglet WEI.";

  return (
    <div className="flex w-full flex-col">

      <div
        style={{ backgroundImage: `url(${Accueil})` }}
        className="relative flex min-h-[85dvh] w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4"
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/20 to-black/40" />
        <h1 className="sr-only">ISATI, le BDE de l'ESIR</h1>
        <Titre aria-hidden="true" className="relative z-10 h-48 w-auto max-w-full text-white drop-shadow-lg sm:h-64" />
        <a
          href="#a-la-une"
          aria-label="Voir le prochain évènement"
          className="absolute bottom-6 z-10 rounded-full p-2 text-white transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronDown className="h-8 w-8 animate-bounce motion-reduce:animate-none" />
        </a>
      </div>

      {message && (
        <div
          role="status"
          className="w-full bg-warning px-4 py-2.5 text-center text-sm font-medium text-warning-foreground"
        >
          {message}
        </div>
      )}

      <NextEvent />

      <PastEvents />

      <ListeClubs />

      <StudentCount totalStudents={stats.students} />

      <OrganigrammeSection />

    </div>
  )

}


export default Home;
