import { Button } from "@/components/ui/button";
import { AVITO_URL, MAX_URL } from "@/lib/contacts";
import maxLogo from "@/assets/brands/max.svg";
import avitoLogo from "@/assets/brands/avito-icon.svg";

export function MaxButton({ className = "" }: { className?: string }) {
  return (
    <Button asChild variant="outline" className={`h-12 min-w-0 gap-2 bg-card text-base ${className}`}>
      <a href={MAX_URL} target="_blank" rel="noopener noreferrer">
        <img src={maxLogo} alt="" aria-hidden="true" className="h-7 w-7 shrink-0 object-contain" />
        Написать в MAX
      </a>
    </Button>
  );
}

export function AvitoLink({ className = "" }: { className?: string }) {
  return (
    <Button asChild variant="outline" className={`h-12 min-w-0 gap-2 bg-card text-base ${className}`}>
      <a href={AVITO_URL} target="_blank" rel="noopener noreferrer">
        <img src={avitoLogo} alt="" aria-hidden="true" className="h-7 w-7 shrink-0 object-contain" />
        Мы на Авито
      </a>
    </Button>
  );
}

export function ExtraContacts({ className = "" }: { className?: string }) {
  return (
    <div className={`grid w-full grid-cols-1 gap-3 min-[380px]:grid-cols-2 ${className}`}>
      <MaxButton />
      <AvitoLink />
    </div>
  );
}
