import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { PRODUCTS, SERVICES } from "@/data/catalog";
import { clean, enquiryMessage, validateEnquiry, waLink, type EnquiryFields, type FieldErrors } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/utils/cn";

const OTHER = "Other / Not sure yet";
const empty: EnquiryFields = { name: "", service: "", quantity: "", message: "" };

const inputCls = (invalid: boolean) =>
  cn(
    "mt-2 w-full rounded-lg border bg-white px-4 py-3.5 text-[0.97rem] text-navy-900 placeholder:text-slate-400 transition focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/15",
    invalid ? "border-red-500" : "border-line hover:border-navy-900/40",
  );

export function EnquiryForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<EnquiryFields>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const options = [...SERVICES.map((s) => s.title), ...PRODUCTS.map((p) => p.name)];

  // Pre-select a service passed via ?service=
  const prefill = params.get("service");
  useEffect(() => {
    if (prefill && options.includes(prefill)) setValues((v) => ({ ...v, service: prefill }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill]);

  const set = (k: keyof EnquiryFields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned: EnquiryFields = {
      name: clean(values.name),
      service: values.service,
      quantity: clean(values.quantity),
      message: clean(values.message),
    };
    const errs = validateEnquiry(cleaned);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof EnquiryFields)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setSent(null);
      return;
    }
    const url = waLink(enquiryMessage(cleaned));
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  };

  const err = (k: keyof EnquiryFields) =>
    errors[k] ? (
      <p id={`${k}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600">
        <AlertCircle className="h-4 w-4 shrink-0" /> {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof EnquiryFields) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="WhatsApp enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-navy-900">
            Customer Name <span className="text-red-600">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={60} value={values.name} onChange={set("name")} placeholder="Your full name" className={inputCls(!!errors.name)} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="quantity" className="text-sm font-semibold text-navy-900">
            Quantity <span className="text-red-600">*</span>
          </label>
          <input id="quantity" name="quantity" type="text" maxLength={40} value={values.quantity} onChange={set("quantity")} placeholder="e.g. 1000 pieces" className={inputCls(!!errors.quantity)} {...aria("quantity")} />
          {err("quantity")}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="text-sm font-semibold text-navy-900">
          Product / Service <span className="text-red-600">*</span>
        </label>
        <select id="service" name="service" value={values.service} onChange={set("service")} className={inputCls(!!errors.service)} {...aria("service")}>
          <option value="">Select a product or service</option>
          <optgroup label="Services">
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Products">
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </optgroup>
          <option value={OTHER}>{OTHER}</option>
        </select>
        {err("service")}
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-navy-900">
          Requirements / Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={800}
          value={values.message}
          onChange={set("message")}
          placeholder="Tell us about your idea, size, colours, text or anything else we should know."
          className={cn(inputCls(!!errors.message), "resize-y")}
          {...aria("message")}
        />
        <div className="flex items-start justify-between gap-3">
          <div>{err("message")}</div>
          <p className="mt-1.5 text-xs text-slate-body">{values.message.length}/800</p>
        </div>
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#1fa855] px-7 py-4 text-base font-semibold text-white shadow-[0_10px_26px_-10px_rgba(31,168,85,0.8)] transition hover:-translate-y-0.5 hover:bg-[#188a45] sm:w-auto"
      >
        <WhatsAppIcon className="h-5 w-5" /> Send Enquiry via WhatsApp
      </button>

      <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-body">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-700" />
        This opens WhatsApp with your message ready to send. Nothing is stored or submitted until you press Send in WhatsApp.
      </p>

      {sent && (
        <div role="status" className="flex items-start gap-3 rounded-lg border border-green-600/30 bg-green-50 p-4 text-sm leading-relaxed text-green-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
          <p>
            WhatsApp should now be open with your enquiry. Please press <strong>Send</strong> there to message us. If nothing opened,{" "}
            <a href={sent} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              tap here to open WhatsApp
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
