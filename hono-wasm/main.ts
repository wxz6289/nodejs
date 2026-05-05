function register() {
  navigator.serviceWorker
    .register("/sw.ts", { type: "module", scope: "/sw" })
    .then(
      (registration) => {
        console.log(
          "Service Worker registered with scope:",
          registration.scope,
        );
      },
      (error) => {
        console.error("Service Worker registration failed:", error);
      },
    );
}

function start() {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      console.log("Service Worker found with scope:", registration.scope);
      registration.unregister();
    }
    register();
  });
}

start();
