import { NextResponse } from "next/server";

/**
 * POST /api/orders
 *
 * Production flow:
 * 1. Validate cart + customer payload
 * 2. Create Square payment with client-provided source_id (card nonce)
 * 3. Persist order + line items in Supabase
 * 4. Send confirmation email
 * 5. Return order id
 *
 * Until Square credentials are set, this returns a structured demo response.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Guard: require basic fields
    if (!body?.customer?.email || !Array.isArray(body?.items)) {
      return NextResponse.json(
        { error: "Invalid order payload" },
        { status: 400 }
      );
    }

    const squareToken = process.env.SQUARE_ACCESS_TOKEN;
    const squareAppId = process.env.NEXT_PUBLIC_SQUARE_APPLICATION_ID;

    if (!squareToken || !squareAppId) {
      // Demo mode — no live charge
      const orderId = `TE-DEMO-${Date.now().toString(36).toUpperCase()}`;
      return NextResponse.json({
        success: true,
        mode: "demo",
        orderId,
        message:
          "Order accepted in demo mode. Add Square credentials to enable live payments.",
      });
    }

    // --- Live Square integration (outline) ---
    // const { Client, Environment } = require("square");
    // const client = new Client({
    //   accessToken: squareToken,
    //   environment:
    //     process.env.SQUARE_ENVIRONMENT === "production"
    //       ? Environment.Production
    //       : Environment.Sandbox,
    // });
    // const { result } = await client.paymentsApi.createPayment({
    //   sourceId: body.paymentSourceId,
    //   idempotencyKey: crypto.randomUUID(),
    //   amountMoney: {
    //     amount: BigInt(Math.round(body.total * 100)),
    //     currency: "USD",
    //   },
    //   locationId: process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID,
    // });
    // Then insert into Supabase...

    return NextResponse.json({
      success: true,
      mode: "configured",
      message: "Square credentials detected — implement payment call above.",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Order processing failed" },
      { status: 500 }
    );
  }
}
