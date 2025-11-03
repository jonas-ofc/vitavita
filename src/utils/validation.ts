export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPassword(password: string): boolean {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  return password.length >= 8 && 
         /[A-Z]/.test(password) && 
         /[a-z]/.test(password) && 
         /\d/.test(password)
}

export function validateGoalInput(title: string, category: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!title.trim()) {
    errors.push('Title is required')
  }
  
  if (title.length > 100) {
    errors.push('Title must be less than 100 characters')
  }
  
  const validCategories = ['Health', 'Career', 'Learning', 'Personal']
  if (!validCategories.includes(category)) {
    errors.push('Invalid category')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}