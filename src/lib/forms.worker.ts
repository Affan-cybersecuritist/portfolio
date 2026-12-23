import { getForm } from "./forms";

// Building a model takes up to 0.2 s, which would freeze the page if it ran there.
self.onmessage = (e: MessageEvent<string[]>) => {
  for (const name of e.data) self.postMessage({ name, form: getForm(name) });
};
