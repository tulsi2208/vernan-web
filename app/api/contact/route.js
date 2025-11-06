export async function POST(request) {
  try {
    const body = await request.json();
    console.log("🔵 API Route - Received request body:", body);

    const apiUrl = "https://vernanbackend.ezlab.in/api/contact-us/";
    console.log("🔵 API Route - Calling external API:", apiUrl);

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(body),
    });

    console.log("🔵 API Route - External API response status:", response.status);
    console.log("🔵 API Route - External API response ok:", response.ok);

    const data = await response.json();
    console.log("🔵 API Route - External API response data:", data);

    if (response.ok || response.status === 200 || response.status === 201) {
      console.log("✅ API Route - Success! Returning data to client");
      return Response.json(data, { status: 200 });
    } else {
      console.error("❌ API Route - External API returned error:", data);
      return Response.json(
        { error: data.message || "Failed to submit form" },
        { status: response.status }
      );
    }
  } catch (error) {
    console.error("❌ API Route - Error occurred:", error);
    console.error("❌ API Route - Error name:", error.name);
    console.error("❌ API Route - Error message:", error.message);
    console.error("❌ API Route - Error stack:", error.stack);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

