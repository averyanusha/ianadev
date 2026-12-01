import { useTranslations } from "next-intl";

export default function LegalPage() {
  const t = useTranslations('legal');
  const legal = t.raw('sections') as Record<string, string | Record <string, string>>;
  return (
    <div className="container">
      <h1 className="section-title">{t('title')}</h1>
      {Object.entries(legal).filter(([key]) => key !== 'title').map(([sectorId, sector]) => {
        const lines = sector as Record<string, string>;
        return(
          <div className="" key={sectorId}>
            <h2 className="">{lines.title}</h2>
            {Object.entries(lines).filter(([key]) => key !== 'title').map(([lineId, lineText]) => {
              return (
                <p className="section-subtitle" key={lineId}>{lineText}</p>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}