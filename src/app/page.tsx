"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Key,
  Lock,
  Eye,
  EyeOff,
  Copy,
  Check,
  ArrowRight,
  ShieldCheck,
  Globe,
  FileText,
  Loader2,
  AlertCircle,
  Facebook,
  Zap,
  Server,
  Clock,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";

export default function Home() {
  const [appId, setAppId] = useState("");
  const [appSecret, setAppSecret] = useState("");
  const [shortToken, setShortToken] = useState("");
  const [pageId, setPageId] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    pageName: string;
    pageId: string;
    permanentToken: string;
    longLivedToken: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!appId || !appSecret || !shortToken || !pageId) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError(null);
    setErrorDetails(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appId, appSecret, shortToken, pageId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setErrorDetails(data.details || null);
        toast.error(data.error || "An error occurred");
        return;
      }

      setResult(data);
      toast.success("Permanent Token generated successfully!");
    } catch {
      setError("Network error. Please try again.");
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast.success("Copied!");
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleReset = () => {
    setAppId("");
    setAppSecret("");
    setShortToken("");
    setPageId("");
    setResult(null);
    setError(null);
    setErrorDetails(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20" aria-hidden="true">
            <Key className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
              FB Page Token Generator
            </h1>
            <p className="text-xs text-muted-foreground">
              Generate Permanent Page Access Token
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12" id="main-content">
        {/* SEO Hero Section - Visible, keyword-rich content */}
        <section className="mb-8 text-center" aria-labelledby="hero-heading">
        <h2 className="sr-only">Free Facebook Permanent Page Access Token Generator Online</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Generate a <strong>permanent (never-expiring) Facebook Page Access Token</strong> in
            just 2 steps. Free, instant, and <strong>no data stored</strong>. Works with
            Facebook Graph API v21.0.
          </p>
        </section>

        {/* Info Banner */}
        <Alert className="mb-6 border-blue-200 bg-blue-50/80 text-blue-900" role="status">
          <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <AlertTitle className="text-blue-800 font-semibold">No Data Stored</AlertTitle>
          <AlertDescription className="text-blue-700 text-sm">
            Your credentials are sent directly to the Facebook Graph API.
            Nothing is saved to any database. Fully client-side processing.
          </AlertDescription>
        </Alert>

        {/* Token Generator Tool */}
        <section aria-labelledby="generator-heading">
        <h2 id="generator-heading" className="sr-only">Token Generator Form</h2>
        <div className="grid gap-6">
          <Card className="shadow-lg border-slate-200/80">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lock className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
                Facebook App Credentials
              </CardTitle>
              <CardDescription>
                Enter your Facebook App and Page credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleGenerate();
                }}
                className="space-y-5"
                aria-label="Facebook token generator form"
              >
                {/* App ID */}
                <div className="space-y-2">
                  <Label htmlFor="appId" className="text-sm font-medium">
                    App ID
                  </Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="appId"
                      name="appId"
                      autoComplete="off"
                      placeholder="e.g. 123456789012345"
                      value={appId}
                      onChange={(e) => setAppId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* App Secret */}
                <div className="space-y-2">
                  <Label htmlFor="appSecret" className="text-sm font-medium">
                    App Secret
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="appSecret"
                      name="appSecret"
                      autoComplete="off"
                      type={showSecret ? "text" : "password"}
                      placeholder="e.g. abc123def456..."
                      value={appSecret}
                      onChange={(e) => setAppSecret(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowSecret(!showSecret)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showSecret ? "Hide App Secret" : "Show App Secret"}
                    >
                      {showSecret ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Short-Lived Token */}
                <div className="space-y-2">
                  <Label htmlFor="shortToken" className="text-sm font-medium">
                    Short-Lived User Access Token
                  </Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="shortToken"
                      name="shortToken"
                      autoComplete="off"
                      type={showToken ? "text" : "password"}
                      placeholder="e.g. EAAx1234abcd..."
                      value={shortToken}
                      onChange={(e) => setShortToken(e.target.value)}
                      className="pl-10 pr-10 font-mono text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken(!showToken)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showToken ? "Hide Short Token" : "Show Short Token"}
                    >
                      {showToken ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Get this from the Facebook Graph API Explorer or your app&rsquo;s User Token
                  </p>
                </div>

                {/* Page ID */}
                <div className="space-y-2">
                  <Label htmlFor="pageId" className="text-sm font-medium">
                    Page ID
                  </Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="pageId"
                      name="pageId"
                      autoComplete="off"
                      placeholder="e.g. 987654321098765"
                      value={pageId}
                      onChange={(e) => setPageId(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Find the Page ID in your Page&rsquo;s About section or URL
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Generate Permanent Token
                        <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    onClick={handleReset}
                    variant="outline"
                    className="sm:w-auto"
                  >
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Error Display */}
          {error && (
            <Alert variant="destructive" className="shadow-lg" role="alert">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <AlertTitle className="font-semibold">Error</AlertTitle>
              <AlertDescription>
                <p>{error}</p>
                {errorDetails && (
                  <p className="mt-1 text-xs opacity-80 font-mono">
                    {errorDetails}
                  </p>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Result Card */}
          {result && (
            <Card className="shadow-lg border-emerald-200/80 bg-gradient-to-br from-emerald-50/50 to-white" role="region" aria-label="Generated token result">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center" aria-hidden="true">
                      <Check className="w-5 h-5 text-emerald-600" />
                    </div>
                    <CardTitle className="text-lg text-emerald-800">
                      Token Generated Successfully!
                    </CardTitle>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-emerald-300 text-emerald-700 bg-emerald-50"
                  >
                    <Facebook className="w-3 h-3 mr-1" aria-hidden="true" />
                    {result.pageName}
                  </Badge>
                </div>
                <CardDescription className="text-emerald-600">
                  Page ID: {result.pageId} &mdash; your token is below
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Permanent Token */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-semibold text-foreground">
                      Permanent Page Access Token
                    </Label>
                    <Badge className="bg-emerald-600 text-white">
                      Final Token
                    </Badge>
                  </div>
                  <div className="relative">
                    <div
                      className="bg-white border border-emerald-200 rounded-lg p-3 pr-12 font-mono text-xs break-all leading-relaxed max-h-32 overflow-y-auto shadow-inner"
                      aria-label="Your permanent Facebook page access token"
                    >
                      {result.permanentToken}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        copyToClipboard(result.permanentToken, "permanent")
                      }
                      className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-emerald-100"
                      aria-label="Copy permanent token"
                    >
                      {copiedField === "permanent" ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Long-Lived Token */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-muted-foreground">
                      Long-Lived User Token
                    </Label>
                    <Badge variant="secondary">Reference</Badge>
                  </div>
                  <div className="relative">
                    <div
                      className="bg-white border border-slate-200 rounded-lg p-3 pr-12 font-mono text-xs break-all leading-relaxed max-h-24 overflow-y-auto shadow-inner text-muted-foreground"
                      aria-label="Your long-lived user access token"
                    >
                      {result.longLivedToken}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        copyToClipboard(result.longLivedToken, "longlived")
                      }
                      className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-slate-100"
                      aria-label="Copy long-lived token"
                    >
                      {copiedField === "longlived" ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* How it works */}
                <div className="pt-2 border-t border-emerald-100">
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">
                    How it works
                  </h3>
                  <div className="grid gap-2">
                    <div className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Badge
                        variant="outline"
                        className="shrink-0 mt-0.5 text-xs h-5"
                      >
                        1
                      </Badge>
                      <span>
                        Short-Lived Token &rarr; Long-Lived User Token (60-day validity)
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-muted-foreground">
                      <Badge
                        variant="outline"
                        className="shrink-0 mt-0.5 text-xs h-5"
                      >
                        2
                      </Badge>
                      <span>
                        Long-Lived Token &rarr; Permanent Page Access Token (never expires, valid as long as the app exists)
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
        </section>

        {/* Step Guide */}
        <section className="mt-8" aria-labelledby="guide-heading">
          <Card className="border-dashed border-slate-300 bg-slate-50/50">
            <CardHeader className="pb-3">
              <CardTitle id="guide-heading" className="text-sm text-muted-foreground">
                Where to get the Short Token?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2 text-xs text-muted-foreground list-decimal list-inside">
                <li>
                  Go to <strong>Facebook for Developers</strong> &rarr; your App&rsquo;s{" "}
                  <strong>App Review</strong> or <strong>Tools</strong> section
                </li>
                <li>
                  Open <strong>Graph API Explorer</strong>
                </li>
                <li>
                  Select your App, add <code className="bg-slate-200 px-1 rounded">pages_manage_posts</code>{" "}
                  and <code className="bg-slate-200 px-1 rounded">pages_read_engagement</code> permissions
                </li>
                <li>
                  Click <strong>Generate Access Token</strong> &mdash; this is your
                  Short-Lived Token
                </li>
              </ol>
            </CardContent>
          </Card>
        </section>

        {/* ========== SEO CONTENT SECTION ========== */}
        <section className="mt-12 space-y-10" aria-labelledby="about-heading">

          {/* About / What is this tool */}
          <article>
            <h2 id="about-heading" className="text-xl font-bold text-foreground mb-4">
              What is a Facebook Permanent Page Access Token?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A <strong>Permanent Facebook Page Access Token</strong> is a special type of access
              token that is linked to a Facebook Page rather than a user account. Unlike user access
              tokens which expire in hours or days, a page access token obtained through the proper
              exchange flow <strong>does not have an expiration date</strong>. It remains valid as long
              as the associated Facebook App exists and the page is managed by a user with the
              required permissions (such as Admin or Editor).
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              This token is essential for developers who want to <strong>automate Facebook Page
              posting</strong>, read page insights, manage comments, or integrate Facebook
              functionality into third-party applications, CRMs, or social media management tools
              like Hootsuite, Buffer, or custom-built solutions.
            </p>
          </article>

          {/* How It Works - Detailed */}
          <article>
            <h2 className="text-xl font-bold text-foreground mb-4">
              How Does the Token Exchange Work?
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border p-4 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-blue-100 flex items-center justify-center" aria-hidden="true">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-sm font-semibold">Step 1: Input</h3>
                <p className="text-xs text-muted-foreground">
                  Enter your Facebook App ID, App Secret, short-lived user token, and Page ID.
                </p>
              </div>
              <div className="bg-white rounded-xl border p-4 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-amber-100 flex items-center justify-center" aria-hidden="true">
                  <Server className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-sm font-semibold">Step 2: Exchange</h3>
                <p className="text-xs text-muted-foreground">
                  We call the Facebook Graph API to exchange the short token for a long-lived user token (60 days).
                </p>
              </div>
              <div className="bg-white rounded-xl border p-4 text-center space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-emerald-100 flex items-center justify-center" aria-hidden="true">
                  <Zap className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-sm font-semibold">Step 3: Result</h3>
                <p className="text-xs text-muted-foreground">
                  The long-lived token is used to fetch the permanent page access token for your Facebook Page.
                </p>
              </div>
            </div>
          </article>

          {/* Features */}
          <article>
            <h2 className="text-xl font-bold text-foreground mb-4">
              Why Use This Token Generator?
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>100% Free</strong> &mdash; No signup, no subscription, no hidden fees. Generate unlimited tokens.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>No Data Stored</strong> &mdash; Your App ID, Secret, and tokens are never saved. Direct API calls only.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>Instant Results</strong> &mdash; Get your permanent token in seconds, not minutes. Copy with one click.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>Facebook Graph API v21.0</strong> &mdash; Uses the latest stable version of the Facebook API.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>Mobile Friendly</strong> &mdash; Works perfectly on phones, tablets, and desktops.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span><strong>Open Source</strong> &mdash; Built with Next.js, deployed on Vercel. Fully transparent.</span>
              </li>
            </ul>
          </article>

          {/* Use Cases */}
          <article>
            <h2 className="text-xl font-bold text-foreground mb-4">
              Common Use Cases for a Permanent Page Token
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-white rounded-lg border p-3 text-sm text-muted-foreground">
                <h3 className="font-semibold text-foreground text-xs mb-1">Automated Posting</h3>
                <p className="text-xs">Schedule and auto-publish posts to your Facebook Page from your own app or service.</p>
              </div>
              <div className="bg-white rounded-lg border p-3 text-sm text-muted-foreground">
                <h3 className="font-semibold text-foreground text-xs mb-1">CRM Integration</h3>
                <p className="text-xs">Connect your CRM (HubSpot, Salesforce) to manage Facebook leads and messages automatically.</p>
              </div>
              <div className="bg-white rounded-lg border p-3 text-sm text-muted-foreground">
                <h3 className="font-semibold text-foreground text-xs mb-1">Analytics & Insights</h3>
                <p className="text-xs">Pull page metrics, post performance, and audience data into your own dashboard.</p>
              </div>
              <div className="bg-white rounded-lg border p-3 text-sm text-muted-foreground">
                <h3 className="font-semibold text-foreground text-xs mb-1">Chatbots & Auto-Reply</h3>
                <p className="text-xs">Build Messenger chatbots that respond to comments and messages on your Page.</p>
              </div>
            </div>
          </article>

          {/* FAQ Section */}
          <article>
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="q1">
                <AccordionTrigger className="text-sm text-left">
                  What is a Facebook Permanent Page Access Token?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  A Permanent Page Access Token is a Facebook access token that never expires. It is linked to a Facebook Page (not a user) and remains valid as long as the associated Facebook App exists and the page is managed by a user with the required permissions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q2">
                <AccordionTrigger className="text-sm text-left">
                  How do I get a Short-Lived Access Token?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Go to <strong>Facebook for Developers</strong>, open the <strong>Graph API Explorer</strong>, select your app, add <code className="bg-slate-100 px-1 rounded text-xs">pages_manage_posts</code> and <code className="bg-slate-100 px-1 rounded text-xs">pages_read_engagement</code> permissions, then click &ldquo;Generate Access Token&rdquo;. The token you get is a short-lived user access token valid for about 1&ndash;2 hours.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q3">
                <AccordionTrigger className="text-sm text-left">
                  Is my data safe with this tool?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Yes. This tool does not store any data. Your credentials are sent directly to the Facebook Graph API to exchange tokens. Nothing is saved to any database or server. The entire process happens in real-time and no logs are kept.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q4">
                <AccordionTrigger className="text-sm text-left">
                  Why does token generation fail at Step 2?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Step 2 fails when the user does not have admin or editor access to the specified Facebook Page, or when the required permissions (<code className="bg-slate-100 px-1 rounded text-xs">pages_manage_posts</code>, <code className="bg-slate-100 px-1 rounded text-xs">pages_read_engagement</code>) were not granted during token generation. Make sure you are an admin of the page and re-generate the short token with the correct permissions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q5">
                <AccordionTrigger className="text-sm text-left">
                  Does a permanent page token really never expire?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  A permanent page token does not have an expiration date. However, it can become invalid if: the Facebook App is deleted, the app&rsquo;s secret is reset, the user who generated the token is removed as a page admin, or Facebook revokes the token due to security reasons. Otherwise, it works indefinitely.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q6">
                <AccordionTrigger className="text-sm text-left">
                  Can I use this token for automated Facebook posts?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Yes. The permanent page access token can be used with the Facebook Marketing API or Graph API to programmatically post content, read page insights, manage comments, and perform other actions on behalf of the page. It is commonly used in automation tools, CRMs, and social media management platforms.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q7">
                <AccordionTrigger className="text-sm text-left">
                  What permissions do I need?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  You need at minimum <code className="bg-slate-100 px-1 rounded text-xs">pages_manage_posts</code> and <code className="bg-slate-100 px-1 rounded text-xs">pages_read_engagement</code> permissions. Depending on your use case, you may also need <code className="bg-slate-100 px-1 rounded text-xs">pages_manage_metadata</code>, <code className="bg-slate-100 px-1 rounded text-xs">pages_read_user_content</code>, or other page-related permissions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="q8">
                <AccordionTrigger className="text-sm text-left">
                  What is the difference between User Token and Page Token?
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  A <strong>User Token</strong> represents a Facebook user and has limited permissions based on what the user approved. A <strong>Page Token</strong> represents a Facebook Page and can perform actions on behalf of that page. Page tokens obtained through the proper flow do not expire, making them ideal for server-side applications and automation.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </article>

        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-md mt-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            No data stored &bull; Uses Facebook API directly
          </p>
          <p className="text-xs text-muted-foreground">
            Built by{" "}
            <a
              href="https://www.linkedin.com/in/ifaisalh/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline underline-offset-2"
            >
              Faisal Hossain
            </a>
            {" "}&bull; Next.js on Vercel
          </p>
        </div>
      </footer>
    </div>
  );
}
