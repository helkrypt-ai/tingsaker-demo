"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Plus, Edit2, Trash2, Eye, Calendar } from "lucide-react";
import { blogPosts } from "@/data/posts";

export default function AdminBloggPage() {
  const locale = useLocale();
  const [posts] = useState(blogPosts);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--color-forest)]">Blogginnlegg</h1>
          <p className="text-sm text-gray-500 mt-1">{posts.length} innlegg publisert</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[var(--color-teal)] text-white rounded-xl text-sm font-medium hover:bg-[var(--color-teal-light)] transition-colors">
          <Plus className="w-4 h-4" />
          Nytt innlegg
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Tittel</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Kategori</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Publisert</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Lesetid</th>
                <th className="text-right px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Handlinger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-[var(--color-forest)]">{post.title.no}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{post.excerpt.no.slice(0, 60)}...</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-[var(--color-teal)]/10 text-[var(--color-teal)] rounded-full text-xs font-medium">
                      {post.category.no}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.publishedAt).toLocaleDateString("nb-NO", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{post.readTime} min</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        href={`/${locale}/blogg/${post.slug}`}
                        className="p-1.5 text-gray-400 hover:text-[var(--color-teal)] hover:bg-gray-100 rounded-lg transition-colors"
                        title="Se innlegg"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button className="p-1.5 text-gray-400 hover:text-[var(--color-teal)] hover:bg-gray-100 rounded-lg transition-colors" title="Rediger">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Slett">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New post editor preview */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-semibold text-[var(--color-forest)] mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nytt innlegg (eksempel)
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Tittel på innlegget..."
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
          />
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 flex items-center gap-2 border-b border-gray-200">
              {["B", "I", "H2", "H3", "Link", "Bilde"].map((btn) => (
                <button
                  key={btn}
                  className="px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-200 rounded transition-colors"
                >
                  {btn}
                </button>
              ))}
            </div>
            <textarea
              rows={6}
              placeholder="Skriv innholdet ditt her... (Tiptap rich editor ville vært her i produksjon)"
              className="w-full px-4 py-3 text-sm focus:outline-none resize-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2 bg-[var(--color-teal)] text-white rounded-xl text-sm font-medium hover:bg-[var(--color-teal-light)] transition-colors">
              Publiser
            </button>
            <button className="px-5 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              Lagre utkast
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
