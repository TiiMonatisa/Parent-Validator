import { initConfigUi } from "../../common/config-ui";

initConfigUi({ readOnly: false }).catch((error) => {
  console.error(error);
});
