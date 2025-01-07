import React from 'react';
import { ProfileSection as ProfileSectionType } from '../../lib/profile/types';
import { FormField } from './FormField';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { MultiSelect } from '../ui/MultiSelect';
import { RangeSlider } from '../ui/RangeSlider';

interface ProfileSectionProps {
  section: ProfileSectionType;
  data: Record<string, any>;
  onChange: (updates: Record<string, any>) => void;
}

export function ProfileSection({ section, data, onChange }: ProfileSectionProps) {
  const renderField = (field: ProfileSectionType['fields'][0]) => {
    const value = data[field.name];

    let component;
    switch (field.type) {
      case 'text':
        component = (
          <Input
            placeholder={field.placeholder}
          />
        );
        break;
      case 'number':
        component = (
          <Input
            type="number"
            min={field.validation?.min}
            max={field.validation?.max}
          />
        );
        break;
      case 'select':
        component = (
          <Select
            options={field.options || []}
          />
        );
        break;
      case 'multiselect':
        component = (
          <MultiSelect
            options={field.options?.map(opt => opt.value) || []}
          />
        );
        break;
      case 'range':
        component = (
          <RangeSlider
            min={field.validation?.min || 0}
            max={field.validation?.max || 100}
            value={[value || field.validation?.min || 0]}
          />
        );
        break;
      default:
        return null;
    }

    return (
      <FormField
        key={field.name}
        label={field.label}
        name={field.name}
        value={value}
        onChange={(newValue) => onChange({ [field.name]: newValue })}
        required={field.validation?.required}
      >
        {component}
      </FormField>
    );
  };

  return (
    <div className="space-y-4">
      {section.fields.map(renderField)}
    </div>
  );
}