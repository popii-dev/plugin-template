import type { PopiiPlugin, PopiiClient } from "popii";

// Augment the Pop context with your plugin's properties and methods.
// These become available as pop.yourThing inside commands and events.
declare module "popii" {
  interface Pop {
    // example: yourThing: { doSomething(): void };
  }
  interface EventPop {
    // mirror anything you add to Pop
  }
}

export interface YourPluginOptions {
  // define your config options here
}

export function yourPlugin(options: YourPluginOptions = {}): PopiiPlugin {
  return {
    name: "popii-plugin-yourplugin",

    // uncomment if this plugin requires another to be loaded first:
    // requires: ["popii-sqlite"],

    setup(client: PopiiClient) {
      // runs once at startup — register listeners, init DB tables, etc.
    },

    onContextCreate(pop) {
      // runs on every command and event — inject into pop context here
    },

    ready(client: PopiiClient) {
      // runs after the bot connects to Discord
    },

    cleanup() {
      // runs on graceful shutdown — close connections, clear intervals
    },
  };
}
