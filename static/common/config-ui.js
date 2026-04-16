import { view } from "@forge/bridge";
import { workflowRules } from "@forge/jira-bridge";

const DEFAULT_JQL = "parent = ${issue.key} and statusCategory != Done";

function getInitialValue(configuration) {
  const savedJql =
    typeof configuration?.jqlQuery === "string" ? configuration.jqlQuery.trim() : "";
  return savedJql || DEFAULT_JQL;
}

export async function initConfigUi({ readOnly }) {
  const textarea = document.querySelector("[data-jql-input]");
  const status = document.querySelector("[data-status]");

  if (!textarea) {
    throw new Error("Missing JQL input element.");
  }

  const context = await view.getContext();
  const initialValue = getInitialValue(context?.extension?.validatorConfig);

  textarea.value = initialValue;

  if (readOnly) {
    textarea.setAttribute("readonly", "readonly");
    return;
  }

  workflowRules.onConfigure(async () =>
    JSON.stringify({
      jqlQuery: textarea.value.trim() || DEFAULT_JQL,
    }),
  ).catch((error) => {
    console.error("Unable to register workflow validator configuration.", error);
    if (status) {
      status.textContent = "Configuration could not be initialised.";
    }
  });

  if (status) {
    status.textContent = "Save the workflow transition to persist this JQL.";
  }
}
