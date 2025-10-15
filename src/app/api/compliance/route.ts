interface ComplianceRequestBody {
    address: string;
    chain: string;
}

export async function POST(req: Request) {
    try {
        const {address} = (await req.json()) as ComplianceRequestBody;

        if (!address) {
            return Response.json(
                {success: false, error: "Missing 'address' in request body"},
                {status: 400}
            );
        }

        const idempotencyKey = crypto.randomUUID();
        const chain = "ETH-SEPOLIA";
        const complianceEnabled = process.env.CIRCLE_ENABLE_COMPLIANCE === "true";
        if (!complianceEnabled) {
            console.log("Compliance check not enabled");
            return Response.json({
                success: true,
                isApproved: true,
                data: {
                    message: "Compliance check is disabled"
                }
            });
        }

        const res = await fetch("https://api.circle.com/v1/w3s/compliance/screening/addresses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.CIRCLE_API_KEY}`,
            },
            body: JSON.stringify({
                idempotencyKey,
                address,
                chain,
            }),
        });

        const data = await res.json();

        const isApproved = data?.data?.result === "APPROVED";
        return Response.json({
            success: true,
            isApproved,
            data: data?.data
        });
    } catch (error) {
        console.error("Compliance API error:", error);
        return Response.json(
            {success: false, error: "Internal Server Error"},
            {status: 500}
        );
    }
}
