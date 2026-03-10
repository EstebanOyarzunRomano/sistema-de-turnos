import { createLovableConfig } from "lovable-agent-playwright-config/config";

export default createLovableConfig({
  timeout: 60000,
  use: {
    baseURL: 'http://localhost:3000',
  },
});
