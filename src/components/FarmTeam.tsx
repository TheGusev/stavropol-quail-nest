import { FarmVideo } from "@/components/FarmVideo";
import { useRef, useState } from "react";
import { reachGoal } from "@/lib/metrika";
import { Egg, Thermometer, Warehouse, Phone, MessageCircle } from "lucide-react";
import { Lightbox } from "@/components/BreedGallery";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { telUrl, whatsappUrl } from "@/lib/contacts";
import q1 from "@/assets/farm/owner-quail-1.jpg";
import q2 from "@/assets/farm/owner-quail-2.jpg";
import thumb from "@/assets/farm/owner-thumb.jpg";
import incubator from "@/assets/farm/owner-incubator.jpg";
import trays from "@/assets/farm/incubator-trays.jpg";
import brooder from "@/assets/farm/brooder.jpg";

export const FARM_INCUBATOR = incubator;
export const FARM_BROODER = brooder;
const PHOTOS = [q1, incubator, thumb, brooder, q2, trays];
const ALTS = ["Хозяин фермы с перепелом", "У инкубатора с лотками яиц", "Среди клеток с птицей", "Брудер с перепелятами", "Перепел в руках на ферме", "Лотки инкубатора с яйцами"];

export function FarmTeam() {
  const openCount = useRef(0);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div>
      <h2 className="font-serif text-2xl font-semibold md:text-3xl">Кто стоит за фермой</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Мы сами выращиваем перепелов — от инкубации до доставки. Инкубаторы свои, стабильный вывод около 90%. На фотографиях и видео — наша птица и хозяйство.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {PHOTOS.slice(0, 4).map((src, i) => (
          <button key={src} onClick={() => setOpen(i)} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <img src={src} alt={ALTS[i]} loading="lazy" className="h-full w-full rounded-xl object-cover" style={{ aspectRatio: i === 0 ? "1/1" : "3/4" }} />
          </button>
        ))}
      </div>
      <FarmVideo kind="hatch" />
      <Accordion type="multiple" onValueChange={(v) => { if (v.length > openCount.current) reachGoal("farm_details"); openCount.current = v.length; }} className="mt-6 space-y-3">
        {[
          { i: Warehouse, t: "Свои инкубаторы", text: "Выводим перепелят в собственных инкубаторах. Перед закладкой отбираем яйца по форме, размеру и состоянию скорлупы, подписываем партии по породам. Во время инкубации важны стабильные температура и влажность, переворот яиц и вентиляция. Режим выбирайте по инструкции вашего инкубатора; проверяйте датчики и не открывайте камеру без необходимости." },
          { i: Egg, t: "Стабильный вывод ~90%", text: "На нашей ферме вывод составляет около 90%. Это наш результат, а не гарантия для каждой домашней закладки: на него влияют оплодотворённость, срок хранения, перевозка и режим инкубации. Для хорошего результата выбирайте целые яйца, соблюдайте условия хранения и рекомендации производителя инкубатора. После доставки не мойте скорлупу, осмотрите партию и подготовьте яйца к закладке по памятке на странице доставки." },
          { i: Thermometer, t: "Брудер для перепелят", text: "Брудер — тёплое место для выращивания птенцов после вывода. До их появления подготовьте обогрев, сухую нескользкую подстилку, корм и безопасную поилку. Суточным перепелятам нужна температура около +35…+37 °C в тёплой зоне и возможность отойти от источника тепла. Следите за поведением: скучивание может указывать на холод, уход от обогрева — на перегрев. Поддерживайте чистоту, свежую воду и проветривание без сквозняков; температуру снижайте постепенно по мере роста птицы." },
        ].map((f) => (
          <AccordionItem key={f.t} value={f.t} className="rounded-lg border border-border bg-card px-4">
            <AccordionTrigger className="gap-3 text-base hover:no-underline [&>svg]:motion-reduce:transition-none">
              <span className="flex items-center gap-3"><f.i className="h-5 w-5 shrink-0 text-primary" />{f.t}</span>
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground" >{f.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={telUrl()} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"><Phone className="h-4 w-4" /> Позвонить</a>
        <a href={whatsappUrl("Здравствуйте! Хочу уточнить наличие продукции и сделать заказ.")} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
      </div>
      {open !== null && <Lightbox photos={PHOTOS} title="Наша ферма" start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export function FarmStrip() {
  return (
    <div className="not-prose">
      <div className="text-sm font-medium text-muted-foreground">Это мы</div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[q1, incubator, brooder].map((s, i) => <img key={s} src={s} alt={ALTS[[0, 1, 3][i] ?? 0]} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />)}
      </div>
    </div>
  );
}

export function FarmPhoto({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="not-prose my-4">
      <img src={src} alt={alt} loading="lazy" className="max-h-96 w-full rounded-xl object-cover" />
      <figcaption className="mt-1.5 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
