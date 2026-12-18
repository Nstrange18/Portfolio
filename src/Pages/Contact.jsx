import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import { services, timelines } from "../data/services";

const endpoint = "https://formspree.io/f/xpqqaaek";
const emailAddress = "nwubachukwuemelie@gmail.com";

function validate(form, service) {
  const values = Object.fromEntries(new FormData(form));
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name (at least 2 characters).";
  if (!form.elements.email.validity.valid || !values.email.trim()) errors.email = "Enter a valid email address.";
  if (![...services.map(item => item.id), "career-other"].includes(service)) errors.service = "Choose the service you need, or select a career enquiry.";
  if (values.budget.trim().length < 2) errors.budget = "Enter an estimated budget and currency, or write Not sure yet.";
  if (!timelines.includes(values.timeline)) errors.timeline = "Choose your preferred timeline.";
  if (values.message.trim().length < 20) errors.message = "Describe your project in at least 20 characters.";
  return errors;
}

export default function Contact({ service, onServiceChange, currency }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const pending = useRef(null);
  const feedback = useRef(null);

  useEffect(() => () => pending.current?.abort(), []);

  const clearError = event => {
    const field = event.target.name;
    setErrors(previous => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
    setStatus(null);
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const invalid = validate(form, service);
    setErrors(invalid);
    setStatus(null);
    if (Object.keys(invalid).length) {
      form.elements[Object.keys(invalid)[0]].focus();
      return;
    }
    const data = new FormData(form);
    if (data.get("_gotcha")) {
      setStatus({ type: "error", text: "Your enquiry could not be submitted. Please email me directly." });
      return;
    }
    data.set("service", services.find(item => item.id === service)?.title || "Career or other enquiry");
    data.set("service_id", service);
    data.set("preferred_currency", currency);
    data.set("_subject", "Strange Codes project enquiry");
    for (const field of ["name", "email", "company", "budget", "message"]) data.set(field, String(data.get(field) || "").trim());
    const controller = new AbortController();
    pending.current = controller;
    setIsSubmitting(true);
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: controller.signal });
      if (!response.ok) {
        setStatus({ type: "error", text: response.status === 429
          ? "Too many attempts. Please wait a few minutes before trying again, or email me directly."
          : "Your enquiry could not be submitted. Your details are still here; please try again or email me directly." });
      } else {
        setStatus({ type: "success", text: "Your enquiry was accepted by the contact service. Thank you for sharing your idea. You can also reach me directly by email." });
        form.reset();
        onServiceChange("");
      }
    } catch (error) {
      setStatus({ type: "error", text: error.name === "AbortError"
        ? "The request timed out. Delivery is uncertain. Please email me directly before retrying."
        : "A connection error interrupted the request. Delivery is uncertain. Your details are still here; please email me directly or try again." });
    } finally {
      clearTimeout(timeout);
      pending.current = null;
      setIsSubmitting(false);
      feedback.current?.focus();
    }
  };

  // A service card can fill this field without firing the select's input event.
  const displayedErrors = { ...errors };
  if (services.some(item => item.id === service) || service === "career-other") delete displayedErrors.service;
  const fieldProps = name => ({ "aria-invalid": displayedErrors[name] ? true : undefined, "aria-describedby": [displayedErrors[name] && `${name}-error`, name === "budget" && "budget-help", name === "message" && "message-help"].filter(Boolean).join(" ") || undefined });
  const errorText = name => displayedErrors[name] && <p id={`${name}-error`} className="field-error">{displayedErrors[name]}</p>;

  return <section id="contact" tabIndex={-1} className="client-section contact-section"><div className="section-shell enquiry-layout">
    <div className="enquiry-intro"><SectionHeading label="Start a project" title="Tell me what you have in mind.">Share the problem, the people you want to reach and what a useful result would look like. It's fine if you're still figuring out the details.</SectionHeading>
      <p className="contact-copy">For Nigerian and international projects, collaborations or full-time and remote opportunities, you can use this form or contact me directly.</p>
      <a className="contact-email" href={`mailto:${emailAddress}`}>{emailAddress}</a>
      <div className="contact-socials"><a href="https://github.com/Nstrange18" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/allen-nwuba-96941230b/" target="_blank" rel="noreferrer">LinkedIn</a><a href="/Nwuba_Allen_Full_Stack_Developer_CV.pdf" download>Download CV</a></div>
      <p className="contact-copy">Please share a brief overview. Avoid sending passwords, credentials or sensitive personal information.</p>
    </div>
    <form className="enquiry-form" onSubmit={handleSubmit} onInput={clearError} noValidate aria-label="Project enquiry" aria-busy={isSubmitting}>
      <p className="form-intro">All fields are required except company name. You can enter “Not sure yet” for your budget.</p>
      {Object.keys(displayedErrors).length > 0 && <p role="alert" className="field-error">Please check the highlighted fields before sending your enquiry.</p>}
      <fieldset disabled={isSubmitting} className="form-fields"><legend className="sr-only">Your project details</legend>
        <div><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={120} {...fieldProps("name")} />{errorText("name")}</div>
        <div><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} {...fieldProps("email")} />{errorText("email")}</div>
        <div className="field-full"><label htmlFor="company">Company name <span>(optional)</span></label><input id="company" name="company" autoComplete="organization" maxLength={160} /></div>
        <div className="field-full"><label htmlFor="service">Required service</label><select id="service" name="service" value={service} onChange={event => { onServiceChange(event.target.value); clearError(event); }} required {...fieldProps("service")}><option value="">Select a service</option>{services.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}<option value="career-other">Career opportunity / other enquiry</option></select>{errorText("service")}</div>
        <div><label htmlFor="budget">Estimated budget</label><input id="budget" name="budget" required maxLength={100} placeholder="Amount + currency, or not sure yet" {...fieldProps("budget")} /><p id="budget-help" className="field-help">Include NGN, USD or your preferred currency. For career enquiries, enter N/A.</p>{errorText("budget")}</div>
        <div><label htmlFor="timeline">Preferred timeline</label><select id="timeline" name="timeline" required {...fieldProps("timeline")}><option value="">Select a timeline</option>{timelines.map(item => <option key={item} value={item}>{item}</option>)}</select>{errorText("timeline")}</div>
        <div className="field-full"><label htmlFor="message">Project description</label><textarea id="message" name="message" required minLength={20} maxLength={5000} rows={6} {...fieldProps("message")} /><p id="message-help" className="field-help">Include your goal, main features and any useful reference links. 20-5,000 characters.</p>{errorText("message")}</div>
        <div className="form-trap" aria-hidden="true"><label htmlFor="website-check">Leave this field empty</label><input id="website-check" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" /></div>
      </fieldset>
      <p className="field-help">Your details are sent through Formspree to handle this enquiry. <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">Formspree privacy policy</a>.</p>
      <button type="submit" disabled={isSubmitting} className="action-link action-primary submit-enquiry">{isSubmitting ? <><Icon icon="tabler:loader-2" className="animate-spin" />Sending enquiry...</> : <>Send project enquiry<Icon icon="tabler:arrow-up-right" /></>}</button>
      <div ref={feedback} tabIndex={-1} className="form-feedback" role={status?.type === "error" ? "alert" : "status"} aria-live={status?.type === "error" ? "assertive" : "polite"}>{status && <p className={status.type === "error" ? "field-error" : "text-success"}>{status.text}</p>}</div>
    </form>
  </div></section>;
}
