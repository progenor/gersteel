import styy from "../../../styles/generalPage.module.scss";
import useTranslation from "next-translate/useTranslation";

const catalogs = [
  {
    titleKey: "type7531",
    files: {
      en: "type_7531_en.pdf",
      hu: "type_7531_en.pdf",
      ro: "tip_7531_ro.pdf",
    },
  },
  {
    titleKey: "profiledTube",
    files: {
      en: "Type_Tie_rod_en.pdf",
      hu: "Type_Tie_rod_en.pdf",
      ro: "Teava_rectangulara_striat_ro.pdf",
    },
  },
];

const Rcp = () => {
  const { t, lang } = useTranslation("product5");

  return (
    <div className={styy.main_container}>
      <div className={styy.container}>
        <h1>{t("common:rectengualrCavityPipes")}</h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            alignItems: "start",
            gap: "1.5rem",
          }}
        >
          {catalogs.map((item) => {
            const fileName = item.files[lang] || item.files.en;
            const catalog = `/catalogs/${fileName}`;

            return (
              <section key={item.titleKey} style={{ minWidth: 0 }}>
                <h2
                  style={{
                    fontWeight: 700,
                    borderBottom: "2px solid #006b38",
                    paddingBottom: "0.5rem",
                  }}
                >
                  {t(item.titleKey)}
                </h2>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginBottom: "0.75rem",
                    padding: "0.6rem",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    backgroundColor: "#f5f5f5",
                  }}
                >
                  <strong style={{ marginRight: "auto", overflowWrap: "anywhere" }}>
                    {fileName.replace(/\.pdf$/i, "")}
                  </strong>
                  <a
                    href={catalog}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "0.4rem 0.65rem",
                      borderRadius: "4px",
                      backgroundColor: "#006b38",
                      color: "#fff",
                      textDecoration: "none",
                    }}
                  >
                    {t("openPdf")}
                  </a>
                  <a
                    href={catalog}
                    download={fileName}
                    style={{
                      padding: "0.4rem 0.65rem",
                      borderRadius: "4px",
                      backgroundColor: "#006b38",
                      color: "#fff",
                      textDecoration: "none",
                    }}
                  >
                    {t("downloadPdf")}
                  </a>
                </div>
                <iframe
                  src={catalog}
                  width="100%"
                  height="800"
                  style={{ display: "block", border: "1px solid #ccc", borderRadius: "6px" }}
                  title={t(item.titleKey)}
                />
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Rcp;
