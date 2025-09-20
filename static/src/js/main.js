import "../css/styles.css";
// Import du webfont Tabler Icons (certains builds n'ont pas /dist)
// import "@tabler/icons-webfont/tabler-icons.min.css";
import "sweetalert2/dist/sweetalert2.min.css";

import { createApp } from "vue";

import App from "./App.vue";

const app = createApp(App);

app.mount("#app");
