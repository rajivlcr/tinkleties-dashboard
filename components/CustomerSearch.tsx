"use client";

import { useState } from "react";

export default function CustomerSearch({
  onSearch,
}: {
  onSearch: (value: string) => void;
}) {
  const [search, setSearch] = useState("");

  return (
    <input
      className="border p-2 rounded w-full mb-4"
      placeholder="Search Customer..."
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        onSearch(e.target.value);
      }}
    />
  );
}
