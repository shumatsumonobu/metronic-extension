import isPhoneJP from '~/validators/isPhoneJP';
import isEmpty from '~/utils/isEmpty';

/**
 * Check if it is a Japanese phone number.
 */
export default () => ({
  validate: (input: FormValidation.core.ValidateInput<FormValidation.core.ValidateOptions, FormValidation.core.Localization>) => {
    // If input is empty, do not validate.
    if (isEmpty(input.value))
      return {valid: true};

    return {valid: isPhoneJP(input.value)};
  }
})