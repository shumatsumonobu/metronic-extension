import IsInRangeOptions from '~/interfaces/IsInRangeOptions';
/**
 * Check the range of numbers.
 */
declare const _default: () => {
    validate: (input: FormValidation.core.ValidateInput<FormValidation.core.ValidateOptions & IsInRangeOptions, FormValidation.core.Localization>) => {
        valid: boolean;
    };
};
export default _default;
