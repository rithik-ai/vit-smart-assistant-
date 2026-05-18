const subnets = ['10.12.150', '192.168.1', '192.168.0', '192.168.29', '192.168.137', '192.168.2'];
const devOrigins = [
  'localhost:3000',
  '127.0.0.1:3000',
  '0.0.0.0:3000',
  'e28c50e73de3f4.lhr.life',
  '042be86f84df053a-157-51-65-198.serveousercontent.com'
];

for (const subnet of subnets) {
  for (let i = 1; i <= 254; i++) {
    const ip = `${subnet}.${i}`;
    devOrigins.push(ip);
    devOrigins.push(`${ip}:3000`);
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  allowedDevOrigins: devOrigins,
};

export default nextConfig;
