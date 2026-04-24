"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Trash2, Copy } from "lucide-react";

const demoImages = [
  { id: "1", url: "https://static.wixstatic.com/media/92b63b_321783449c3f4aa39aaaf5577a61154f~mv2.jpeg", name: "strand-hytter-tingsaker.jpeg" },
  { id: "2", url: "https://static.wixstatic.com/media/92b63b_2be3f2fce42c481db88469e3b37d77de~mv2_d_6332_3194_s_4_2.jpeg", name: "panorama-tingsaker.jpeg" },
  { id: "3", url: "https://static.wixstatic.com/media/92b63b_0c114cc597074b2da8a94bc034890ec6~mv2_d_4992_3328_s_4_2.jpg", name: "aktiviteter-tingsaker.jpg" },
  { id: "4", url: "https://static.wixstatic.com/media/92b63b_140107f2fbe04e12b9178cba060fffc4~mv2.jpg", name: "lillesand-havn.jpg" },
  { id: "5", url: "https://static.wixstatic.com/media/92b63b_8dab46cd20e54be9b28b4287f39dd604~mv2.jpg", name: "campinggjester-tingsaker.jpg" },
  { id: "6", url: "https://static.wixstatic.com/media/92b63b_a66fa1746f5d49c5a25f5db778b9e156~mv2.jpeg", name: "strandhytter-tingsaker.jpeg" },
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
