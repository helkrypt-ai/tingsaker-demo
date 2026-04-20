export default function AdminInnstillingerPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-[var(--color-forest)]">Innstillinger</h1>
        <p className="text-sm text-gray-500 mt-1">Administrer nettsidens innstillinger</p>
      </div>

      <div className="space-y-6">
        {/* Site settings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-[var(--color-forest)] mb-5">Generelt</h2>
          <div className="space-y-4">
            {[
              { label: "Nettstedsnavn", value: "Tingsaker Familiecamping" },
              { label: "Telefon", value: "+47 37 27 04 21" },
              { label: "E-post", value: "post@tingsakercamping.no" },
              { label: "Adresse", value: "Tingsakerbakken 2, 4790 Lillesand" },
              { label: "Visbook-URL", value: "https://reservations.visbook.com/8274" },
            ].map((field) => (
              <div key={field.label} className="grid grid-cols-3 gap-4 items-center">
                <label className="text-sm font-medium text-gray-600 col-span-1">
                  {field.label}
                </label>
                <input
                  defaultValue={field.value}
                  className="col-span-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Season settings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-[var(--color-forest)] mb-5">Sesonginformasjon</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Åpningsdato</label>
              <input
                type="date"
                defaultValue="2026-04-11"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Stengningsdato</label>
              <input
                type="date"
                defaultValue="2026-09-01"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
              />
            </div>
          </div>
        </div>

        {/* Admin account */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h2 className="font-semibold text-[var(--color-forest)] mb-5">Administratorkonto</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">E-post</label>
              <input
                defaultValue="demo@helkrypt.no"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">Nytt passord</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-teal)]"
              />
            </div>
          </div>
        </div>

        <button className="px-6 py-2.5 bg-[var(--color-teal)] text-white rounded-xl text-sm font-semibold hover:bg-[var(--color-teal-light)] transition-colors">
          Lagre endringer
        </button>
      </div>
    </div>
  );
}
