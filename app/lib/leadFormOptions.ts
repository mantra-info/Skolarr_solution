export const desiredCourseOptions = [
  "MBA",
  "MS",
  "MSc",
  "Other PG Courses"
] as const;

export const countryIntakeOptions = {
  "United Kingdom (UK)": ["March", "May", "July", "September", "November", "January"],
  "Ireland (IE)": ["September", "January"],
  "United States of America (USA)": [
    "May",
    "July",
    "Fall - August",
    "Fall - September",
    "October",
    "January"
  ],
  "Canada (CA)": ["May", "September", "January"],
  "United Arab Emirates (UAE)": ["January", "March", "February", "May", "September"],
  "Germany (DE)": ["January", "March", "May", "September", "October", "November"],
  "France (FR)": ["January", "March", "May", "September", "October"],
  "New Zealand (NZ)": ["April", "May", "July", "September", "October", "January"],
  "Netherlands (NL)": ["May", "September", "October", "January", "February"],
  "Finland (FI)": ["August", "September", "January"],
  "Singapore (SG)": ["May", "July", "September", "November", "January"],
  "Australia (AU)": ["July", "September", "November", "January"]
} as const;

export const preferredCountryOptions = [...Object.keys(countryIntakeOptions), "Others"];

export const domesticPreferredCityOptions = [
  "Bangalore",
  "Coimbatore",
  "Chennai",
  "Madurai",
  "Other Districts"
] as const;

export const getIntakeOptionsForCountry = (country: string): string[] => {
  return countryIntakeOptions[country as keyof typeof countryIntakeOptions]
    ? [...countryIntakeOptions[country as keyof typeof countryIntakeOptions]]
    : [];
};
