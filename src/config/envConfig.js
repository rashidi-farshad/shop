import "dotenv/config";

const env = {
  port: Number(process.env.PORT) || 3000,
  dbUri: process.env.DB_URI,
  jwtAccessToken: process.env.JWT_ACCESS_TOKEN,
  jwtRefreshToken: process.env.JWT_REFRESH_TOKEN,
};

export default env;
