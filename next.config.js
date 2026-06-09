/** @type {import('next').NextConfig} */
const nextConfig = {
  // Wichtig für den Multi-Stage Build (Aufgabe 1):
  // erzeugt einen eigenständigen Server unter .next/standalone
  output: 'standalone',
};

module.exports = nextConfig;
