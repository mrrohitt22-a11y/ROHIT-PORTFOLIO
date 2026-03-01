import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { insforge } from "@/lib/insforge";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      type: formData.get("type"),
      message: formData.get("message"),
    };

    try {
      // 1. Save data to Insforge Database
      const { error } = await insforge.database.postgrest.from("contacts").insert([data]);

      if (error) {
        throw error;
      }

      // 2. Send Email via FormSubmit to mrrohitt22@gmail.com
      try {
        await fetch("https://formsubmit.co/ajax/mrrohitt22@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            type: data.type,
            message: data.message,
            _subject: `New Lead from ${data.name} on Your Portfolio!`,
          }),
        });
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
        // We don't throw this error to the user because the data was already saved in Insforge.
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      console.error("Insforge Error:", err);
      // If table doesnt exist, it will throw an error. We show it to user to guide them.
      setErrorMsg(err.message || "Something went wrong. Have you created the 'contacts' table in Insforge?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-body">Get In Touch</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black mt-4 text-gradient">Let's Build Together</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 font-body">
            Ready to build your digital empire? Let's make it happen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card p-12 text-center"
            >
              <CheckCircle size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-foreground font-heading font-bold text-2xl mb-2">Message Sent!</h3>
              <p className="text-muted-foreground font-body">Data stored successfully in Insforge database.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div>
                <input name="name" type="text" placeholder="Your Name" required className="glowing-input w-full" disabled={loading} />
              </div>
              <div>
                <input name="email" type="email" placeholder="Email Address" required className="glowing-input w-full" disabled={loading} />
              </div>
              <div>
                <select name="type" required className="glowing-input w-full appearance-none" defaultValue="" disabled={loading}>
                  <option value="" disabled>What best describes you?</option>
                  <option value="USA Client">USA Client</option>
                  <option value="Indian Startup">Indian Startup</option>
                  <option value="Investor">Investor</option>
                  <option value="Agency">Agency</option>
                  <option value="SaaS Owner">SaaS Owner</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <textarea name="message" placeholder="Tell me about your project..." rows={4} required className="glowing-input w-full resize-none" disabled={loading} />
              </div>

              {errorMsg && (
                <div className="text-red-500 text-sm p-3 bg-red-500/10 border border-red-500/20 rounded-md">
                  {errorMsg}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-cta w-full flex items-center justify-center gap-2">
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
