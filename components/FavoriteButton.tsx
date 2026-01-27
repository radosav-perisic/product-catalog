"use client";

import { useState } from "react";

type FavoriteButtonProps = {
    productId: string;
}

export default function FavoriteButton({productId} : FavoriteButtonProps) {
 const [isFavorite, setIsFavorite] = useState(false);
 return (
  <button
    onClick={() => setIsFavorite(prev => !prev)}
    className="text-sm text-blue-600"
  >
    {isFavorite ? "★ Favorited" : "☆ Favorite"}
  </button>
);
}
