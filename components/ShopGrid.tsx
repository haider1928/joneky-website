"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { type Collection, type Perfume, inCollection } from "@/lib/catalog";

export default function ShopGrid({ collections, perfumes }: { collections: Collection[]; perfumes: Perfume[] }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    if (c && collections.some((x) => x.slug === c)) setFilter(c);
  }, [collections]);

  const list = perfumes.filter((p) => filter === "all" || (filter === "elite" ? p.elite : inCollection(p, filter)));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  const options = [["all", "All"], ["elite", "Elite"], ...collections.map((c) => [c.slug, `${c.lead} ${c.name.toLowerCase()}`])];

  return (
    <>
      <div className="filters">
        {options.map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}
        <label>Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="count">{list.length} perfumes</p>
      <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </>
  );
}
