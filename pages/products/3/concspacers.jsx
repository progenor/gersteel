import useTranslation from "next-translate/useTranslation";

const PcStrands = () => {
  const { t } = useTranslation("product3");

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "120px 20px 40px 20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        {t("common:concretePlasticSpacers")}
      </h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <a
          href="/catalogs/katalogus-en.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            backgroundColor: "#007a3d",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          PDF Catalog open / download
        </a>
      </div>

      <iframe
        src="/catalogs/katalogus-en.pdf"
        width="100%"
        height="850px"
        style={{ border: "1px solid #ccc", borderRadius: "6px" }}
        title="Catalog"
      />
    </div>
  );
};

export default PcStrands;