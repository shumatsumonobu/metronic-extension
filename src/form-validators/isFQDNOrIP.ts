import isFQDNOrIP from '~/validators/isFQDNOrIP';
import isEmpty from '~/utils/isEmpty';
import IsFQDNOrIPOptions from '~/interfaces/IsFQDNOrIPOptions';

/**
 * Check for a fully qualified domain name (e.g. domain.com) or IP (version 4 or 6).
 */
export default () => ({
  validate: (input: FormValidation.core.ValidateInput<FormValidation.core.ValidateOptions & IsFQDNOrIPOptions, FormValidation.core.Localization>) => {
    // If input is empty, do not validate.
    if (isEmpty(input.value))
      return {valid: true};

    return {valid: isFQDNOrIP(input.value, input.options)};
  }
})