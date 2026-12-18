import { test } from "node:test";
import assert from "node:assert/strict";
import {
  catalogue,
  categories,
  questions,
} from "../.next/contact-tests/data/services.js";

test("published service prices, ranges and identifiers match the approved catalogue", () => {
  assert.equal(catalogue.length, 12);
  assert.deepEqual(
    Object.fromEntries(catalogue.map(({ id, price }) => [id, price])),
    {
      starter: "£349",
      business: "£699",
      plus: "£1,199",
      maintenance: "£39/month",
      performance: "£99",
      accessibility: "£149",
      bugs: "£149–£299",
      react: "£300–£800",
      django: "£250–£500",
      testing: "£250–£600",
      migration: "£200–£500",
      custom: "Individually scoped and quoted.",
    }
  );
});

test("homepage starting prices and FAQ coverage", () => {
  assert.deepEqual(
    categories.map((item) => item.rate),
    ["From £349", "Request a quote", "From £99", "From £39/month"]
  );
  assert.equal(new Set(questions.map(([question]) => question)).size, 11);
});
