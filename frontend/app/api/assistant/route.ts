import { forwardSubmission } from "../forward-submission";

export function POST(request: Request) {
  return forwardSubmission(request, "/api/assistant");
}
