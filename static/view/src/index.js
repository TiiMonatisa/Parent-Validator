import { initConfigUi } from "../../common/config-ui";

initConfigUi({ readOnly: true }).catch((error) => {
  console.error(error);
});
