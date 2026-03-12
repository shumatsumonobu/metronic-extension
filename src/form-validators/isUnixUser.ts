import isUnixUser from '~/validators/isUnixUser';
import isEmpty from '~/utils/isEmpty';

/**
 * Check if it is a unix user name.
 */
export default () => ({
  validate: (input: FormValidation.core.ValidateInput<FormValidation.core.ValidateOptions, FormValidation.core.Localization>) => {
    // If input is empty, do not validate.
    if (isEmpty(input.value))
      return {valid: true};

    return {valid: isUnixUser(input.value)};
  }
})