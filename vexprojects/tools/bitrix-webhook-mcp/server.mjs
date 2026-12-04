import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

const webhookUrl = process.env.BITRIX_WEBHOOK_URL;
delete process.env.BITRIX_WEBHOOK_URL;

if (!webhookUrl) {
  console.error("Bitrix MCP could not read its credential.");
  process.exit(1);
}

let webhookBase;
let webhookSecret;

try {
  const parsed = new URL(webhookUrl);
  const pathParts = parsed.pathname.split("/").filter(Boolean);
  const validPath = /^\/rest\/(?:api\/)?\d+\/[^/]+\/?$/.test(parsed.pathname);

  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "vexnet.bitrix24.com.br" ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    !validPath
  ) {
    throw new Error("invalid webhook address");
  }

  webhookBase = `${parsed.origin}${parsed.pathname.replace(/\/+$/, "")}/`;
  webhookSecret = pathParts.at(-1);
} catch {
  console.error("Bitrix MCP credential is not a valid VEXNET HTTPS webhook.");
  process.exit(1);
}

function redact(value) {
  if (typeof value === "string") {
    let safe = value.split(webhookUrl).join("[webhook URL redacted]");
    if (webhookSecret) {
      safe = safe.split(webhookSecret).join("[webhook token redacted]");
      safe = safe
        .split(encodeURIComponent(webhookSecret))
        .join("[webhook token redacted]");
    }
    return safe;
  }

  if (Array.isArray(value)) return value.map(redact);

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [redact(key), redact(nested)]),
    );
  }

  return value;
}

async function callBitrix(method, parameters = {}, routeFamily = "standard") {
  const methodBase =
    routeFamily === "api"
      ? webhookBase.replace(/\/rest\/(?!api\/)/, "/rest/api/")
      : webhookBase.replace(/\/rest\/api\//, "/rest/");
  const endpoint = new URL(
    routeFamily === "api" ? method : `${method}.json`,
    methodBase,
  );
  let response;
  let payload;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify(parameters),
      redirect: "error",
      signal: AbortSignal.timeout(90_000),
    });

    const body = await response.text();
    try {
      payload = JSON.parse(body);
    } catch {
      payload = { response: body };
    }
  } catch {
    return {
      isError: true,
      content: [{ type: "text", text: "Bitrix REST request failed or timed out." }],
    };
  }

  const safePayload = redact(payload);
  const hasBitrixError =
    safePayload && typeof safePayload === "object" && "error" in safePayload;

  return {
    isError: !response.ok || Boolean(hasBitrixError),
    content: [{ type: "text", text: JSON.stringify(safePayload, null, 2) }],
  };
}

function createServer() {
  const server = new McpServer({
    name: "vexprojects-bitrix-webhook",
    version: "1.0.0",
  });

  server.registerTool(
    "bitrix_rest_call",
    {
      title: "Bitrix REST call",
      description:
        "Calls any Bitrix24 REST method available to the stored webhook. Supports read, create, update, delete, and other operations according to the webhook owner's Bitrix permissions and granted scopes. Supply the REST method name and its raw parameter object. This tool can change or delete portal data; inspect the method and parameters before calling it.",
      inputSchema: z.object({
        method: z
          .string()
          .min(1)
          .max(128)
          .regex(/^[A-Za-z][A-Za-z0-9_.]*$/)
          .describe("Bitrix24 REST method, for example tasks.task.list"),
        routeFamily: z
          .enum(["standard", "api"])
          .optional()
          .describe(
            "REST route family: standard uses /rest/; api uses /rest/api/. Follow the endpoint shown in the method documentation.",
          ),
        parameters: z
          .record(z.string(), z.unknown())
          .optional()
          .describe("The parameter object expected by that REST method"),
      }),
      annotations: {
        readOnlyHint: false,
        destructiveHint: true,
        openWorldHint: true,
      },
    },
    async ({ method, parameters, routeFamily }) =>
      callBitrix(method, parameters ?? {}, routeFamily ?? "standard"),
  );

  server.registerTool(
    "bitrix_server_time",
    {
      title: "Bitrix server time",
      description: "Reads the current Bitrix24 server time as a connection check.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, destructiveHint: false },
    },
    async () => callBitrix("server.time"),
  );

  server.registerTool(
    "bitrix_available_scopes",
    {
      title: "Bitrix available scopes",
      description:
        "Reads the REST permission scopes available to the stored Bitrix24 webhook.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, destructiveHint: false },
    },
    async () => callBitrix("scope", { full: true }),
  );

  return server;
}

try {
  await serveStdio(createServer);
} catch {
  console.error("Bitrix MCP failed to start.");
  process.exitCode = 1;
}
