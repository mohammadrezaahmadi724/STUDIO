export async function sendWelcomeSms(userName: string, recipientNumber: string) {
  const apiKey = process.env.IPPANEL_API_KEY;
  const senderNumber = process.env.IPPANEL_SENDER_NUMBER;
  const baseUrl = "https://ippanel.com/api/send";

  if (!apiKey || !senderNumber) {
    console.error("SMS service is not configured. Missing API key or sender number.");
    return { success: false, error: "SMS service not configured." };
  }

  const message = `Welcome to PanelPro, ${userName}! We're glad to have you.`;

  try {
    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `APIKey ${apiKey}`,
      },
      body: JSON.stringify({
        sending_type: "webservice",
        from_number: senderNumber,
        message: message,
        params: {
          recipients: [recipientNumber],
        },
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.meta.status) {
      console.error("Failed to send SMS:", result.meta.message);
      return { success: false, error: result.meta.message };
    }

    console.log("Welcome SMS sent successfully to:", recipientNumber);
    return { success: true, data: result.data };

  } catch (error) {
    console.error("Error sending SMS:", error);
    return { success: false, error: "An unexpected error occurred while sending SMS." };
  }
}
