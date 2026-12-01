import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  srOnlyLabel?: string;
  icon?: React.ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  srOnlyLabel,
  icon,
  id,
  className = '',
  ...rest
}) => {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 w-full">
      {label && (
        <span className="font-label text-label-md text-light-on-surface">{label}</span>
      )}
      {srOnlyLabel && <span className="sr-only">{srOnlyLabel}</span>}
      <div className="relative flex items-center">
        {icon && (
          <span
            aria-hidden="true"
            className="text-light-outline absolute left-3.5 pointer-events-none inline-flex items-center"
          >
            {icon}
          </span>
        )}
        <input
          id={id}
          className={`w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest ${
            icon ? 'pl-10 pr-4' : 'px-4'
          } py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary ${className}`.trim()}
          {...rest}
        />
      </div>
    </label>
  );
};
