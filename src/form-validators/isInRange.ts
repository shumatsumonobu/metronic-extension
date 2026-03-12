import isInRange from '~/validators/isInRange';
import isEmpty from '~/utils/isEmpty';
import IsInRangeOptions from '~/interfaces/IsInRangeOptions';

/**
 * Check the range of numbers.
 */
export default () => ({
  validate: (input: FormValidation.core.ValidateInput<FormValidation.core.ValidateOptions & IsInRangeOptions, FormValidation.core.Localization>) => {
    // If input is empty, do not validate.
    if (isEmpty(input.value))
      return {valid: true};

    return {valid: isInRange(input.value, input.options!)};
  }
})