(() => {
  const gate = document.querySelector("#pdf-gate");
  const form = gate.querySelector("form");
  const email = form.querySelector("input");
  const error = form.querySelector("#pdf-error");
  const blocked = [
    "example.com", "example.net", "example.org", "test.com", "test.test",
    "invalid", "test", "example", "localhost", "mailinator.com", "yopmail.com",
    "guerrillamail.com", "guerrillamail.net", "sharklasers.com", "grr.la",
    "10minutemail.com", "tempmail.com", "temp-mail.org", "throwawaymail.com",
    "getnada.com", "maildrop.cc", "trashmail.com", "dispostable.com"
  ];
  const corrections = new Map([
    ["gmial.com", "gmail.com"], ["gamil.com", "gmail.com"],
    ["gmai.com", "gmail.com"], ["gmail.con", "gmail.com"],
    ["gmail.cmo", "gmail.com"], ["outlok.com", "outlook.com"],
    ["outllook.com", "outlook.com"], ["hotmial.com", "hotmail.com"],
    ["yaho.com", "yahoo.com"], ["yhaoo.com", "yahoo.com"]
  ]);
  let download;

  function validationMessage() {
    const address = email.value.trim().toLowerCase();
    if (!address) return "Enter your email address to continue.";
    const [name, domain] = address.split("@");
    if (!name || !domain || !domain.includes(".") || domain.endsWith(".")) {
      return "Enter a complete email address, like name@company.com.";
    }
    if (!email.validity.valid || address.length > 254 || name.length > 64 ||
        /^\.|\.\.|\.$/.test(name) || !/\.(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/.test(domain)) {
      return "Check the spelling and punctuation in your email address.";
    }
    if (corrections.has(domain)) return `Did you mean @${corrections.get(domain)}? Check the domain and try again.`;
    if (blocked.some(d => domain === d || domain.endsWith("." + d))) {
      return "Please use a personal or work email instead of a temporary or example address.";
    }
    const base = name.split("+")[0];
    if (/^(.)\1{5,}$/.test(base) || /^(asdfghjkl?|qwertyuiop|asdfasdf|testtest|fakeemail|noemail)$/.test(base) ||
        (/^(test|fake|asdf|qwerty|abc123|test123)$/.test(base) && /^(gmail|hotmail|yahoo|outlook)\.com$/.test(domain))) {
      return "Double-check the part before @ or use another email address.";
    }
    return "";
  }

  function clearError() {
    email.removeAttribute("aria-invalid");
    error.textContent = "";
  }

  document.querySelectorAll(".resume-actions button").forEach((button, index) => {
    button.disabled = false;
    button.addEventListener("click", () => {
      download = index === 1;
      form.reset();
      clearError();
      gate.querySelector("h2").textContent = download ? "Download resume PDF" : "View resume PDF";
      gate.showModal();
    });
  });
  email.addEventListener("input", clearError);
  form.querySelector('button[type="button"]').addEventListener("click", () => gate.close());
  gate.addEventListener("close", () => form.reset());
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = validationMessage();
    if (message) {
      email.setAttribute("aria-invalid", "true");
      error.textContent = message;
      email.focus();
      return;
    }
    const link = document.createElement("a");
    link.href = gate.dataset.pdf;
    if (download) link.download = gate.dataset.download;
    else {
      link.target = "_blank";
      link.rel = "noopener";
    }
    gate.close();
    link.click();
  });
})();
