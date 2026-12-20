import SectionHeading from "../components/SectionHeading";
import EnquiryLink from "../components/EnquiryLink";
import SelectionIndicator from "../components/SelectionIndicator";
import AnimatedPrice from "../components/AnimatedPrice";
import { currencies, pricingPackages, serviceRates, commercialPolicies, formatStartingPrice } from "../data/services";

export default function Pricing({ currency, onCurrencyChange, onEnquire }) {
  return <section id="pricing" tabIndex={-1} className="client-section pricing-section">
    <div className="section-shell">
      <SectionHeading label="Project pricing" title="A clear scope. A considered quote.">Choose a starting point for the conversation. Final pricing depends on your requirements, scope and technical complexity.</SectionHeading>
      <fieldset id="pricing-currency" className="pricing-controls"><legend>Pricing currency</legend><div className="currency-options">{currencies.map(code => <label key={code} className="selection-option currency-option"><input className="currency-input" type="radio" name="pricing-currency" value={code} checked={currency === code} onChange={() => onCurrencyChange(code)} /><span className="currency-label">{code}<span className="sr-only">{code === "NGN" ? " - Nigerian naira" : " - US dollar"}</span></span>{currency === code && <SelectionIndicator id="pricing-currency-indicator" />}</label>)}</div></fieldset>
      <p className="pricing-note" id="pricing-note">Every project starts with a quotation. Fixed-scope packages agree the deliverables before work begins; custom projects are quoted individually. Hosting, domains and third-party service costs are discussed separately.</p>
      <div className="pricing-grid" aria-describedby="pricing-note" aria-live="polite" aria-atomic="true">{pricingPackages.map(plan => <article className="pricing-card" key={plan.id}>
        <p className="package-type">{plan.type}</p><h3>{plan.title}</h3><p className="package-price"><AnimatedPrice value={formatStartingPrice(plan, currency)} currency={currency} /></p><p>{plan.description}</p>
        <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
        <EnquiryLink serviceId={plan.serviceId} onEnquire={onEnquire}>Request a quote<span className="sr-only"> for {plan.title}</span></EnquiryLink>
      </article>)}</div>
      <details className="pricing-detail">
        <summary>Service-specific starting prices</summary>
        <p className="pricing-note">All amounts are starting prices. NGN and USD are independent commercial rates. Monthly maintenance is a recurring monthly service; its scope is agreed in your quotation.</p>
        <dl className="rate-list">{serviceRates.map(rate => <div key={rate.id}>
          <dt>{rate.title}</dt><dd><AnimatedPrice value={formatStartingPrice(rate, currency)} currency={currency} /></dd>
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
