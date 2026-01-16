"use client"

import { useState, useEffect } from "react"
import PromptInput from "./prompt-input"
import ActionButtons from "./action-buttons"
import ResultsGrid from "./results-grid"
import { PLAYGROUND_SECTION_ID } from "@/lib/constants"
import { PRO_SKIP_TOKEN, DEFAULT_PROMPT, RANDOM_PROMPTS, DEMO_URL } from "@/lib/constants"
import { toast } from "sonner";
import { useCredits } from "@/hooks/useCredits"
import { useGuestLimit } from "@/hooks/use-guest-limit";
import { Suspense } from "react"
import { UrlParamsHandler } from "./url-params-handler"
import { ModelCapsules } from "./model-capsule"
import { useTranslations } from "next-intl"
import { useSession } from "next-auth/react"
import { Link } from "@/i18n/routing"

// Window types for Turnstile
declare global {
  interface Window {
    turnstile: any;
  }
}

export interface GeneratedImage {
  url: string
  content_type: string
}

export interface GenerationResult {
  id: string
  prompt: string
  aspectRatio: string
  timestamp: Date
  images: GeneratedImage[]
  isLoading: boolean
}


  const handleRedirect = (prompt:string) => {
      window.location.href = DEMO_URL+"&prompt="+encodeURIComponent(prompt);
  };

export default function ImageGenerator() {
  const t = useTranslations("home.playground.verification");
  const { status } = useSession();
  const tResults = useTranslations("home.playground.resultsGrid");

  const [prompt, setPrompt] = useState(DEFAULT_PROMPT)
  const [aspectRatio, setAspectRatio] = useState("1:1")
  const [imageCount, setImageCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<GenerationResult[]>([])

  // --- Turnstile State ---
  const [showTurnstile, setShowTurnstile] = useState<boolean>(false)
  const [turnstileLoaded, setTurnstileLoaded] = useState<boolean>(false)
  const [isVerifying, setIsVerifying] = useState<boolean>(false)

  // --- Pricing Modal State ---
  const [showPricing, setShowPricing] = useState(false)


  // 1. Load Turnstile script
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (typeof window.turnstile !== 'undefined') {
        setTurnstileLoaded(true);
        return;
      }

      // Check for existing script
      if (document.querySelector('script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]')) {
        setTurnstileLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;

      script.onload = () => setTurnstileLoaded(true);
      script.onerror = () => {
        console.error('Turnstile script failed to load');
        setTurnstileLoaded(false);
      };

      document.head.appendChild(script);

      return () => {
        // Optional cleanup
      };
    }
  }, []);




  const handleReset = () => {
    setPrompt("")
    setAspectRatio("auto")
    setImageCount(1)
  }

  const handleRandom = () => {
    const randomPrompt = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)]
    setPrompt(randomPrompt)
  }

  // Step 1: User clicks Generate -> Checks Subscription -> Opens Verification OR Skips
  const initiateGenerate = () => {

    //  jump to "https://z-image.app/create?modelId=flux-2-klein-4b"
    handleRedirect(prompt);
    return;
  }

  

  return (
    <>
      <section id={PLAYGROUND_SECTION_ID} className="scroll-mt-36 pb-20 sm:pb-24 mx-auto max-w-7xl px-3 sm:px-4 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between py-2 gap-4">
          <ModelCapsules selectedModelId="flux-2-klein-4b" />
        </div>

        {/* Main Input Area */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-full">
            <PromptInput
              value={prompt}
              onChange={setPrompt}
              aspectRatio={aspectRatio}
              onAspectRatioChange={setAspectRatio}
              imageCount={imageCount}
              onImageCountChange={setImageCount}
              disabled={isGenerating || isVerifying}
              isPro= {true}
              onShowPricing={() => setShowPricing(true)}
            />

            {/* Action Buttons */}
            <ActionButtons
              onReset={handleReset}
              onRandom={handleRandom}
              onGenerate={initiateGenerate}
              isGenerating={isGenerating || isVerifying}
              hasPrompt={prompt.trim().length > 0}
              isPro={true}
              onShowPricing={() => setShowPricing(true)}
              count={1}
              maxCount={3}
            />
          </div>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="px-4 py-12">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-semibold text-foreground mb-4">{tResults("generatedImages")}</h2>
              <ResultsGrid results={results} />
            </div>
          </div>
        )}
      </section>

      {/* Turnstile Verification Modal */}
      {showTurnstile && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
          <div className="bg-background border border-border rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl">
            <h3 className="text-lg font-semibold mb-2">{t("title")}</h3>
            <p className="text-sm text-muted-foreground mb-6">
              {t("description")}
            </p>

            <div id="turnstile-container" className="flex justify-center mb-6 min-h-[65px]">
              {!turnstileLoaded && (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground animate-pulse">
                  {t("initializing")}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-end items-center">
              {status === "authenticated" ? (
                <button
                  onClick={() => setShowPricing(true)}
                  className="text-sm text-primary hover:underline font-medium"
                >
                  {t("upgradeToSkip")}
                </button>
              ) : (
                <Link
                  href="/login"
                  className="text-sm text-primary hover:underline font-medium"
                >
                  {t("signInToSkip")}
                </Link>
              )}
              <button
                onClick={() => {
                  setShowTurnstile(false);
                  setIsVerifying(false);
                }}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
              >
                {t("cancel")}
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}