"use client";

import { useEffect, useRef, useState } from "react";

const FORM_ID = "qvI3LVdUNkwaVf8kgsKE";
const DEFAULT_IFRAME_ID = `inline-${FORM_ID}`;
/** Initial iframe height hint — LeadConnector resizes to actual content */
const FORM_CONTENT_HEIGHT = 1021;

function markScriptReady(script, resolve) {
  if (script.dataset.fmpEmbedReady === "true") {
    resolve();
    return;
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    script.dataset.fmpEmbedReady = "true";
    resolve();
  };

  script.addEventListener("load", finish, { once: true });
  window.setTimeout(finish, 200);
}

function waitForFormEmbedScript() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }

    const deadline = Date.now() + 15_000;

    const tryAttach = () => {
      const script =
        document.getElementById("msgsndr-form-embed") ||
        document.querySelector('script[src*="form_embed.js"]');

      if (script) {
        markScriptReady(script, resolve);
        return;
      }

      if (Date.now() > deadline) {
        resolve();
        return;
      }

      window.setTimeout(tryAttach, 50);
    };

    tryAttach();
  });
}

export default function LeadConnectorForm({
  className = "",
  /**
   * Optional fixed visible height. When set shorter than the form, the
   * container scrolls. Omit (default) so the embed sizes to its content
   * with no inner scroll and no empty gap under Submit.
   */
  height,
  contentHeight = FORM_CONTENT_HEIGHT,
  iframeId = DEFAULT_IFRAME_ID,
  asSection = false,
  /**
   * Hero form: the iframe is part of the server-rendered HTML with an eager load, so the browser starts
   * fetching the form while the page is still parsing. The loading overlay (lib/formGate.js) waits on it.
   */
  hero = false,
  /**
   * Hero forms are rendered twice (desktop column + below the banner on mobile) and one copy is hidden by CSS.
   * "desktop" / "mobile" marks which breakpoint the copy is for: the gate script gives the src to the visible
   * copy only (as soon as the parser inserts it), so the hidden copy never loads a second form.
   */
  heroTwin,
}) {
  const constrained = typeof height === "number";
  const needsScroll = constrained && height < contentHeight;

  const [mountIframe, setMountIframe] = useState(hero);
  const [iframeReady, setIframeReady] = useState(false);
  const iframeRef = useRef(null);
  const formSrc = `https://api.leadconnectorhq.com/widget/form/${FORM_ID}`;
  const deferSrc = hero;

  useEffect(() => {
    if (hero) {
      const frame = iframeRef.current;
      // The iframe may have finished loading before React attached onLoad; the gate script marks it.
      if (frame?.hasAttribute("data-fmp-loaded")) setIframeReady(true);
      // Safety net if the head script did not run: load the copy that matches the viewport.
      if (frame && deferSrc && !frame.getAttribute("src") && !frame.closest("[hidden]")) {
        const desktop = window.matchMedia("(min-width: 64rem)").matches;
        if (!heroTwin || heroTwin === (desktop ? "desktop" : "mobile")) frame.setAttribute("src", formSrc);
      }
      return undefined;
    }
    let cancelled = false;

    waitForFormEmbedScript().then(() => {
      if (!cancelled) setMountIframe(true);
    });

    return () => {
      cancelled = true;
    };
  }, [hero, deferSrc, heroTwin, formSrc]);

  const embed = (
    <div
      data-hero-form={hero ? "true" : undefined}
      className={`relative w-full rounded-lg ${
        needsScroll
          ? "overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]"
          : "overflow-hidden"
      } ${className}`}
      style={
        constrained
          ? { height }
          : iframeReady
            ? undefined
            : { minHeight: contentHeight }
      }
    >
      {!iframeReady ? (
        <div
          className="absolute inset-0 rounded-lg bg-gradient-to-b from-[#1a2744] to-[#152038] animate-pulse"
          aria-hidden="true"
        />
      ) : null}

      {mountIframe ? (
        /*
         * form_embed.js wraps every form iframe in <id>-div.ep-iFrameContainer > <id>-wrapper.ep-wrapper and MOVES the
         * iframe into it, which reloads the form document (blank flash, two document requests). Rendering exactly that
         * markup makes it see the iframe already inside its wrapper (parentNode.id === "<id>-wrapper") and leave it alone.
         */
        <div id={`${iframeId}-div`} className="ep-iFrameContainer" style={{ borderRadius: "8px", display: "block" }}>
          <div id={`${iframeId}-wrapper`} className="ep-wrapper" style={{ borderRadius: "8px" }}>
            <iframe
              src={deferSrc ? undefined : formSrc}
              data-src={deferSrc ? formSrc : undefined}
              data-hero-bp={deferSrc ? heroTwin : undefined}
              ref={iframeRef}
              loading={hero ? "eager" : "lazy"}
              onLoad={(event) => {
                // every iframe fires a load for its initial about:blank document; only the real (cross-origin) form counts
                try {
                  if (event.currentTarget.contentWindow?.location.href === "about:blank") return;
                } catch {
                  /* cross-origin: the real form document */
                }
                setIframeReady(true);
              }}
              style={{
                width: "100%",
                height: contentHeight,
                border: "none",
                borderRadius: "8px",
                display: "block",
                opacity: iframeReady ? 1 : 0,
                transition: "opacity 0.25s ease-out",
              }}
              id={iframeId}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Website Form"
              data-height={String(contentHeight)}
              data-layout-iframe-id={iframeId}
              data-form-id={FORM_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title="Website Form"
            />
          </div>
        </div>
      ) : null}
    </div>
  );

  if (!asSection) return embed;

  return (
    <section
      id="website-form"
      className="scroll-mt-28 bg-white py-10 sm:py-12 lg:py-14"
      aria-label="Website Form"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">{embed}</div>
    </section>
  );
}
