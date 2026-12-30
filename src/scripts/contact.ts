// Inquiry form on /contact (validates required name, email, phone, and description)
// Ready to wire to a Cloudflare form endpoint via data-endpoint attribute on #inquiryForm

const inquiryForm = document.getElementById("inquiryForm") as HTMLFormElement | null;
const formWrap = document.getElementById("inquiryFormWrap");
const successWrap = document.getElementById("inquirySuccess");
const copyAgainBtn = document.getElementById("copyAgainBtn");

if (inquiryForm && formWrap && successWrap) {
  const newInquiryBtn = document.getElementById("newInquiryBtn");
  const studioEmail = inquiryForm.dataset.email || "hello@bowlinecreative.ca";
  let lastMessage = "";

  const copyMessage = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
  };

  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Enforce native browser validation for required Name, Email, Phone, and Description
    if (!inquiryForm.checkValidity()) {
      inquiryForm.reportValidity();
      return;
    }

    const data = new FormData(inquiryForm);
    const name = (data.get("name") || "").toString().trim();
    const business = (data.get("business") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const service = (data.get("service") || "").toString().trim();
    const notes = (data.get("notes") || "").toString().trim();

    lastMessage = [
      "Hi Bowline Creative Studio,",
      `Name: ${name}`,
      business ? `Business: ${business}` : "",
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Interested in: ${service}`,
      `Project description: ${notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    // Pre-fill the mailto button with the validated inquiry
    const mailtoBtn = document.getElementById("mailtoBtn") as HTMLAnchorElement | null;
    if (mailtoBtn) {
      const subject = encodeURIComponent(`Project Inquiry: ${name}${business ? ` (${business})` : ""}`);
      const body = encodeURIComponent(lastMessage);
      mailtoBtn.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
    }

    // When Cloudflare form endpoint is set up, configure SITE.contactFormEndpoint or POST here
    const copied = await copyMessage(lastMessage);
    const statusSub = successWrap.querySelector<HTMLElement>(".dialog-sub");
    if (statusSub) {
      statusSub.textContent = copied
        ? `Your details are copied to your clipboard. Open your email app below to send them straight to ${studioEmail}.`
        : `Open your email app below to send your inquiry straight to ${studioEmail}.`;
    }

    formWrap.hidden = true;
    successWrap.hidden = false;
    inquiryForm.reset();
  });

  if (copyAgainBtn) {
    copyAgainBtn.addEventListener("click", async () => {
      if (!lastMessage) return;
      const ok = await copyMessage(lastMessage);
      copyAgainBtn.textContent = ok ? "Copied" : "Copy unavailable";
      window.setTimeout(() => {
        copyAgainBtn.textContent = "Copy inquiry again";
      }, 1800);
    });
  }

  if (newInquiryBtn) {
    newInquiryBtn.addEventListener("click", () => {
      successWrap.hidden = true;
      formWrap.hidden = false;
    });
  }
}
