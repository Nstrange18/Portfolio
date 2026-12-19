import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Icon } from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import { services, timelines } from "../data/services";
import Turnstile from "../components/Turnstile";

const endpoint = "/api/contact";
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
  const [token, setToken] = useState("");
  const [securityError, setSecurityError] = useState("");
  const [challengeKey, setChallengeKey] = useState(0);
  const requestReference = useRef(null);
  const onToken = useCallback((value, error) => { setToken(value); setSecurityError(error); }, []);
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
    setStatus(previous => previous?.hold ? previous : null);
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (pending.current || status?.hold) return;
    const form = event.currentTarget;
    const invalid = validate(form, service);
    setErrors(invalid);
    setStatus(null);
    if (Object.keys(invalid).length) {
      toast.error("Please check the highlighted fields.");
      form.elements[Object.keys(invalid)[0]].focus();
      return;
    }
    const data = new FormData(form);
    if (data.get("_gotcha")) {
      setStatus({ type: "error", text: "Your enquiry could not be submitted. Please email me directly." });
      return;
    }
    if (!token) {
      setSecurityError("Complete the security check before sending.");
      toast.error("Complete the security check before sending.");
      document.getElementById("security-feedback")?.focus();
      return;
    }
    const payload = Object.fromEntries(["name", "email", "company", "budget", "message", "timeline", "_gotcha"].map(field => [field, String(data.get(field) || "").trim()]));
    payload.service = service;
    payload.currency = currency;
    const signature = JSON.stringify(payload);
    if (requestReference.current?.signature !== signature) requestReference.current = { signature, id: crypto.randomUUID() };
    payload.requestId = requestReference.current.id;
    payload.turnstileToken = token;
    const controller = new AbortController();
    pending.current = controller;
    setIsSubmitting(true);
    const notification = toast.loading("Sending your project enquiry…");
    const timeout = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(endpoint, { method: "POST", body: JSON.stringify(payload), headers: { Accept: "application/json", "Content-Type": "application/json" }, signal: controller.signal });
      const result = await response.json();
      if (response.ok && result.status === "accepted") {
        setStatus({ type: "success", text: result.message, reference: result.reference });
        toast.success("Enquiry accepted", { id: notification, description: "Check your inbox and spam/junk folder for your acknowledgement and my reply." });
        form.reset();
        onServiceChange("");
        requestReference.current = null;
      } else if (["partial", "processing", "uncertain"].includes(result.status)) {
        const text = result.message;
        setStatus({ type: "warning", text, reference: result.reference, hold: true });
        toast.warning("Delivery needs checking", { id: notification, description: text, duration: Infinity });
      } else {
        if (result.errors) setErrors(result.errors);
        const text = result.message || "Your enquiry could not be submitted. Please email Allen directly.";
        setStatus({ type: "error", text, reference: result.reference });
        toast.error("Enquiry needs attention", { id: notification, description: text });
        const invalidField = Object.keys(result.errors || {}).find(key => form.elements[key]);
        if (invalidField) form.elements[invalidField].focus();
      }
    } catch (error) {
      const text = `${error.name === "AbortError" ? "The request timed out." : "A connection error interrupted the request."} Delivery is uncertain. Please do not resubmit; email Allen directly.`;
      setStatus({ type: "warning", text, reference: payload.requestId, hold: true });
      toast.warning("Delivery needs checking", { id: notification, description: text, duration: Infinity });
    } finally {
      clearTimeout(timeout);
      pending.current = null;
      setToken("");
      setChallengeKey(previous => previous + 1);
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
      <Turnstile onToken={onToken} resetKey={challengeKey} />
      <p id="security-feedback" tabIndex={-1} className="field-help" role={securityError ? "alert" : undefined}>{securityError || "Protected by Cloudflare Turnstile."}</p>
      <p className="field-help">Your enquiry is processed by Cloudflare and sent through Brevo to Allen and to your email as an acknowledgement. Security checks use your IP address; rate-limit and duplicate records use keyed fingerprints and expire after 24 hours, with expired records removed on subsequent valid submissions. Enquiries are used to respond to your request, not for marketing. <a href="https://www.brevo.com/legal/privacypolicy/" target="_blank" rel="noreferrer">Brevo privacy policy</a> · <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Cloudflare privacy policy</a>. For access or deletion requests, email Allen directly.</p>
      <button type="submit" disabled={isSubmitting || status?.hold} data-submitting={isSubmitting} className="action-link action-primary submit-enquiry"><span className="submit-label">{isSubmitting ? "Sending enquiry…" : "Send project enquiry"}</span><Icon className="submit-arrow" icon="tabler:arrow-up-right" /><span className="submit-progress" aria-hidden="true" /></button>
      <div ref={feedback} tabIndex={-1} className="form-feedback" role={status?.type === "error" || status?.type === "warning" ? "alert" : "status"} aria-live={status?.type === "error" || status?.type === "warning" ? "assertive" : "polite"}>{status && <div className={`enquiry-result enquiry-result-${status.type}`}>
        <div>{status.type === "success" && <span className="result-success-mark" aria-hidden="true" />}<p className="result-state">{status.type === "success" ? "Submission accepted" : status.type === "warning" ? "Delivery update" : "Submission update"}</p><h3>{status.type === "success" ? "Thank you for sharing your idea." : status.type === "warning" ? "Delivery needs checking." : "Your enquiry needs attention."}</h3><p className="result-copy">{status.text}</p>{status.type === "success" && <p className="result-mail-note"><Icon icon="tabler:mail" /><span>Check your inbox and spam/junk folder for your acknowledgement and my reply.</span></p>}</div>
        {status.reference && <div className="result-reference"><div><p className="reference-label">Enquiry reference</p><code>{status.reference}</code></div><button type="button" className="copy-reference" onClick={async () => { try { await navigator.clipboard.writeText(status.reference); toast.success("Reference copied"); } catch { toast.error("Couldn't copy the reference", { description: "Please select and copy the reference shown here." }); } }}>Copy reference</button></div>}
      </div>}</div>
    </form>
  </div></section>;
}
