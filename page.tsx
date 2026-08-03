"use client";

import { FormEvent, useMemo, useState } from "react";

const presetAmounts = [5, 10, 25, 50];

export default function Home() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("10");
  const [error, setError] = useState("");
  const numericAmount = Number(amount);

  const paypalUrl = useMemo(() => {
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) return "https://paypal.me/OwenKilgore";
    return `https://paypal.me/OwenKilgore/${numericAmount.toFixed(2)}USD`;
  }, [numericAmount]);

  function continueToPayPal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("enter a valid email to continue");
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount < 1 || numericAmount > 10000) {
      setError("choose an amount between $1 and $10,000");
      return;
    }
    setError("");
    window.location.assign(paypalUrl);
  }

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="pews.lol support home">
          <span className="brandMark" aria-hidden="true"><i /><i /></span>
          <span>pews</span>
        </a>
        <div className="navLinks">
          <span className="discord">◉ <b>knyfe</b></span>
          <a href="https://pews.lol" target="_blank" rel="noreferrer">pews.lol ↗</a>
          <a className="navDonate" href="#donate">donate</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="glow glowOne" /><div className="glow glowTwo" />
        <div className="heroCopy">
          <p className="beta"><span /> SUPPORT PEWS.LOL · POWERED BY THE COMMUNITY</p>
          <h1>keep the links<br /><em>alive.</em></h1>
          <p className="lede">pews is built and maintained by <b>knyfe and x7wv</b>. donations help cover hosting, development, and everything it takes to keep the platform online.</p>
          <div className="status"><span className="pulse" /> pews.lol is online <i>•</i> every donation helps</div>
        </div>

        <div className="donationCard" id="donate">
          <div className="cardHeader">
            <div><span className="cardKicker">// support the project</span><h2>choose an amount</h2></div>
            <span className="secure">● secure</span>
          </div>

          <form onSubmit={continueToPayPal} noValidate>
            <div className="amountGrid" aria-label="Suggested donation amounts">
              {presetAmounts.map((value) => (
                <button type="button" key={value} className={amount === String(value) ? "amount active" : "amount"}
                  onClick={() => { setAmount(String(value)); setError(""); }} aria-pressed={amount === String(value)}>
                  <small>USD</small>${value}
                </button>
              ))}
            </div>

            <label htmlFor="customAmount">custom amount</label>
            <div className="field amountField">
              <span>$</span>
              <input id="customAmount" type="number" min="1" max="10000" step="0.01" inputMode="decimal"
                value={amount} onChange={(event) => { setAmount(event.target.value); setError(""); }} aria-describedby="currency" />
              <strong id="currency">USD</strong>
            </div>

            <label htmlFor="email">your email</label>
            <div className="field emailField">
              <span>@</span>
              <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email}
                onChange={(event) => { setEmail(event.target.value); setError(""); }} required />
            </div>
            {error && <p className="error" role="alert">! {error}</p>}

            <button className="donateButton" type="submit">
              donate {numericAmount > 0 ? `$${numericAmount.toFixed(2)}` : "with paypal"} <span>→</span>
            </button>
            <p className="privacy">you’ll finish securely on paypal · card details never touch pews.lol</p>
          </form>
        </div>
      </section>

      <section className="details" id="how-it-works">
        <div className="detailsIntro"><span>HOW IT WORKS</span><h2>simple. secure.<br />straight to support.</h2></div>
        <div className="steps">
          <article><b>01</b><div><h3>pick an amount</h3><p>choose a quick amount or enter your own.</p></div></article>
          <article><b>02</b><div><h3>checkout on paypal</h3><p>paypal handles your account and payment securely.</p></div></article>
          <article><b>03</b><div><h3>support pews</h3><p>funds go to knyfe for pews.lol costs and development.</p></div></article>
        </div>
      </section>

      <footer>
        <a className="brand footerBrand" href="#top"><span className="brandMark" aria-hidden="true"><i /><i /></span><span>pews</span></a>
        <p>made by <b>knyfe</b> · supported by you</p>
        <a href="https://paypal.me/OwenKilgore" target="_blank" rel="noreferrer">@OwenKilgore ↗</a>
      </footer>
    </main>
  );
}
