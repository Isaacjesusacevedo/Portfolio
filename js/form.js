emailjs.init("0n9-YVjZlzuWekevB");

const form = document.getElementById("formulario-contacto");

if (form) {
  // Textos según el idioma de la página (<html lang>)
  const MSG = {
    es: {
      invalidEmail: "Ingresá un email válido.",
      checkFields: "Revisá los campos marcados en el formulario.",
      sending: "Enviando mensaje…",
      sentToast: "Mensaje enviado con éxito. ¡Gracias por contactarme!",
      sentStatus: "Mensaje enviado con éxito. Te respondo a la brevedad.",
      errorToast: "Ocurrió un error al enviar. Intentalo más tarde.",
      errorStatus: "No se pudo enviar el mensaje. Probá de nuevo o escribime a isaac.acevedor1610@gmail.com.",
    },
    en: {
      invalidEmail: "Enter a valid email address.",
      checkFields: "Please check the highlighted fields.",
      sending: "Sending message…",
      sentToast: "Message sent. Thanks for reaching out!",
      sentStatus: "Message sent. I'll get back to you soon.",
      errorToast: "Something went wrong. Please try again later.",
      errorStatus: "The message couldn't be sent. Try again or email me at isaac.acevedor1610@gmail.com.",
    },
  };
  const t = MSG[document.documentElement.lang.startsWith("en") ? "en" : "es"];

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Mensaje de estado persistente y accesible (además del toast)
  const statusEl = document.getElementById("form-status");
  const setStatus = (message, type) => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = "form-status" + (type ? ` form-status--${type}` : "");
  };

  const showFieldError = (field, message) => {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    field.setAttribute("aria-invalid", "true");
    const feedback = field.parentElement.querySelector(".invalid-feedback");
    if (feedback && message) feedback.textContent = message;
  };

  const clearFieldError = (field) => {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.removeAttribute("aria-invalid");
  };

  const validateField = (field) => {
    const value = field.value.trim();
    if (field.hasAttribute("required") && !value) {
      showFieldError(field);
      return false;
    }
    if (field.type === "email" && value && !emailRe.test(value)) {
      showFieldError(field, t.invalidEmail);
      return false;
    }
    if (value) clearFieldError(field);
    return true;
  };

  // Validación en tiempo real
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("blur", () => {
      if (field.value.trim() || field.classList.contains("is-invalid")) validateField(field);
    });
  });

  // Al limpiar, sacar marcas de validación y mensajes
  form.addEventListener("reset", () => {
    form.classList.remove("was-validated");
    form.querySelectorAll(".is-valid, .is-invalid").forEach((f) => {
      f.classList.remove("is-valid", "is-invalid");
      f.removeAttribute("aria-invalid");
    });
    setStatus("");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.classList.add("was-validated");

    const fields = Array.from(form.querySelectorAll("input:not([type='hidden']):not(#_hny), textarea"));
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      showToast(t.checkFields, "error");
      setStatus(t.checkFields, "error");
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    setStatus(t.sending);

    emailjs.sendForm("service_jmso01m", "template_as1kicz", this)
      .then(() => {
        showToast(t.sentToast);
        setStatus(t.sentStatus, "success");
        form.reset();
        form.classList.remove("was-validated");
        form.querySelectorAll(".is-valid").forEach((f) => f.classList.remove("is-valid"));
      })
      .catch((error) => {
        console.error("Error al enviar:", error);
        showToast(t.errorToast, "error");
        setStatus(t.errorStatus, "error");
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
}
