import { describe, test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { optLeadSchema, PRODUCTS } from "../components/OptLeadForm";
import { MAX_URL } from "./contacts";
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

  test("MAX открывает профиль, предоставленный владельцем", () => {
    strictEqual(MAX_URL, "https://max.ru/u/f9LHodD0cOInz-kWvugspBCJdxjpSR3brjZ8TCKyzm56KnWlw3qsyqbt5hA");
  });
});