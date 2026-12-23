import type { ReactNode } from "react";

/** Une page légale : résumé en tête, puis des sections numérotées. Même mise en page dans toutes les langues. */
export type SectionLegale = { readonly titre: string; readonly contenu: ReactNode };

export type PageLegaleProps = {
  readonly langue: "fr" | "en";
  readonly titre: string;
  readonly miseAJour: string;
  readonly retour: string;
  readonly autreLangue: { readonly href: string; readonly libelle: string };
  readonly resume: { readonly titre: string; readonly points: readonly ReactNode[] };
  readonly sections: readonly SectionLegale[];
};

export function Liste({ points }: { points: readonly ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {points.map((point, i) => <li key={i}>{point}</li>)}
    </ul>
  );
}

/** Tableau lisible sur téléphone : chaque ligne devient un bloc sous 640 px. */
export function Tableau({ colonnes, lignes }: { colonnes: readonly string[]; lignes: readonly (readonly ReactNode[])[] }) {
  return (
    <table className="w-full text-left block sm:table">
      <thead className="hidden sm:table-header-group">
        <tr>{colonnes.map((c) => <th key={c} scope="col" className="py-2 pr-4 border-b-2 border-gray-300 font-semibold">{c}</th>)}</tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {lignes.map((ligne, i) => (
          <tr key={i} className="block sm:table-row border-b border-gray-200 py-3 sm:py-0">
            {ligne.map((cellule, j) => (
              <td key={j} className={`block sm:table-cell sm:py-3 pr-4 align-top ${j === 0 ? "font-semibold" : ""}`}>
                {j > 0 && <span className="sm:hidden text-gray-500">{colonnes[j]} : </span>}
                {cellule}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Lien({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="text-orange-700 underline hover:text-orange-800">{children}</a>;
}

export function PageLegale({ langue, titre, miseAJour, retour, autreLangue, resume, sections }: PageLegaleProps) {
  return (
    <main lang={langue} className="min-h-screen bg-white text-gray-800 leading-relaxed">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        <nav className="flex flex-wrap justify-between gap-3 mb-8">
          <Lien href="/">{retour}</Lien>
          <Lien href={autreLangue.href}>{autreLangue.libelle}</Lien>
        </nav>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{titre}</h1>
        <p className="text-sm text-gray-500 mb-8">{miseAJour}</p>
        <section className="bg-orange-50 rounded-2xl p-6 mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">{resume.titre}</h2>
          <Liste points={resume.points} />
        </section>
        {sections.map((section, i) => (
          <section key={section.titre} className="mb-10 space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">{i + 1}. {section.titre}</h2>
            {section.contenu}
          </section>
        ))}
      </div>
    </main>
  );
}
