"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Trash2, Copy } from "lucide-react";

const demoImages = [
  { id: "1", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&q=70", name: "strand-hytte-1.jpg" },
  { id: "2", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=70", name: "fjord-utsikt.jpg" },
  { id: "3", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=70", name: "kajak-aktivitet.jpg" },
  { id: "4", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=70", name: "strand-solnedgang.jpg" },
  { id: "5", url: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400&q=70", name: "camping-natt.jpg" },
  { id: "6", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400&q=70", name: "familie-camping.jpg" },
];

export default function AdminBilderPage() {
  const [images] = useState(demoImages);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--color-forest)]">Bildearkiv</h1>
          <p className="text-sm text-gray-500 mt-1">{images.length} bilder</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[var(--color-teal)] text-white rounded-xl text-sm font-medium hover:bg-[var(--color-teal-light)] transition-colors">
          <Upload className="w-4 h-4" />
          Last opp bilder
        </button>
      </div>

      {/* Upload zone */}
      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center mb-8 hover:border-[var(--color-teal)] transition-colors cursor-pointer">
        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
        <p className="text-sm font-medium text-gray-600">Dra og slipp bilder her, eller klikk for å velge</p>
        <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP – maks 10 MB per fil</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="group relative bg-gray-100 rounded-xl overflow-hidden aspect-square">
            <Image
              src={img.url}
              alt={img.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors" title="Kopier URL">
                <Copy className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-red-500/50 transition-colors" title="Slett">
                <Trash2 className="w-4 h-4 text-white" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-xs text-white truncate">{img.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
