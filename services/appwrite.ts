import { Platform } from "react-native";
import { Account, Client, Databases } from "react-native-appwrite";

const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DB_ID,
  tables: {
    notes: process.env.EXPO_PUBLIC_APPWRITE_TABLE_NOTES_ID,
  },
};

const client = new Client();
if (typeof config.endpoint === "string" && config.endpoint.length > 0) {
  client.setEndpoint(config.endpoint);
} else {
  console.warn("Appwrite endpoint is not set or invalid:", config.endpoint);
}
if (typeof config.projectId === "string" && config.projectId.length > 0) {
  client.setProject(config.projectId);
} else {
  console.warn("Appwrite projectId is not set or invalid:", config.projectId);
}

const database = new Databases(client);

switch (Platform.OS) {
  case "ios":
    if (process.env.EXPO_PUBLIC_APPWRITE_BUNDLE_ID) {
      client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_BUNDLE_ID);
    }
    break;
  case "android":
    if (process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME) {
      client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME);
    }
    break;
  default:
    break;
}

const account = new Account(client);

export { account, client, config, database };
