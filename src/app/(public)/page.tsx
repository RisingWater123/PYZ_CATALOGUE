import { SetupNotice } from "@/components/ui/setup-notice";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">PYZ Enterprises</p>
          <h1>Communications equipment catalogue</h1>
          <p className="hero__intro">
            Explore catalogue listings for communications equipment and related products.
          </p>
          <div className="hero__actions">
            <Button
              className="inert-action"
              type="button"
              disabled
              title="Inquiry handling is not configured yet"
            >
              Request for quotation
            </Button>
          </div>
        </div>
        <div className="hero__visual" aria-label="Catalogue feature area">
          <div className="visual-frame">
            <span className="visual-frame__caption">Catalogue image area</span>
          </div>
          <span className="visual-index">01 / 01</span>
        </div>
      </section>
      <section className="catalog-intro" aria-labelledby="catalogue-heading">
        <div>
          <p className="eyebrow">Browse the catalogue</p>
          <h2 id="catalogue-heading">Product catalogue</h2>
        </div>
        <p>
          Catalogue listings will appear here when the approved data and publishing workflow are
          connected.
        </p>
      </section>
      <SetupNotice>Published catalogue data is not connected in this environment yet.</SetupNotice>
    </>
  );
}
