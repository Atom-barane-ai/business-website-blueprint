import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { DocumentRow } from "@/components/DocumentRow";
import { ErrorSummary, StepActions } from "@/components/StepActions";
import { PageHeading } from "@/components/fields";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/format";
import { draftStore, updateDraft, useStore } from "@/lib/store";
import { DOC_KEYS, DOCUMENT_LABELS } from "@/lib/tracking";
import { hasErrors, validateDocuments } from "@/lib/validation";

export const Route = createFileRoute("/_portal/book/documents")({
  head: () => pageHead("Documents", "Upload export documents for your reefer booking now or later."),
  component: DocumentsPage,
});

function DocumentsPage() {
  const draft = useStore(draftStore);
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  if (!draft) return null;
  const documents = draft.documents;
  const errors = submitted ? validateDocuments(documents) : {};

  function onContinue() {
    setSubmitted(true);
    if (hasErrors(validateDocuments(documents))) return;
    void navigate({ to: "/book/review" });
  }

  return (
    <div>
      <PageHeading title="Documents" description="Upload each document now, or tick Upload later. Demo: files are not sent anywhere." />
      <div className="space-y-3">
        {DOC_KEYS.map((key) => (
          <DocumentRow key={key} id={`doc-${key}`} label={DOCUMENT_LABELS[key]} value={documents[key]} error={errors[key]} onChange={(value) => updateDraft({ documents: { ...documents, [key]: value } })} />
        ))}
      </div>
      <ErrorSummary show={hasErrors(errors)} />
      <StepActions backTo="/book/receiver">
        <Button variant="action" size="tap" onClick={onContinue}>
          Continue to review
        </Button>
      </StepActions>
    </div>
  );
}
