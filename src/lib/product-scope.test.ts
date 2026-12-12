import { describe, test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { optLeadSchema, PRODUCTS } from "../components/OptLeadForm";
import { MAX_ORDER_TEXT, MAX_URL, SITE_NAME } from "./contacts";
import { FARM_VISIT_POLICY } from "./farm-policy";

describe("Актуальная продукция", () => {
  test("Посещение фермы не разрешено", () => {
    strictEqual(FARM_VISIT_POLICY.allowed, false);
  });
  test("В оптовой заявке доступны только инкубационные яйца, перепелята и тушки", () => {
    deepStrictEqual([...PRODUCTS], [
      "Инкубационное яйцо",
      "Тушки перепела",
      "Суточные / подрощенные перепелята",
    ]);
  });

  test("Пищевые перепелиные яйца нельзя заказать", () => {
    const order = {
      name: "Покупатель",
      phone: "+79000000000",
      amount: 100,
      unit: "шт.",
      frequency: "1 раз в неделю",
    };
    strictEqual(optLeadSchema.safeParse({ ...order, products: ["Инкубационное яйцо"] }).success, true);
    strictEqual(optLeadSchema.safeParse({ ...order, products: ["Пищевое яйцо"] }).success, false);
  });

  test("Публичное название фермы — Перепела Ставрополья", () => {
    strictEqual(SITE_NAME, "Перепела Ставрополья");
  });

  test("MAX открывает профиль, предоставленный владельцем", () => {
    strictEqual(MAX_URL, "https://max.ru/u/f9LHodD0cOInz-kWvugspBCJdxjpSR3brjZ8TCKyzm56KnWlw3qsyqbt5hA");
  });

  test("Текст для MAX обозначает заказ и источник с сайта", () => {
    strictEqual(MAX_ORDER_TEXT.includes("Хочу заказать продукцию фермы"), true);
    strictEqual(MAX_ORDER_TEXT.includes("Заявка с сайта «Перепела Ставрополья»"), true);
  });
});