import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Disable turbopack for build — rivetkit's WASM loader is not yet compatible
	serverExternalPackages: ["rivetkit"],
};

export default nextConfig;
