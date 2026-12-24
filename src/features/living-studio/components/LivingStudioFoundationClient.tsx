"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { LivingStudioScene } from "@content/types";
import { useLivingStudioState } from "../hooks/useLivingStudioState";
import { PhotographicFallbackView } from "./PhotographicFallbackView";
import { StudioErrorBoundary } from "./StudioErrorBoundary";

const LazyLivingStudioViewport = dynamic(() => import("./LivingStudioViewport"), {
  ssr: false,
  loading: () => (
    <div
      role="status"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151513] text-[#F5F3EE]"
    >
      <div className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.16em] text-[#A49B8C]">
          Initializing Spatial Engine
        </p>
        <p className="font-serif text-3xl text-[#F5F3EE]">The Living Studio</p>
      </div>
    </div>
  ),
});

export interface LivingStudioFoundationClientProps {
  scene: LivingStudioScene;
}

/**
 * Opt-in Living Studio landing threshold (/living-studio).
 * Renders purely static editorial photography with ZERO Three.js/GLB requests
 * until the user explicitly chooses "Enter the Studio".
 */
export function LivingStudioFoundationClient({
  scene,
}: LivingStudioFoundationClientProps) {
  const {
    mode,
    capability,
    errorMessage,
    allowDevInspector,
    isCleanCapture,
    enterWebglStudio,
    enterPhotographicTour,
    exitToThreshold,
    handleFatalStudioError,
  } = useLivingStudioState();

  if (mode === "photographic") {
    return (
      <PhotographicFallbackView
        onExit={exitToThreshold}
        onRetryWebgl={capability?.webglSupported ? enterWebglStudio : undefined}
        webglAvailable={Boolean(capability?.webglSupported)}
        notice={errorMessage}
      />
    );
  }

  return (
    <>
      <section
        data-surface="ink"
        aria-labelledby="living-studio-heading"
        className="w-full bg-[#151513] py-12 text-[#F5F3EE] sm:py-16 lg:py-20"
      >
        <div className="miw-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#35332F] pb-4">
            <p className="miw-eyebrow text-[#A49B8C]">
              The Living Studio · Conceptual Spatial Exhibition
            </p>
            <Link
              href="/designs"
              className="text-xs uppercase tracking-[0.14em] text-[#DDD8CF] underline underline-offset-4 hover:text-[#F5F3EE]"
            >
              Explore Showroom &rarr;
            </Link>
          </div>

          <div className="miw-grid items-center gap-y-8">
            <div className="col-span-4 space-y-6 md:col-span-5 lg:col-span-5">
              <h1
                id="living-studio-heading"
                className="font-serif text-[clamp(2.5rem,5vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F3EE]"
              >
                Step inside a{" "}
                <span className="italic text-[#DDD8CF]">considered residence.</span>
              </h1>
              <p className="miw-measure text-base leading-[1.7] text-[#DDD8CF]">
                {scene.summary} Experience one continuous four-zone pavilion uniting our entrance threshold, open living space, dining transition, and fluted walnut details.
              </p>

              <p className="text-xs leading-relaxed text-[#A49B8C]">
                Conceptual spatial architecture — presented distinctly from verified client commissions.
                {capability?.fallbackReason ? ` ${capability.fallbackReason}` : ""}
              </p>

              {mode === "error" && errorMessage && (
                <div
                  role="alert"
                  className="border border-[#A49B8C] bg-[#201F1C] p-4 text-xs text-[#F5F3EE]"
                >
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  data-enter-studio="true"
                  onClick={enterWebglStudio}
                  disabled={capability !== null && !capability.webglSupported}
                  className="min-h-[44px] bg-[#F5F3EE] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#DDD8CF] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Enter the Studio
                </button>
                <button
                  type="button"
                  data-enter-photographic="true"
                  onClick={enterPhotographicTour}
                  className="min-h-[44px] border border-[#55524B] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
                >
                  Explore Render Walkthrough
                </button>
              </div>
            </div>

            <div className="col-span-4 md:col-span-7 lg:col-span-7">
              <figure className="space-y-3">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#35332F] bg-[#201F1C]">
                  <picture className="block h-full w-full">
                    <source
                      srcSet="/images/studio/atelier-studio-04-overview-480w.webp 480w, /images/studio/atelier-studio-04-overview-768w.webp 768w, /images/studio/atelier-studio-04-overview-1080w.webp 1080w, /images/studio/atelier-studio-04-overview-1344w.webp 1344w"
                      sizes="(max-width: 767px) 92vw, 58vw"
                    />
                    <img
                      src="/images/studio/atelier-studio-04-overview-1344w.webp"
                      alt="Rendered 3D Living Studio overview showing entrance, seating, dining, and architectural joinery"
                      width={1344}
                      height={756}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.08em] text-[#A49B8C]">
                  <span>Conceptual 3D residence walkthrough (Opt-in 3D · ~2.6 MB on entry)</span>
                  <span>Zero automatic 3D downloads on page load</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {mode === "webgl" && capability && (
        <StudioErrorBoundary onError={handleFatalStudioError}>
          <LazyLivingStudioViewport
            capability={capability}
            allowDevInspector={allowDevInspector}
            isCleanCapture={isCleanCapture}
            onExit={exitToThreshold}
            onSwitchToPhotographic={(reason) => {
              if (reason) handleFatalStudioError(reason);
              else enterPhotographicTour();
            }}
          />
        </StudioErrorBoundary>
      )}
    </>
  );
}
