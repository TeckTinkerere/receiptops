export async function callViaChatGPTSession(prompt: string): Promise<string | null> {
  if (!process.env.CHATGPT_SESSION_TOKEN) return null;

  try {
    const importer = new Function("specifier", "return import(specifier)");
    const mod = (await importer("chatgpt")) as {
      ChatGPTUnofficialProxyAPI?: new (options: { accessToken: string }) => {
        sendMessage: (input: string) => Promise<{ text: string }>;
      };
    };
    if (!mod.ChatGPTUnofficialProxyAPI) {
      console.warn("[ReceiptOps] ChatGPT session route unavailable in installed chatgpt package.");
      return null;
    }
    const api = new mod.ChatGPTUnofficialProxyAPI({
      accessToken: process.env.CHATGPT_SESSION_TOKEN
    });
    const res = await api.sendMessage(prompt);
    return res.text;
  } catch (error) {
    console.warn("[ReceiptOps] ChatGPT session route failed:", error);
    return null;
  }
}
