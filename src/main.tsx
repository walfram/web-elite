import {StrictMode} from "react";
import * as ReactDOM from "react-dom/client";
import {RouterProvider} from "react-router";
import {Provider} from "react-redux";
import {router} from "@/app/router.tsx";
import {store} from "@/app/store.ts";
import "@/styles/global.css";
import "@/styles/layout.css";


const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>
);
