import SectionHeading from "../components/SectionHeading";
import EnquiryLink from "../components/EnquiryLink";
import { currencies, pricingPackages, serviceRates, commercialPolicies, formatStartingPrice } from "../data/services";

export default function Pricing({ currency, onCurrencyChange, onEnquire }) {
  return <section id="pricing" tabIndex={-1} className="client-section pricing-section">
    <div className="section-shell">
      <SectionHeading label="Project pricing" title="A clear scope. A considered quote.">Choose a starting point for the conversation. Final pricing depends on your requirements, scope and technical complexity.</SectionHeading>
      <div className="pricing-controls"><label htmlFor="pricing-currency">Pricing currency</label><select id="pricing-currency" value={currency} onChange={event => onCurrencyChange(event.target.value)}>{currencies.map(code => <option key={code} value={code}>{code === "NGN" ? "NGN - Nigerian naira" : "USD - US dollar"}</option>)}</select></div>
      <p className="pricing-note" id="pricing-note">Every project starts with a quotation. Fixed-scope packages agree the deliverables before work begins; custom projects are quoted individually. Hosting, domains and third-party service costs are discussed separately.</p>
      <div className="pricing-grid" aria-describedby="pricing-note" aria-live="polite" aria-atomic="true">{pricingPackages.map(plan => <article className="pricing-card" key={plan.id}>
        <p className="package-type">{plan.type}</p><h3>{plan.title}</h3><p className="package-price">{formatStartingPrice(plan, currency)}</p><p>{plan.description}</p>
        <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
        <EnquiryLink serviceId={plan.serviceId} onEnquire={onEnquire}>Request a quote<span className="sr-only"> for {plan.title}</span></EnquiryLink>
      </article>)}</div>
      <details className="pricing-detail">
        <summary>Service-specific starting prices</summary>
        <p className="pricing-note">All amounts are starting prices. NGN and USD are independent commercial rates. Monthly maintenance is a recurring monthly service; its scope is agreed in your quotation.</p>
        <dl className="rate-list">{serviceRates.map(rate => <div key={rate.id}>
          <dt>{rate.title}</dt><dd>{formatStartingPrice(rate, currency)}</dd>
          <EnquiryLink serviceId={rate.serviceId} onEnquire={onEnquire} variant="secondary" icon={null} aria-label={`Enquire about ${rate.title}`}>Enquire</EnquiryLink>
        </div>)}</dl>
      </details>
      <details id="commercial-terms" className="pricing-detail">
        <summary>Payment and project terms</summary>
        <div className="payment-schedules"><p><strong>Small projects</strong>{commercialPolicies.smallPayment}</p><p><strong>Large projects</strong>{commercialPolicies.largePayment}</p></div>
        <p className="pricing-note">{commercialPolicies.classification}</p>
        <ul className="commercial-list">{commercialPolicies.terms.map(term => <li key={term}>{term}</li>)}</ul>
      </details>
    </div>
  </section>;
}
