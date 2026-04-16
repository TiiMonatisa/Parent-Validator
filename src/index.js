import api, { route } from "@forge/api";

const DEFAULT_JQL_TEMPLATE = "parent = ${issue.key} and statusCategory != Done";

const resolveJql = (issueKey, configuration) => {
  const configuredJql =
    typeof configuration?.jqlQuery === "string" ? configuration.jqlQuery.trim() : "";
  const jqlTemplate = configuredJql || DEFAULT_JQL_TEMPLATE;
  return jqlTemplate.replace(/\$\{issue\.key\}/g, issueKey);
};

export const run = async ({ issue, configuration }) => {
  console.log(`Issue triggered: ${issue.key}`);

  const jql = resolveJql(issue.key, configuration);
  console.log(`JQL Query: ${jql}`);

  const response = await api.asApp().requestJira(route`/rest/api/latest/search/jql?jql=${jql}`);

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Jira search failed: ${response.status} ${errorText}`);
    return {
      result: false,
      errorMessage: "The validator query could not be executed. Check the workflow validator configuration.",
    };
  }

  const data = await response.json();
  console.log(`Response: ${JSON.stringify(data.issues)}`);
  const numberOfIssues = data.issues.length;
  console.log(`Issues found: ${numberOfIssues}`);

  return {
    result: numberOfIssues <= 0,
    errorMessage: `Children of ${issue.key} need to be done`,
  };
};
