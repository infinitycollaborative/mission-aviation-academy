/**
 * Enhances any <form data-signup> to submit without a page reload.
 * If this script never loads, the form still posts normally and /api/lead
 * answers with a redirect — so signup works with JavaScript disabled.
 *
 * data-alert="<Formspree URL>" also emails staff a copy, for forms whose tag has
 * no GoHighLevel alert yet. If the contact can't be saved but that email goes
 * through, the request still reached us, so the visitor goes on to data-done.
 */
document.querySelectorAll("form[data-signup]").forEach(function (form) {
  var status = form.querySelector("[data-status]");
  var button = form.querySelector("button[type=submit]");
  var label = button ? button.textContent : "";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (status) { status.textContent = ""; status.className = status.className.replace(/ is-error/g, ""); }
    if (button) { button.disabled = true; button.textContent = "Sending…"; }

    var payload = {};
    new FormData(form).forEach(function (value, key) { payload[key] = value; });

    // Resolves true when the copy was accepted; never blocks for more than 4 seconds.
    function alertStaff() {
      var url = form.getAttribute("data-alert");
      if (!url || payload.company) return Promise.resolve(false);
      var copy = { _subject: form.getAttribute("data-alert-subject") || "Website form" };
      Object.keys(payload).forEach(function (key) { if (key !== "company" && key !== "form") copy[key] = payload[key]; });
      return Promise.race([
        fetch(url, {
          method: "POST",
          keepalive: true,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(copy),
        }).then(function (r) { return r.ok; }, function () { return false; }),
        new Promise(function (resolve) { setTimeout(function () { resolve(false); }, 4000); }),
      ]);
    }

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        return response.json().then(function (data) { return { ok: response.ok, status: response.status, data: data }; });
      })
      .catch(function () { return { ok: false, status: 0, data: {} }; })
      .then(function (result) {
        if (result.ok && result.data.redirect) {
          return alertStaff().then(function () { window.location.href = result.data.redirect; });
        }
        var done = form.getAttribute("data-done");
        if (!done || (result.status >= 400 && result.status < 500)) return fail(result.data && result.data.error);
        return alertStaff().then(function (sent) {
          if (sent) window.location.href = done;
          else fail(result.data && result.data.error);
        });
      })
      .catch(function () { fail(); });
  });

  function fail(message) {
    if (button) { button.disabled = false; button.textContent = label; }
    if (status) {
      status.className += " is-error";
      status.textContent = message || "Something went wrong. Please email us and we'll send it straight over.";
    }
  }
});
