const styles = `
:host { display: block; min-height: 100vh; color: #111111; font-family: Inter, system-ui, sans-serif; }
.shell { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; background: #f2f5f1; }
.header, .footer { width: min(100% - 2rem, 60rem); margin: 0 auto; }
.header { min-height: 4rem; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid #e3e6e3; }
.brand { width: 12rem; height: 2.5rem; display: grid; place-items: center; background: url("/brand/logoFullBrand.svg") center / contain no-repeat; color: transparent; font-size: 0; text-decoration: none; }
.label, .eyebrow { color: #6f766f; font-size: .75rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.label { display: none; }
.main { width: min(100% - 2rem, 60rem); margin: 0 auto; display: grid; place-items: center; padding: 3rem 0 4rem; }
.card { width: min(100%, 31rem); padding: clamp(1.5rem, 5vw, 3rem); border: 1px solid #e3e6e3; border-radius: 12px; background: #ffffff; box-shadow: 0 18px 50px rgba(24, 47, 32, .08); }
.eyebrow { margin: 0 0 1rem; color: #33aa55; }
h1 { margin: 0 0 .75rem; color: #111111; font-family: "Nunito Local", Inter, sans-serif; font-size: clamp(2rem, 6vw, 3.2rem); font-weight: 800; letter-spacing: -.05em; line-height: 1.02; }
.intro { margin: 0 0 1.5rem; color: #6f766f; line-height: 1.55; }
form { display: grid; gap: .9rem; }
label { display: grid; gap: .4rem; color: #111111; font-size: .82rem; font-weight: 700; }
input { width: 100%; min-height: 3.1rem; box-sizing: border-box; padding: .75rem .9rem; border: 1px solid #e3e6e3; border-radius: 8px; background: #ffffff; color: #111111; font: inherit; outline: none; }
input:focus { border-color: #33aa55; outline: 2px solid rgba(51, 170, 85, .22); outline-offset: 1px; }
button { width: 100%; min-height: 3rem; margin-top: .35rem; padding: .75rem 1.1rem; border: 1px solid #33aa55; border-radius: 8px; background: #33aa55; color: #ffffff; cursor: pointer; font: inherit; font-weight: 800; line-height: 1.1; }
button:hover { background: #2d984b; border-color: #2d984b; }
button:disabled { cursor: wait; opacity: .55; }
.notice { margin: .2rem 0 0; padding: .75rem .9rem; border: 1px solid rgba(181, 68, 68, .45); border-radius: 8px; color: #b54444; font-size: .86rem; line-height: 1.45; }
.footer { display: flex; justify-content: space-between; gap: 1rem; padding: 1.25rem 0; border-top: 1px solid #e3e6e3; color: #6f766f; font-size: .75rem; }
@media (max-width: 520px) { .main { padding: 2rem 0 3rem; } .card { padding: 1.4rem; } }
@media (prefers-color-scheme: dark) {
  :host { color: #f4f5f2; }
  .shell { background: #161616; }
  .header, .footer { border-color: rgba(255,255,255,.14); }
  .card { border-color: #3f4541; background: #202020; box-shadow: 0 18px 50px rgba(0, 0, 0, .24); }
  h1, label { color: #f4f5f2; }
  .intro, .label, .eyebrow, .footer { color: #a7aea8; }
  .eyebrow { color: #63c878; }
  input { border-color: #5b635d; background: #161616; color: #f4f5f2; }
  input::placeholder { color: #8f9991; }
  input:focus { border-color: #63c878; outline-color: rgba(99,200,120,.28); }
  button { border-color: #43a958; background: #43a958; }
  button:hover { border-color: #63c878; background: #2d984b; }
  .notice { border-color: rgba(240, 139, 139, .5); color: #f08b8b; }
}
`;

function getAttribute(element, name, fallback) {
  return element.getAttribute(name) || fallback;
}

function request(url, init) {
  return fetch(url, { ...init, cache: "no-store", credentials: "include", headers: { "Content-Type": "application/json", ...(init?.headers || {}) } }).then(async (response) => {
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
    return result;
  });
}

const ElementBase = typeof HTMLElement === "undefined" ? class {} : HTMLElement;

export class FriinkOnboarding extends ElementBase {
  connectedCallback() {
    this.render();
    this.load();
  }

  render() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${styles}</style><div class="shell"><header class="header"><a class="brand" href="/" aria-label="Friink home">m</a><span class="label">Account setup</span></header><main class="main"><section class="card" aria-live="polite"><p class="eyebrow">One last step</p><h1>Finish your Friink profile.</h1><p class="intro">Choose your public username and tell us your date of birth. You must be at least 13 to use Friink.</p><form><label for="username">Username</label><input id="username" name="username" autocomplete="username" autocapitalize="none" pattern="[a-z0-9_]+" minlength="3" maxlength="30" required placeholder="username" /><label for="date-of-birth">Date of birth</label><input id="date-of-birth" name="dateOfBirth" type="date" autocomplete="bday" required /><button type="submit">Finish setup ↗</button></form><p class="notice" hidden></p></section></main><footer class="footer"><span>© 2026 Friink.</span><span>Authentication service</span></footer></div>`;
    this.root = root;
    this.form = root.querySelector("form");
    this.input = root.querySelector("input");
    this.dateInput = root.querySelector("#date-of-birth");
    this.button = root.querySelector("button");
    this.notice = root.querySelector(".notice");
    this.form.addEventListener("submit", (event) => this.complete(event));
  }

  async load() {
    const apiBase = getAttribute(this, "session-url", "/auth-api/get-session");
    try {
      const result = await request(apiBase);
      if (!result?.user) { this.goToLogin(); return; }
      if (result.user.onboardingStatus === "complete" && result.user.username) { this.redirectAfterCompletion(result.user.username); return; }
      this.input.focus();
    } catch (error) {
      this.showError(error instanceof Error ? error.message : "We could not verify your session.");
    }
  }

  async complete(event) {
    event.preventDefault();
    if (!this.form.reportValidity()) return;
    this.button.disabled = true;
    this.button.textContent = "Saving…";
    this.notice.hidden = true;
    try {
      const result = await request(getAttribute(this, "complete-url", "/onboarding-api/complete"), { method: "POST", body: JSON.stringify({ username: this.input.value.trim().toLowerCase(), dateOfBirth: this.dateInput.value }) });
      this.redirectAfterCompletion(result.username);
    } catch (error) {
      this.showError(error instanceof Error ? error.message : "Unable to complete onboarding.");
      this.button.disabled = false;
      this.button.textContent = "Finish setup ↗";
    }
  }

  goToLogin() {
    const authUrl = getAttribute(this, "auth-url", window.location.origin);
    const url = new URL("/login", authUrl);
    url.searchParams.set("returnTo", this.returnTo());
    window.location.replace(url.toString());
  }

  redirectAfterCompletion(username) {
    window.location.assign(this.getAttribute("return-to", "") || `/${encodeURIComponent(username)}`);
  }

  returnTo() {
    return this.getAttribute("return-to", "") || window.location.href;
  }

  showError(message) {
    this.notice.textContent = message;
    this.notice.hidden = false;
  }
}

if (typeof customElements !== "undefined" && !customElements.get("friink-onboarding")) customElements.define("friink-onboarding", FriinkOnboarding);
