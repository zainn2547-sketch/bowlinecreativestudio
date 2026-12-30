// Direct inquiry form submission to Cloudflare Worker (/api/contact)

const inquiryForm = document.getElementById("inquiryForm") as HTMLFormElement | null;
const formWrap = document.getElementById("inquiryFormWrap");
const successWrap = document.getElementById("inquirySuccess");
const errorEl = document.getElementById("inquiryError");
const submitBtn = document.getElementById("inquirySubmitBtn") as HTMLButtonElement | null;
const notesInput = document.getElementById("inquiryNotes") as HTMLTextAreaElement | null;
const contextBadge = document.getElementById("inquiryContextBadge");

const SERVICE_SLUG_MAP: Record<string, string> = {
  "one-off": "One-Off Campaign Shoot",
  monthly: "Monthly Content & Social",
  "full-funnel": "Full-Funnel Content + Meta Ads",
};

// Pre-select service tier and/or note industry when arriving from /services or /industries
const initialParams = new URLSearchParams(window.location.search);
const serviceSlug = (initialParams.get("service") || "").trim().toLowerCase();
const matchedService = SERVICE_SLUG_MAP[serviceSlug];

if (matchedService && inquiryForm) {
  const radio = inquiryForm.querySelector<HTMLInputElement>(
    `input[name="service"][value="${CSS.escape(matchedService)}"]`
  );
  if (radio) radio.checked = true;
}

const initialIndustry = (initialParams.get("industry") || "").trim();
if (initialIndustry) {
  const formatted = initialIndustry
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  if (notesInput && !notesInput.value) {
    notesInput.placeholder = `Tell us about your ${formatted.toLowerCase()} business, goals, and timeline`;
  }
  if (contextBadge) {
    contextBadge.textContent = `Industry focus: ${formatted}`;
    contextBadge.hidden = false;
  }
}

if (inquiryForm && formWrap && successWrap) {
  const newInquiryBtn = document.getElementById("newInquiryBtn");
  const endpoint = inquiryForm.dataset.endpoint || "/api/contact";
  const studioEmail = inquiryForm.dataset.email || "hello@bowlinecreative.ca";

  const showError = (msg: string) => {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  };

  const clearError = () => {
    if (!errorEl) return;
    errorEl.textContent = "";
    errorEl.hidden = true;
  };

  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();

    if (!inquiryForm.checkValidity()) {
      inquiryForm.reportValidity();
      return;
    }

    const data = new FormData(inquiryForm);
    const params = new URLSearchParams(window.location.search);
    const industry = (params.get("industry") || "").trim();

    const payload = {
      name: (data.get("name") || "").toString().trim(),
      business: (data.get("business") || "").toString().trim(),
      email: (data.get("email") || "").toString().trim(),
      phone: (data.get("phone") || "").toString().trim(),
      service: (data.get("service") || "").toString().trim(),
      notes: (data.get("notes") || "").toString().trim(),
      industry,
      website: (data.get("website") || "").toString().trim(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !result.ok) {
        showError(
          result.error ||
            `Could not send your message right now. Please email ${studioEmail} directly.`
        );
        return;
      }

      formWrap.hidden = true;
      successWrap.hidden = false;
      inquiryForm.reset();
    } catch {
      showError(
        `Network error while sending. Please try again or email ${studioEmail} directly.`
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send inquiry";
      }
    }
  });

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener("click", () => {
      clearError();
      successWrap.hidden = true;
      formWrap.hidden = false;
    });
  }
}
