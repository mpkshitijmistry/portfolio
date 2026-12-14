export const services = [
  'Website development', 'Custom software development', 'E-commerce development',
  'Digital marketing', 'Data & business analytics', 'Workflow automation',
  'Website chatbot', 'WhatsApp chatbot', 'Something else', 'Not sure yet',
]
export const budgets = [
  "Let's discuss", 'Under ₹10,000', '₹10,000–₹25,000', '₹25,000–₹50,000',
  '₹50,000–₹1,00,000', '₹1,00,000+',
]
export const timelines = [
  'As soon as possible', 'Within a month', '1–3 months', 'More than 3 months', "I'm flexible",
]

export const limits = { name: 100, email: 254, company: 150, message: 3000 }
const emailPattern = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i

export function validateInquiry(input) {
  const errors = {}
  const data = { type: input.type }
  if (!['project', 'general'].includes(input.type)) errors.type = 'Select an inquiry type.'
  for (const [field, limit] of Object.entries(limits)) {
    const raw = input[field] === undefined ? '' : input[field]
    const value = typeof raw === 'string' ? raw.trim().replace(/\r\n?/g, '\n') : ''
    data[field] = value
    if (typeof raw !== 'string' || value.includes('\0') || (field !== 'message' && value.includes('\n'))) {
      errors[field] = 'Enter valid text.'
    } else if (value.length > limit) {
      errors[field] = `Use at most ${limit} characters.`
    } else if (!value && field !== 'company') {
      errors[field] = { name: 'Enter your name.', email: 'Enter your email address.', message: 'Enter a message.' }[field]
    } else if (field === 'email' && (!emailPattern.test(value) || value.indexOf('@') > 64)) {
      errors.email = 'Enter a valid email address, such as name@example.com.'
    }
  }
  if (input.type === 'project') {
    const { services: selected = [], budget = '', timeline = '' } = input
    if (!Array.isArray(selected) || selected.length > services.length ||
      selected.some(item => !services.includes(item)) || new Set(selected).size !== selected.length) {
      errors.services = 'Select available services.'
    }
    if (budget !== '' && !budgets.includes(budget)) errors.budget = 'Select an available budget.'
    if (timeline !== '' && !timelines.includes(timeline)) errors.timeline = 'Select an available timeline.'
    Object.assign(data, { services: selected, budget, timeline })
  }
  return { data, errors }
}
