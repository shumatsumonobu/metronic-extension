/**
 * Numeric range validate option.
 */
export default interface IsInRangeOptions {
    /**
     * Minimum value of the range. Required.
     */
    min: string | number;
    /**
     * Maximum value of the range. Required.
     */
    max: string | number;
}
