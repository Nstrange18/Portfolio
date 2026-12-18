import { useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import { Icon } from "../components/Icon";

const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xpqqaaek", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setStatus(null);
      }, 5000);
    }
  };
  return (
    <section id="contact" tabIndex={-1} className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-background" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-130 w-130 rounded-full blur-3xl opacity-20 bg-blue-500/20" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-white/15" />
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Contact
          </h2>
          <div className="h-px flex-1 bg-white/15" />
        </div>

        <Motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2"
        >
          {/* Contact Info */}
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Let's connect</h3>
            <p className="text-foreground/60 mb-8 max-w-md">
              For development roles, collaborations or a project you would like to build, get in touch.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 border border-border text-foreground">
                  <Icon icon="tabler:mail" className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">Email</p>
                  <a href="mailto:nwubachukwuemelie@gmail.com" className="break-all text-foreground hover:text-foreground/80 transition">nwubachukwuemelie@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 border border-border text-foreground">
                  <Icon icon="tabler:brand-github" className="text-xl" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">GitHub</p>
                  <a href="https://github.com/Nstrange18" target="_blank" rel="noreferrer" className="break-all text-foreground hover:text-foreground/80 transition">Nstrange18</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-panel border border-border bg-white/5 p-6 backdrop-blur sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground/80">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-control border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground/80">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-control border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent transition"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground/80">Message</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  placeholder="How can I help you?"
                  className="w-full resize-none rounded-control border border-border bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent transition"
                ></textarea>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-control bg-white px-8 py-3 font-medium text-black transition hover:bg-white/90 active:scale-95 disabled:cursor-not-allowed disabled:bg-white/50 disabled:active:scale-100 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Icon icon="tabler:loader-2" className="animate-spin text-xl" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>

                {status === "success" && (
                  <p role="status" className="text-center text-sm text-success">
                    Message sent successfully! I'll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="text-center text-sm text-error">
                    Your message could not be sent. Please try again or email me directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Contact;
