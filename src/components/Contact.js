import React, { useState, useRef, useEffect } from "react";

// ------------------------------------------------------------------
//  Configuración de Contacto y Cloudflare Turnstile
//  El envío se procesa en el servidor (/api/contact.php), donde se
//  valida el token de Turnstile con la Secret Key y se despacha el
//  correo desde no-reply@ultradesk.cl hacia guillermo.a.reyes.c@gmail.com.
// ------------------------------------------------------------------
const TURNSTILE_SITE_KEY = "0x4AAAAAAGp2Pfv-FYdmn0MF";
const CONTACT_ENDPOINT = "/api/contact.php";

// Único canal de contacto
const CONTACT_EMAIL = "guillermo.a.reyes.c@gmail.com";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Campo honeypot invisible para bots
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const turnstileContainerRef = useRef(null);
  const turnstileWidgetIdRef = useRef(null);
  const formStartedAtRef = useRef(Date.now());

  const isLocalhost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");

  useEffect(() => {
    let cancelled = false;
    let pollTimer = null;

    function mountTurnstile() {
      if (
        cancelled ||
        !turnstileContainerRef.current ||
        turnstileWidgetIdRef.current !== null ||
        !window.turnstile
      ) {
        return false;
      }

      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          callback: (token) => {
            setTurnstileToken(token);
            setError("");
          },
          "expired-callback": () => {
            setTurnstileToken("");
          },
          "error-callback": () => {
            setTurnstileToken("");
          },
        }
      );
      return true;
    }

    if (!mountTurnstile()) {
      pollTimer = setInterval(() => {
        if (mountTurnstile() && pollTimer) {
          clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 250);
    }

    return () => {
      cancelled = true;
      if (pollTimer) clearInterval(pollTimer);
      if (window.turnstile && turnstileWidgetIdRef.current !== null) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch (err) {
          // Ignorar errores de limpieza si el widget ya fue desmontado
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  function resetTurnstile() {
    setTurnstileToken("");
    if (window.turnstile && turnstileWidgetIdRef.current !== null) {
      try {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      } catch (err) {
        // Ignorar si no está disponible
      }
    }
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!isLocalhost && !turnstileToken) {
      setError("Completa la verificación de seguridad antes de enviar.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          website: formData.website,
          formStartedAt: formStartedAtRef.current,
          cf_turnstile_response: turnstileToken,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || !data.ok) {
        throw new Error(
          (data && data.error) ||
            "No se pudo enviar el mensaje. Intenta de nuevo o escríbeme directamente."
        );
      }

      setSent(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      formStartedAtRef.current = Date.now();
      resetTurnstile();
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      console.error(err);
      setError(
        err.message ||
          "No se pudo enviar. Intenta de nuevo o escríbeme directamente."
      );
      resetTurnstile();
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Campo honeypot oculto para atrapar bots automatizados */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-field">Sitio web</label>
        <input
          id="website-field"
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-400 text-xs font-medium mb-1.5">Nombre</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Tu nombre"

            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2.5 text-white caret-cyan-400 text-sm placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs font-medium mb-1.5">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="tu@email.com"
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-200 text-sm placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
          />
        </div>
      </div>
      <div>
        <label className="block text-gray-400 text-xs font-medium mb-1.5">Asunto</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-200 text-sm placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
        />
      </div>
      <div>
        <label className="block text-gray-400 text-xs font-medium mb-1.5">Mensaje</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Escribe tu mensaje aquí..."
          className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-200 text-sm placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all resize-none"
        />
      </div>

      {/* Widget de verificación Cloudflare Turnstile */}
      <div className="flex justify-center pt-1">
        <div ref={turnstileContainerRef} />
      </div>

      {error && (
        <p className="text-red-400 text-xs text-center bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={sending || (!isLocalhost && !turnstileToken)}
        className="w-full py-3 px-6 rounded-lg text-white font-medium text-sm transition-all duration-300 bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {sending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Enviando...
          </span>
        ) : sent ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            ¡Mensaje enviado!
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Enviar Mensaje
          </span>
        )}
      </button>
      <p className="text-gray-600 text-xs text-center mt-2">
        Tu mensaje llega directo a mi correo. También puedes escribir a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-400 hover:underline">{CONTACT_EMAIL}</a>
      </p>
    </form>
  );
}

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800/30 to-gray-900" />

      <div className="relative container px-5 mx-auto">
        {/* Encabezado */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-900/20 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-mono tracking-wider mb-4">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            Contacto
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Hablemos
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            ¿Tienes un proyecto en mente? ¿Una oportunidad laboral? Escríbeme.
          </p>
        </div>

        {/* Layout de dos columnas */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Información de contacto - columna izquierda */}
          <div className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Tarjeta de info */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Información</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Ubicación</p>
                    <p className="text-gray-200 text-sm mt-0.5">Chillán Viejo, Ñuble, Chile</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-200 text-sm mt-0.5 block hover:text-cyan-400 transition-colors">{CONTACT_EMAIL}</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">Teléfono</p>
                    <a href="tel:+56997504816" className="text-gray-200 text-sm mt-0.5 block hover:text-cyan-400 transition-colors">+56 9 9750 4816</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Disponibilidad */}
            <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Disponible para proyectos</span>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                Respondo en menos de 24 horas hábiles.
              </p>
            </div>
          </div>

          {/* Formulario - columna derecha */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="bg-gray-800/30 border border-gray-700 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-2">
                <span className="text-lg">💬</span>
                <span className="text-white font-medium text-sm">Envíame un mensaje</span>
              </div>
              <div className="p-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-gray-600 text-xs">
            <span className="w-16 h-px bg-gray-700" />
            <span>o escríbeme directamente</span>
            <span className="w-16 h-px bg-gray-700" />
          </div>
          <div className="flex justify-center gap-4 mt-3 flex-wrap">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-400 text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
