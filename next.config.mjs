import os from "node:os";

// This computer's own network addresses, so a phone on the same Wi-Fi can use the dev server.
const ownAddresses = Object.values(os.networkInterfaces())
  .flat()
  .filter((a) => a && a.family === "IPv4" && !a.internal)
  .map((a) => a.address);

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  allowedDevOrigins: ownAddresses,
};

export default nextConfig;
