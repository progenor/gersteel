import Link from "next/link";
import Image from "next/image";
import sty from "../styles/home.module.scss";
import useTranslation from "next-translate/useTranslation";

function HomeComp() {
  const { t } = useTranslation("common");
  const { t: tHome } = useTranslation("home");

  return (
    <>
      <section className={sty.hero} id="home">
        <div className={sty.heroOverlay} />
        <div className={sty.heroContent}>
          <p className={sty.eyebrow}>{tHome("heroEyebrow")}</p>
          <h1>{tHome("heroTitle")}</h1>
          <p className={sty.heroText}>{tHome("heroText")}</p>
          <div className={sty.heroActions}>
            <a className={sty.primaryAction} href="#products">
              {tHome("viewProducts")}
              <span aria-hidden="true">→</span>
            </a>
            <Link className={sty.secondaryAction} href="/Contact">
              {t("contact")}
            </Link>
          </div>
        </div>
      </section>

      <section className={sty.productsSection} id="products">
        <div className={sty.sectionHeading}>
          <div>
            <p className={sty.eyebrowDark}>{tHome("catalogEyebrow")}</p>
            <h2>{tHome("catalogTitle")}</h2>
          </div>
          <p>{tHome("catalogText")}</p>
        </div>

        <div className={sty.productGrid}>
          <ProductCard
            title={t("prestestingSteelSpringWires")}
            img="/assets/images/wires.png"
            links={[
              ["/products/1/pcstrands", t("pcStrands")],
              ["/products/1/pcwires", t("pcWires")],
              ["/products/1/springwires", t("springWires")],
            ]}
          />
          <ProductCard
            title={t("corrugatedPipesAndDucts")}
            img="/assets/images/corrugated_pipe.png"
            links={[
              ["/products/5/rccp", t("roundCorrugatedCavityPipes")],
              ["/products/5/rlw", t("roundLongitudinallyWelded")],
              ["/products/5/rcp", t("rectengualrCavityPipes")],
              ["/products/5/shs", t("shutteringSystems")],
              ["/products/5/vft", t("voidFormingTubess")],
            ]}
          />
          <ProductCard
            title={t("concretePlasticSpacers")}
            img="/assets/images/conc_plas_spacer.png"
            href="/products/3/concspacers"
          />
          <ProductCard
            title={t("pvcSheatsAndLeveling")}
            img="/assets/images/pvcSheat.png"
            links={[
              ["/products/6/pvcsheets", t("pvcSheats")],
              ["/products/6/lps", t("levelingPlasticSpacers")],
              ["/products/6/lpss", `${t("levelingPlasticSpacers")} 2`],
            ]}
          />
          <ProductCard
            title={t("steelGrindingBalls")}
            img="/assets/images/balls.png"
            href="/products/7/grindingballs"
          />
          <ProductCard
            title={t("pfoils")}
            img="/assets/images/pfoil.png"
            href="/products/2/pfoil"
          />
          <ProductCard
            title={t("postTensioning")}
            img="/assets/images/pt.png"
            href="/products/8/pt"
          />
          <ProductCard
            title={t("bollards")}
            img="/assets/images/bauhaus_logo.png"
            href="/products/4/bollards"
          />
        </div>
      </section>
    </>
  );
}

function ProductCard({ title, img, href, links }) {
  const { t } = useTranslation("common");

  return (
    <article className={sty.productCard}>
      <div className={sty.cardImage}>
        <Image src={img} alt={title} width={480} height={320} />
      </div>
      <div className={sty.cardBody}>
        <h3>{title}</h3>
        {links ? (
          <div className={sty.cardLinks}>
            {links.map(([link, label]) => (
              <Link href={link} key={link}>
                {label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        ) : (
          <Link className={sty.cardCta} href={href}>
            {t("read_more")}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}

export default HomeComp;
