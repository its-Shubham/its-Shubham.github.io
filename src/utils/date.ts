/**
 * Calculates the exact years and months since a start date.
 * Returns a formatted string like "3 Years 9 Months".
 */
export const getExperienceString = (startDateStr: string = "2022-10-01"): string => {
  const startDate = new Date(startDateStr);
  const currentDate = new Date();
  
  let years = currentDate.getFullYear() - startDate.getFullYear();
  let months = currentDate.getMonth() - startDate.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  const yearText = years === 1 ? "Year" : "Years";
  const monthText = months === 1 ? "Month" : "Months";
  
  if (years === 0) {
    return `${months} ${monthText}`;
  }
  if (months === 0) {
    return `${years} ${yearText}`;
  }
  
  return `${years} ${yearText} ${months} ${monthText}`;
};
