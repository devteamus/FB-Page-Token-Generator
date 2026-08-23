import { NextRequest, NextResponse } from "next/server";

const FB_GRAPH_API = "https://graph.facebook.com/v21.0";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { appId, appSecret, shortToken, pageId } = body;

    if (!appId || !appSecret || !shortToken || !pageId) {
      return NextResponse.json(
        { error: "All fields are required (App ID, App Secret, Short Token, Page ID)" },
        { status: 400 }
      );
    }

    // Step 1: Exchange short-lived token for long-lived token
    const longLivedTokenUrl = new URL(`${FB_GRAPH_API}/oauth/access_token`);
    longLivedTokenUrl.searchParams.set("grant_type", "fb_exchange_token");
    longLivedTokenUrl.searchParams.set("client_id", appId);
    longLivedTokenUrl.searchParams.set("client_secret", appSecret);
    longLivedTokenUrl.searchParams.set("fb_exchange_token", shortToken);

    const longLivedRes = await fetch(longLivedTokenUrl.toString(), {
      method: "GET",
    });

    if (!longLivedRes.ok) {
      const errorData = await longLivedRes.json();
      return NextResponse.json(
        {
          error: "Failed to get long-lived token",
          details: errorData?.error?.message || "Unknown error",
          step: 1,
        },
        { status: 400 }
      );
    }

    const longLivedData = await longLivedRes.json();
    const longLivedToken = longLivedData.access_token;

    if (!longLivedToken) {
      return NextResponse.json(
        {
          error: "No access_token found in long-lived token response",
          step: 1,
        },
        { status: 400 }
      );
    }

    // Step 2: Get permanent page access token
    const pageTokenUrl = new URL(`${FB_GRAPH_API}/${pageId}`);
    pageTokenUrl.searchParams.set("fields", "access_token,name,id");
    pageTokenUrl.searchParams.set("access_token", longLivedToken);

    const pageTokenRes = await fetch(pageTokenUrl.toString(), {
      method: "GET",
    });

    if (!pageTokenRes.ok) {
      const errorData = await pageTokenRes.json();
      return NextResponse.json(
        {
          error: "Failed to get page access token",
          details: errorData?.error?.message || "Unknown error",
          step: 2,
        },
        { status: 400 }
      );
    }

    const pageData = await pageTokenRes.json();

    if (!pageData.access_token) {
      return NextResponse.json(
        {
          error: "No access_token on the page. Do you have permission to manage this page?",
          step: 2,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      pageName: pageData.name || "Unknown",
      pageId: pageData.id,
      permanentToken: pageData.access_token,
      longLivedToken: longLivedToken,
    });
  } catch (error) {
    console.error("Token generation error:", error);
    return NextResponse.json(
      { error: "Server error occurred", details: String(error) },
      { status: 500 }
    );
  }
}
