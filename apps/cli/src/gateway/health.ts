export interface GatewayTransport {
  inject(request: {
    method: "GET";
    url: "/health";
    headers: {
      authorization: string;
    };
  }): Promise<{
    statusCode: number;
    json(): unknown;
  }>;
}

/**
 * Check the authenticated gateway health endpoint.
 *
 * Does not create network connections or persist credentials.
 */
export async function getGatewayHealth(
  transport: GatewayTransport,
  token: string,
): Promise<"ok"> {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) {
    throw new Error("Invalid gateway authentication token.");
  }

  const response = await transport.inject({
    method: "GET",
    url: "/health",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });

  if (response.statusCode !== 200) {
    throw new Error(
      `Gateway health check failed: HTTP ${response.statusCode}`,
    );
  }

  const data: unknown = response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("status" in data) ||
    data.status !== "ok"
  ) {
    throw new Error("Unexpected gateway health response.");
  }

  return "ok";
}
