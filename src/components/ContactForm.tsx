import { useForm } from '@tanstack/react-form'
import { basicResponse } from '../utils/mockResponse'
import { Box, DropdownDownIcon, Field, Text, Textarea, TextInput } from '@adaptavant/eds-core'
import { useState } from 'react';

// Form component with TanStack React Form

// TypeScript interfaces
// Interface for step data (currently handled dynamically via stepJDOMap)

// State management for dynamic form expansion
interface OptionDataItem {
  features?: any;
  specifyRequired: boolean;
  isDeleted: boolean;
  timeBasedDI?: any;
  optionData: string;
  optionId: string;
  value?: any;
  optionDataId: string;
   form?: any; // TanStack form instance
  fieldPath?: string; // Dynamic field path for TanStack
}

interface Option {
  isDeleted: boolean;
  textLen: number;
  isCanadianState: boolean;
  stepId: string;
  optionTypeId: string;
  optionId: string;
  title?: string;
  specialCharacter: string;
  optionDataList?: OptionDataItem[];
}

interface FormFieldProps {
  fieldId: string;
  option: Option;
  onOptionSelect?: (optionId: string, optionDataId: string) => void;
  form?: any; // TanStack form instance
  fieldPath?: string; // Dynamic field path for TanStack
}

// Field info component for displaying validation errors

// Few ID's and it's use case
// stepId - Unique identifier
// fieldTitle - Display label
// optionList - Array containing field configuration
// optionTypeId - UUID that determines field type(TextInput, Dropdown, RadioButtons, etc.).
// OptionDataIDs: To identify the Child option within a field (like specific choices in Dropdown or RadioButtons);
// OptionDataList: To hold the list of child options under an option (Like Sub-options under a main option in Dropdowns or RadioButtons)


const OPTION_TYPE_ID = {
  "8934153e-ec7c-42ac-8687-2f6193c8ac6": "RadioButtons",
  "8af1ec6f-7618-4b35-90e4-93b765a4135d": "TextInput",
  "2f3873d5-044e-40fb-eb7b-00e09accbb89": "TimeField",
  "da7c8b2e-1234-4567-89ab-cdef12345678": "DateField",
  "a5fa6bb1-2706-4c68-b0b9-4e919db548ad": "AppointmentField",
  "21046f6c-2186-4f3b-8d33-9a92a4b70e3f": "DisplayOnly",
  "55f86ead-5823-4be0-b1af-7133eb2ce259": "Custom phone number",
}

export const Formfields = ({ fieldId, option, onOptionSelect, form, fieldPath }: FormFieldProps) => {
  const [selectedValue, setSelectedValue] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const maxLength = 10;
  
  // Create dynamic field name for TanStack form
  const dynamicFieldName = fieldPath || `field_${option.optionId}`;
  
  // Handle option selection for form expansion
  const handleOptionSelect = (optionDataId: string) => {
    setSelectedValue(optionDataId);
    if (onOptionSelect) {
      onOptionSelect(option.optionId, optionDataId);
    }
  };
  
  // Helper function to render selectable options for dropdown/radio
  const renderSelectableOptions = (optionDataList: OptionDataItem[] | undefined, form: any, fieldPath: string) => {
    if (!optionDataList || optionDataList.length === 0) return null;
    
    return form ? (
      <form.Field
        name={fieldPath}
        defaultValue=""
        children={(field: any) => {
          console.log('Field registered:', fieldPath, 'Value:', field.state.value);
          return (
            <div className="mt-2">
              {optionDataList.map((dataItem: OptionDataItem) => (
                <label key={dataItem.optionDataId} className="flex items-center space-x-2 mb-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name={field.name}
                    value={dataItem.optionDataId}
                    checked={field.state.value === dataItem.optionDataId}
                    onChange={(e) => {
                      field.handleChange(e.target.value);
                      handleOptionSelect(dataItem.optionDataId);
                    }}
                    className="text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-200 hover:text-white">
                    {dataItem.optionData}
                  </span>
                </label>
              ))}
            </div>
          );
        }}
      />
    ) : (
      // Fallback without TanStack form
      <div className="mt-2">
        {optionDataList.map((dataItem: OptionDataItem) => (
          <label key={dataItem.optionDataId} className="flex items-center space-x-2 mb-2 cursor-pointer">
            <input 
              type="radio" 
              name={`option-${option.optionId}`}
              value={dataItem.optionDataId}
              onChange={() => handleOptionSelect(dataItem.optionDataId)}
              className="text-blue-500 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-200 hover:text-white">
              {dataItem.optionData}
            </span>
          </label>
        ))}
      </div>
    );
  };

  // Helper functions for rendering form fields

  switch(fieldId){
    case "8af1ec6f-7618-4b35-90e4-93b765a4135d":
        return(
            <Box className='flex flex-col gap-2 w-[50%]'>
            <form.Field
              name={dynamicFieldName}
              defaultValue=""
              validators={{
                // onChange: ({ value }: {value: string}) => value && value.length > maxLength ? `Maximum ${maxLength} characters allowed` : undefined
                onBlur: ({ value }: {value: string}) => value && value.length < 0 ? `Maximum ${maxLength} characters allowed` : undefined
              }}
              children={(field: any) => {
                console.log('Field registered:', dynamicFieldName, 'Value:', field.state.value);
                return (
                <>
                  <Field label={option.title || 'Text Input'} size="standard" errorMessage={field.state.meta.errors && field.state.meta.errors.length > 0 ? field.state.meta.errors.join(', ') : undefined}>
                    <TextInput 
                      className="bg-gray-800 border border-gray-600" 
                      value={field.state.value || ''}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Enter text..."
                    />
                  </Field>
                  {field.state.meta.errors && (
                    <Text className="text-red-500 text-sm mt-1">
                      {field.state.meta.errors.join(', ')}
                    </Text>
                  )}
                </>
                );
              }}
            />
          </Box>
        );
     
     case '8934153e-ec7c-42ac-8687-2f6193c8ac6c':
        return(
            <Box className='flex flex-col gap-2'>
              <Box className='flex items-center'>
                <Text>Dropdown Field</Text>
                <Box className='flex items-center w-4 h-6 border border-gray-950'><DropdownDownIcon size='16'/></Box>
              </Box>
                            {option.optionDataList && option.optionDataList.length > 0 && (
                <>
                  {renderSelectableOptions(option.optionDataList, form, dynamicFieldName)}
                  <Box>
                    <Text className='text-xs text-gray-500'>
                  SubOptions: {option.optionDataList?.length || 0}
                </Text>
                </Box>
                </>
              )}
              
              {selectedValue && (
                <Text className='flex w-full p-4 text-sm text-gray-400'>
                  Selected: {option.optionDataList?.find(item => item.optionDataId === selectedValue)?.optionData}
                </Text>
              )}
            </Box>
        );
        case "0adeb4a5-8d2d-4110-8e55-c2c653cd9cde":
        return(
            <Box className='flex flex-col gap-2'>
              <Text className="text-sm font-medium text-gray-200 mb-2">Text Input Field</Text>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter text here"
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                           transition-all duration-200"
              />
              {inputValue.length > maxLength && (
                <Text className="text-xs text-red-500 mt-1">Max length exceeded</Text>
              )}
            </Box>
        );
        case '55f86ead-5823-4be0-b1af-7133eb2ce259':
            return(
                <Box id={option.optionId} className='flex flex-col gap-2 w-[50%]'>
                    <Field label="Phone Number" size="standard" className='flex flex-grow-0'>
         <TextInput value={inputValue} onChange={(e) => setInputValue(e.target.value)} className='flex flex-grow-0' />
                    </Field>
                </Box>
            )
     
     default:
        return(
            <Box>
              <Text>Unknown field type: {option.title || 'Untitled Field'}</Text>
            </Box>
        );
  }
}

// Recursive component for rendering nested fields
interface NestedFieldRendererProps {
  fields: any[];
  selectedOptions: {[optionId: string]: string};
  onOptionSelect: (optionId: string, optionDataId: string, clearNested?: boolean) => void;
  level?: number;
  stepJDOMap: any;
    form: any;
    fieldPathPrefix?: string;
}

const NestedFieldRenderer = ({ fields, selectedOptions, onOptionSelect, level = 0, stepJDOMap, form, fieldPathPrefix = '' }: NestedFieldRendererProps) => {  // Define static classes for different nesting levels to avoid dynamic Tailwind classes
  const levelStyles = {
    0: '',
    1: 'mt-4 ml-6 pl-4 border-l-2 border-blue-500',
    2: 'mt-4 ml-12 pl-4 border-l-2 border-blue-400', 
    3: 'mt-4 ml-18 pl-4 border-l-2 border-blue-300',
    default: 'mt-4 ml-24 pl-4 border-l-2 border-blue-200'
  };
  
  const indentClass = levelStyles[level as keyof typeof levelStyles] || levelStyles.default;
  
  return (
    <div className={indentClass}>
      {level > 0 && (
        <h4 className="text-sm font-medium text-blue-400 mb-3">
          Level {level + 1} Fields:
        </h4>
      )}
      
      {fields.map((field: any, fieldIndex: number) =>
        field.optionList?.map((option: any, optionIndex: number) => {
          const hasNestedFields = selectedOptions[option.optionId] && stepJDOMap[selectedOptions[option.optionId]];
          
          return (
            <div key={`${level}-${fieldIndex}-${optionIndex}-${option.optionId}`} className="mb-6">
              {field.instruction && (
                <Box className='text-body-12 text-secondary' dangerouslySetInnerHTML={{ __html: field.instruction }} />
              )}
              
              {/* Render the field component */}
              <Formfields 
                fieldId={option.optionTypeId} 
                option={option} 
                onOptionSelect={(optionId, optionDataId) => onOptionSelect(optionId, optionDataId, true)}
                form={form}
                fieldPath={`${fieldPathPrefix}level${level}_${option.optionId}`}
              />
              
              {/* Recursively render nested fields */}
              {hasNestedFields && (
                <NestedFieldRenderer
                  fields={stepJDOMap[selectedOptions[option.optionId]]}
                  selectedOptions={selectedOptions}
                  onOptionSelect={onOptionSelect}
                  level={level + 1}
                  stepJDOMap={stepJDOMap}
                  form={form}
                  fieldPathPrefix={`${fieldPathPrefix}level${level}_${option.optionId}_`}
                />
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default function ContactForm() {
    console.log('Rendering ContactForm component');
  const data = basicResponse;
  
  // Enhanced state management for unlimited nested form expansion
  const [selectedOptions, setSelectedOptions] = useState<{[optionId: string]: string}>({});
  const [formValues, setFormValues] = useState<{[path: string]: any}>({});
  
  // Function to handle option selection and clear nested selections
  const handleOptionSelection = (optionId: string, optionDataId: string, clearNested: boolean = false) => {
    setSelectedOptions(prev => {
      const newSelected = { ...prev };
      
      // Clear nested selections when parent changes
      if (clearNested) {
        // Find all options that depend on this selection and clear them
        // This is a simple approach - in a more complex scenario, you'd track the dependency tree
        Object.keys(newSelected).forEach(key => {
          if (key !== optionId && newSelected[key]) {
            // For now, we'll clear all dependent selections when parent changes
            // TODO: Implement proper dependency tracking
          }
        });
      }
      
      newSelected[optionId] = optionDataId;
      return newSelected;
    });
    
    // Track form values with hierarchical path
    setFormValues(prev => ({
      ...prev,
      [optionId]: {
        optionDataId,
        timestamp: new Date().toISOString(),
        level: Object.keys(selectedOptions).length
      }
    }));
  };
  
  const form = useForm({
    defaultValues: {
      // Add a hidden field to ensure form is always submittable
      _formInitialized: true
    } as Record<string, any>,
    onSubmit: async ({ value }) => {
      const combinedData = {
        formFields: value,
        selectedOptions: selectedOptions,
        // hierarchicalData: submissionData,
        timestamp: new Date().toISOString()
      };
      console.log('Combined Submission Data:', combinedData);     
      return combinedData;
    },
  })

  return (
    <div className="bg-gray-900">
      <h2 className="text-2xl font-bold text-center text-blue-400 mb-2">Contact Form</h2>
      <p className="text-center text-gray-400 mb-6">Built with TanStack React Form & Tailwind CSS</p>
      
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          
          // Debug form state before submission
          console.log('Form state:', form);
          console.log('Form can submit:', form.state.canSubmit);
          console.log('Form is valid:', form.state.isValid);
          console.log('Form errors:', form.state.errors);
          console.log('Form field values:', form.state.values);
          form.handleSubmit().then((result: any) => {
            console.log('Form submission completed:', result);
          }).catch((error: any) => {
            console.error('Form submission error:', error);
          });
        }}
      >
        {/* Render form using recursive nested component */}
        <NestedFieldRenderer
          fields={data[0].stepJDOMap.null}
          selectedOptions={selectedOptions}
          onOptionSelect={handleOptionSelection}
          level={0}
          stepJDOMap={data[0].stepJDOMap}
          form={form}
          fieldPathPrefix=""
        />
        
        {/* Debug info */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mb-4 p-3 bg-gray-800 rounded text-sm">
            <Text className="text-gray-300">Form Debug Info:</Text>
            <Text className="text-gray-400">Selected Options: {Object.keys(selectedOptions).length}</Text>
          </div>
        )}
        
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <button 
              type="submit" 
              disabled={false}
              onClick={() => {
                console.log('Button clicked!');
                console.log('Can submit:', canSubmit);
                console.log('Is submitting:', isSubmitting);
              }}
              className="w-full py-3 mt-4 bg-blue-900 hover:bg-blue-600 disabled:opacity-50 text-white rounded cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              {isSubmitting ? 'Submitting...' : `Submit Form (Can Submit: ${canSubmit})`}
            </button>
          )}
        />
      </form>
    </div>
  )
};




// {/* <div className="mb-6">
//           {/* First Name Field */}
//           <form.Field
//             name="firstName"
//             validators={{
//               onChange: ({ value }) =>
//                 !value ? 'First name is required' : undefined,
//               onChangeAsyncDebounceMs: 500,
//               onChangeAsync: async ({ value }) => {
//                 await new Promise((resolve) => setTimeout(resolve, 1000))
//                 return value.includes('error')
//                   ? 'First name cannot contain "error"'
//                   : undefined
//               },
//             }}
//             children={(field) => (
//               <>
//                 <label htmlFor={field.name} className="block text-sm font-semibold text-gray-200 mb-2">
//                   First Name:
//                 </label>
//                 <input
//                   id={field.name}
//                   name={field.name}
//                   value={field.state.value}
//                   onBlur={field.handleBlur}
//                   onChange={(e) => field.handleChange(e.target.value)}
//                   placeholder="Enter your first name"
//                   className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 
//                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
//                             transition-all duration-200"
//                 />
//                 <FieldInfo field={field} />
//               </>
//             )}
//           />
//         </div> */}



// Validations: 
// use onSubmitAsync for async validations. useful for server-side checks.