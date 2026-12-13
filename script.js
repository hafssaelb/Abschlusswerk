/* Abschlusswerk – kleine Helfer, ohne externe Bibliotheken */
{
  // Jahreszahl im Fuß
  const jahr = String(new Date().getFullYear());
  document.querySelectorAll("[data-jahr]").forEach((el) => { el.textContent = jahr; });

  // Anfrageformular: ohne Web3Forms-Key wird eine E-Mail vorbereitet (mailto),
  // mit Key wird direkt an Web3Forms gesendet. Anleitung siehe Kommentar in kontakt.html.
  const form = document.getElementById("anfrage");
  if (form) {
    const status = form.querySelector(".formular-status");
    const key = form.dataset.web3forms || "";
    const aktiv = key && key !== "DEIN-ACCESS-KEY";
    const hinweis = form.querySelector("[data-hinweis]");
    const knopf = form.querySelector("[data-knopf]");
    if (!aktiv) {
      if (hinweis) hinweis.textContent = hinweis.dataset.mailto;
      if (knopf) knopf.textContent = "Nachricht vorbereiten";
    }

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = "Es fehlt noch etwas: Bitte gib deinen Namen, deine E-Mail-Adresse und eine kurze Nachricht an und bestätige den Datenschutzhinweis.";
        return;
      }
      const d = new FormData(form);
      if (d.get("botcheck")) return;
      const v = (n) => (d.get(n) || "").toString().trim();
      const betreff = v("art") ? `Anfrage über die Website – ${v("art")}` : "Anfrage über die Website";
      const text = [
        `Name: ${v("name")}`,
        `E-Mail: ${v("email")}`,
        v("art") ? `Art der Arbeit: ${v("art")}` : "",
        v("umfang") ? `Umfang: ${v("umfang")}` : "",
        v("termin") ? `Abgabetermin: ${v("termin")}` : "",
        "",
        v("nachricht"),
      ].filter((z, i, a) => z !== "" || a[i - 1] !== "").join("\n");

      if (!aktiv) {
        const ziel = form.dataset.mail;
        window.location.href = `mailto:${ziel}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text + "\n\n(Wenn du magst, häng hier ein paar Seiten deines Textes an.)")}`;
        status.textContent = `Dein E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreib einfach direkt an ${ziel}.`;
        return;
      }

      status.textContent = "Wird gesendet …";
      const btn = form.querySelector("button[type=submit]"); if (btn) btn.disabled = true;
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: key, subject: betreff, from_name: "Website Abschlusswerk", name: v("name"), email: v("email"), replyto: v("email"), message: text, botcheck: false }),
        });
        const out = await res.json();
        if (!out.success) throw new Error(out.message || "Fehler");
        form.reset();
        status.textContent = "Danke für deine Nachricht! Sie ist bei mir angekommen, und ich melde mich so bald wie möglich bei dir.";
        if (btn) btn.disabled = false;
      } catch (e) {
        if (btn) btn.disabled = false;
        status.textContent = `Das hat leider nicht geklappt. Schreib mir bitte direkt an ${form.dataset.mail}.`;
      }
    });
  }
}
