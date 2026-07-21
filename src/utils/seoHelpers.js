// Generates JSON-LD structured data for Google Jobs (JobPosting schema)
export const generateJobPostingSchema = (job) => ({
  '@context': 'https://schema.org/',
  '@type': 'JobPosting',
  title: job.title,
  description: job.description,
  datePosted: job.postedDate,
  validThrough: job.deadline,
  employmentType: job.jobType.toUpperCase().replace('-', '_'),
  hiringOrganization: {
    '@type': 'Organization',
    name: job.company,
    sameAs: job.companyWebsite || undefined,
  },
  jobLocation: job.location.toLowerCase().includes('remote') ? undefined : {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: job.location,
      addressCountry: 'PK',
    },
  },
  jobLocationType: job.location.toLowerCase().includes('remote') ? 'TELECOMMUTE' : undefined,
  baseSalary: {
    '@type': 'MonetaryAmount',
    currency: job.currency,
    value: {
      '@type': 'QuantitativeValue',
      minValue: job.salaryMin,
      maxValue: job.salaryMax,
      unitText: 'MONTH',
    },
  },
  skills: job.skills.join(', '),
})

export const buildMetaDescription = (job) =>
  `${job.title} at ${job.company} — ${job.location}. ${job.jobType} role in ${job.category}. Apply now on RozgaarHub, Pakistan's freelance job board.`

export const buildPageTitle = (job) =>
  `${job.title} at ${job.company} | ${job.location} | RozgaarHub`
