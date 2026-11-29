import { Link, useLocation } from "react-router";
import Button from "@/shared/components/ui/Button";
import ButtonLink from "@/shared/components/ui/ButtonLink";
import cn from "@/shared/utils/cn";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { logout } from "@/features/auth/lib/auth";
import { CloseButton, Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import pb from "@/shared/lib/pocketbase";
import useCurrentWei from "@/features/wei/hooks/queries/useCurrentWei";
import useWeiImmersive from "@/features/wei/hooks/useWeiImmersive";
import weiPhase from "@/features/wei/libs/phase";
import useHasPermission from "@/features/roles/hooks/useHasPermission";
import useEnabledNavLinks from "@/features/navLinks/hooks/queries/useEnabledNavLinks";

import UserIcon from "@/assets/icons/user-round.svg?react"
import SettingsIcon from "@/assets/icons/settings.svg?react"
import LogoutIcon from "@/assets/icons/log-out.svg?react"
import Logo from "@/assets/logos/isati_notext.svg?react";
import Tail from "@/assets/logos/isati_tail.svg?react";




export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const currentWei = useCurrentWei();
  const wei = weiPhase(currentWei.data ?? null)?.isActive ? currentWei.data : null;

  const isHome = useLocation().pathname === "/";
  const isTransparent = useWeiImmersive() || isHome;
  const canViewPanel = useHasPermission("view", "wei_panel");
  const navLinks = useEnabledNavLinks();

  const centerLinks = [
    { to: "/salles", label: "Salles" },
    ...(wei ? [{ to: "/wei", label: "WEI" }] : []),
  ];

  return (
    <nav
      className={cn(
        "flex h-16 items-center justify-between px-4 text-accent-foreground sm:h-24 sm:px-6 transition-colors duration-300 motion-reduce:transition-none",
        isTransparent ? "bg-transparent" : "bg-accent",
        isHome ? "absolute inset-x-0 top-0 z-20" : "relative",
      )}
    >

      <Link to="/" className="flex items-center" aria-label="Accueil ISATI">
        <Logo className="h-10 w-auto text-white sm:h-16"/>
      </Link>

      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1 sm:gap-3">
        {centerLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="relative flex items-center justify-center transition-transform duration-200 hover:scale-105 motion-reduce:transition-none"
          >
            <Tail
              viewBox="0 315 949 385"
              aria-hidden="true"
              className={cn(
                "text-white",
                centerLinks.length > 1
                  ? "h-9 w-20 sm:h-14 sm:w-36 lg:h-20 lg:w-52"
                  : "h-11 w-28 sm:h-20 sm:w-52",
              )}
            />
            <span
              className={cn(
                "absolute font-bold tracking-wide text-accent",
                centerLinks.length > 1 ? "text-xs sm:text-lg lg:text-2xl" : "text-base sm:text-2xl",
              )}
            >
              {link.label}
            </span>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {navLinks.data?.map((navLink) => (
          <a
            key={navLink.id}
            href={/^[a-z][a-z0-9+.-]*:\/\//i.test(navLink.url) ? navLink.url : `https://${navLink.url}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block max-w-24 truncate rounded-sm text-xs font-medium underline-offset-4 transition-opacity hover:underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-foreground sm:max-w-none sm:text-base"
          >
            {navLink.label}
          </a>
        ))}

        {user ? (
          <Popover className="relative">
            <PopoverButton className="group block cursor-pointer rounded-full outline-none">
              <img
                className="block h-10 w-10 rounded-full bg-accent-foreground object-cover sm:h-14 sm:w-14 ring-2 ring-transparent ring-offset-2 ring-offset-accent transition duration-200 group-hover:ring-white/50 group-focus-visible:ring-white/50 group-data-open:ring-white"
                src={pb.files.getURL(user, user.avatar, { thumb: "100x100" })}
                alt={`Photo de profil de ${user.username}`}
              />
            </PopoverButton>

            <PopoverPanel
              transition
              className="absolute top-full right-0 z-50 mt-3 flex w-[min(20rem,calc(100vw-2rem))] origin-top-right flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xl ring-1 ring-black/5 transition duration-150 ease-out data-closed:scale-95 data-closed:opacity-0"
            >
              <div className="flex items-center gap-4 border-b border-border px-5 py-4">
                <img
                  className="h-14 w-14 shrink-0 rounded-full bg-muted object-cover"
                  src={pb.files.getURL(user, user.avatar, { thumb: "100x100" })}
                  alt=""
                />
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold">{user.username}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-col gap-1 p-3">
                <CloseButton as={ButtonLink} to={`/profile/${user.username}/account`} variant="ghost" size="menu">
                  <UserIcon className="h-5 w-5 text-muted-foreground" />
                  Mon profil
                </CloseButton>

                {canViewPanel && (
                  <CloseButton as={ButtonLink} to="/wei/panel" variant="ghost" size="menu">
                    <SettingsIcon className="h-5 w-5 text-muted-foreground" />
                    Panel WEI
                  </CloseButton>
                )}

                <Button variant="destructiveGhost" size="menu" onClick={logout}>
                  <LogoutIcon className="h-5 w-5" />
                  Se déconnecter
                </Button>
              </div>
            </PopoverPanel>
          </Popover>
        ) : (
          <ButtonLink to="/login" variant="secondary" size="small">
            Se connecter
          </ButtonLink>
        )}

      </div>
    </nav>
  );
}
