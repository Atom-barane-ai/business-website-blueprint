import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { DocState } from "@/lib/types";

interface Props {
  id: string;
  label: string;
  value: DocState;
  error?: string | undefined;
  onChange: (value: DocState) => void;
}

export function DocumentRow({ id, label, value, error, onChange }: Props) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <FileText className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-foreground">{label}</h2>
          {value.fileName ? (
            <p data-testid={`${id}-file`} className="truncate text-sm font-medium text-success-foreground">
              {value.fileName}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">{value.later ? "Will be uploaded later" : "No file chosen"}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="tap" className="cursor-pointer">
            <label htmlFor={`${id}-input`}>
              <Upload aria-hidden />
              {value.fileName ? "Replace file" : "Choose file"}
            </label>
          </Button>
          <input
            id={`${id}-input`}
            type="file"
            className="sr-only"
            aria-label={`${label} file`}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onChange({ fileName: file.name, later: false });
              event.target.value = "";
            }}
          />
          {value.fileName ? (
            <Button variant="ghost" size="tap" onClick={() => onChange({ fileName: "", later: false })}>
              <X aria-hidden />
              Remove
            </Button>
          ) : null}
        </div>
        <label htmlFor={`${id}-later`} className="flex min-h-12 cursor-pointer items-center gap-3 text-base font-medium text-foreground">
          <Checkbox
            id={`${id}-later`}
            checked={value.later}
            disabled={Boolean(value.fileName)}
            onCheckedChange={(checked) => onChange({ fileName: "", later: checked === true })}
            className="size-5"
          />
          Upload later
        </label>
      </div>
      {error ? <p className="mt-2 text-sm font-medium text-destructive">{error}</p> : null}
    </div>
  );
}
