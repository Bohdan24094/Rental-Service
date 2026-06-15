using System.ComponentModel.DataAnnotations;

namespace ShutafimService.Application.Services.Validation.Extensions
{
    public static class ValidationResultExtensions
    {
        public static void AddEnumValidation<TEnum>(
            this List<ValidationResult> results,
            TEnum? value,
            string fieldName,
            bool required = true
        ) where TEnum : struct, Enum
        {
            if (!value.HasValue)
            {
                if (required)
                {
                    results.Add(new ValidationResult($"{fieldName} is required.", [fieldName]));
                }
                return;
            }
            else if (!Enum.IsDefined(typeof(TEnum), value.Value))
            {
                results.Add(new ValidationResult($"{fieldName} has an invalid value.", [fieldName]));
            }
        }

        public static void AddEnumListValidation<TEnum>(
            this List<ValidationResult> results,
            IEnumerable<TEnum>? values,
            string fieldName,
            bool required = true
        ) where TEnum : struct, Enum
        {
            if (values == null)
            {
                if (required)
                {
                    results.Add(new ValidationResult($"{fieldName} is required.", [fieldName]));
                }

                return;
            }

            foreach (var value in values)
            {
                if (!Enum.IsDefined(typeof(TEnum), value))
                {
                    results.Add(new ValidationResult($"{fieldName} contains an invalid value: {value}.", [fieldName]));
                }
            }
        }

    }
}
