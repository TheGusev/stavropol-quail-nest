import { test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { birdGalleryCovers } from "./bird-gallery";

test("Лента показывает одну обложку породы, а не повторяющиеся карточки всех её фото", () => {
  deepStrictEqual(birdGalleryCovers({
    "Феникс золотистый": ["gold-1.jpg", "gold-2.jpg"],
    "Техас утяжелённый (белый)": ["texas-1.jpg", "texas-2.jpg"],
    "Без фотографии": [],
  }), [
    { breed: "Феникс золотистый", src: "gold-1.jpg", idx: 0 },
    { breed: "Техас утяжелённый (белый)", src: "texas-1.jpg", idx: 0 },
  ]);
});