import React, { useMemo, useState } from "react";
import { useT } from "../i18n";

// Fields give either `placeholder` (text) or `placeholderKey` (an i18n key).
const defaultFields = [
  {
    name: "message",
    type: "textarea",
    placeholderKey: "feedback.message",
    rows: 3,
    className: "feedback-textarea",
  },
  {
    name: "name",
    type: "text",
    placeholderKey: "feedback.name",
  },
  {
    name: "email",
    type: "email",
    placeholderKey: "feedback.email",
  },
];

export default function FeedbackForm({
  title,
  buttonText,
  fields = defaultFields,
  onSubmit,
  className = "",
  initialValues = {},
}) {
  const initialState = useMemo(
    () =>
      fields.reduce((acc, field) => {
        acc[field.name] = initialValues[field.name] ?? "";
        return acc;
      }, {}),
    [fields, initialValues],
  );

  const [formData, setFormData] = useState(initialState);
  const t = useT();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <section className={`feedback-section ${className}`.trim()}>
      <div className="feedback-shell">
        <h2 className="feedback-title">{title ?? t("feedback.title")}</h2>

        <form className="feedback-form" onSubmit={handleSubmit}>
          {fields.map((field) => {
            const placeholder = field.placeholderKey
              ? t(field.placeholderKey)
              : field.placeholder;
            const commonProps = {
              key: field.name,
              name: field.name,
              value: formData[field.name] ?? "",
              onChange: handleChange,
              placeholder,
              className: `feedback-input ${field.className || ""}`.trim(),
            };

            if (field.type === "textarea") {
              return (
                <textarea
                  {...commonProps}
                  rows={field.rows || 3}
                  aria-label={placeholder}
                />
              );
            }

            return (
              <input
                {...commonProps}
                type={field.type || "text"}
                aria-label={placeholder}
              />
            );
          })}

          <div className="feedback-actions">
            <button type="submit" className="feedback-submit">
              {buttonText ?? t("feedback.submit")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
