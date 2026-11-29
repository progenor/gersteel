import { useState } from "react";
import useTranslation from "next-translate/useTranslation";

const catalogs = [
  { id: "thermobord", name: "Thermobord", file: "/catalogs/thermobord-ro.pdf" },
  { id: "opti", name: "OPTI", file: "/catalogs/opti-ro.pdf" },
  { id: "betobord", name: "Betobord", file: "/catalogs/betobord-ro.pdf" },
  { id: "betobord-ls", name: "Betobord LS", file: "/catalogs/betobord-ls-ro.pdf" },
];

const Bollards = () => {
  const { t } = useTranslation("common");
  const [activeCatalog, setActiveCatalog] = useState(catalogs[0]);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "120px 20px 40px 20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "25px" }}>
        {t("bollards")}
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {catalogs.map((cat) => {
          const isSelected = activeCatalog.id === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCatalog(cat)}
              style={{
                padding: "12px 22px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                borderRadius: "6px",
                border: "2px solid #007a3d",
                backgroundColor: isSelected ? "#007a3d" : "#ffffff",
                color: isSelected ? "#ffffff" : "#007a3d",
              }}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <a
          href={activeCatalog.file}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "#222222",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          {activeCatalog.name} – PDF open / download
        </a>
      </div>

      <iframe
        key={activeCatalog.file}
        src={activeCatalog.file}
        width="100%"
        height="850px"
        style={{ border: "1px solid #ccc", borderRadius: "6px" }}
        title={activeCatalog.name}
      />
    </div>
  );
};

export default Bollards;