import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiPackage } from "react-icons/fi";
import useTranslation from "next-translate/useTranslation";
import sty from "./bollards.module.scss";

const catalogs = [
  { id: "thermobord", name: "Thermobord", file: "/catalogs/thermobord-ro.pdf" },
  { id: "opti", name: "OPTI", file: "/catalogs/opti-ro.pdf" },
  { id: "betobord", name: "Betobord", file: "/catalogs/betobord-ro.pdf" },
  { id: "betobord-ls", name: "Betobord LS", file: "/catalogs/betobord-ls-ro.pdf" },
];

const Bollards = () => {
  const { t: tCommon } = useTranslation("common");
  const { t } = useTranslation("product4");
  const [activeCatalog, setActiveCatalog] = useState(catalogs[0]);

  return (
    <div className={sty.page}>
      <div className={sty.content}>
        <header className={sty.hero}>
          <div className={sty.heroCopy}>
            <p className={sty.eyebrow}>{t("catalogEyebrow")}</p>
            <h1>{tCommon("bollards")}</h1>
            <p className={sty.intro}>{t("catalogIntro")}</p>
            <div className={sty.catalogCount}>
              <FiPackage aria-hidden="true" />
              <span>{t("catalogCount", { count: catalogs.length })}</span>
            </div>
          </div>
          <div className={sty.logoFrame}>
            <Image
              src="/assets/images/bauhaus_logo.png"
              width={200}
              height={200}
              alt="Bauhaus"
              priority
            />
          </div>
        </header>

        <section className={sty.catalogSection} aria-labelledby="catalog-title">
          <div className={sty.sectionHeading}>
            <div>
              <p className={sty.eyebrow}>{t("catalogsEyebrow")}</p>
              <h2 id="catalog-title">{t("chooseCatalog")}</h2>
            </div>
            <p>{t("catalogInstruction")}</p>
          </div>

          <div className={sty.catalogGrid}>
            {catalogs.map((catalog) => {
              const isSelected = activeCatalog.id === catalog.id;

              return (
                <button
                  className={`${sty.catalogCard} ${
                    isSelected ? sty.selected : ""
                  }`}
                  key={catalog.id}
                  type="button"
                  onClick={() => setActiveCatalog(catalog)}
                  aria-pressed={isSelected}
                >
                  <span className={sty.catalogIcon}>
                    <FiPackage aria-hidden="true" />
                  </span>
                  <span className={sty.catalogName}>{catalog.name}</span>
                  {isSelected ? (
                    <span className={sty.selectedLabel}>
                      {t("selectedCatalog")}
                    </span>
                  ) : (
                    <span className={sty.cardHint}>{t("viewCatalog")}</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className={sty.viewerSection} aria-label={activeCatalog.name}>
          <div className={sty.viewerHeading}>
            <div>
              <p className={sty.eyebrow}>{t("selectedCatalog")}</p>
              <h2>{activeCatalog.name}</h2>
            </div>
            <a
              className={sty.downloadLink}
              href={activeCatalog.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("openCatalog")}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <iframe
            key={activeCatalog.file}
            className={sty.catalogViewer}
            src={activeCatalog.file}
            title={`${activeCatalog.name} – ${t("catalogPdf")}`}
          />
        </section>
      </div>
    </div>
  );
};

export default Bollards;