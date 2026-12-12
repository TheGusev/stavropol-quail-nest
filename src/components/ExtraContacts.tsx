import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AVITO_URL, MAX_ORDER_TEXT, MAX_URL } from "@/lib/contacts";
import maxLogo from "@/assets/brands/max.svg";
import avitoLogo from "@/assets/brands/avito-icon.svg";

async function copyOrderText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Use the selection fallback below when clipboard permission is unavailable.
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

export function MaxButton({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleClick = async () => {
    const copied = await copyOrderText(MAX_ORDER_TEXT);
    setStatus(copied ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(null), 8000);
  };

  return (
    <div className={`min-w-0 ${className}`}>
      <Button asChild variant="outline" className="h-12 w-full min-w-0 gap-2 bg-card px-3 text-sm">
        <a
          href={MAX_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => void handleClick()}
          aria-label="Открыть диалог в MAX и скопировать текст заказа"
        >
          <img src={maxLogo} alt="" aria-hidden="true" className="h-7 w-7 shrink-0 object-contain" />
          Заказать в MAX
        </a>
      </Button>
      {status && (
        <p role="status" className="mt-1.5 text-center text-xs leading-snug text-muted-foreground">
          {status === "copied"
            ? "Текст заказа скопирован. Вставьте его в открывшийся диалог MAX."
            : `Не удалось скопировать автоматически. Напишите: «${MAX_ORDER_TEXT}»`}
        </p>
      )}
    </div>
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
    <div className={`grid w-full grid-cols-1 items-start gap-3 sm:grid-cols-2 ${className}`}>
      <MaxButton />
      <AvitoLink />
    </div>
  );
}
