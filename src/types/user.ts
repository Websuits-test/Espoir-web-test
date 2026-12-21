export interface Address { id: string; label: string; name: string; phone: string; line1: string; city: string; state: string; pincode: string }
export interface User { id: string; name: string; email: string; mobile: string; demo?: boolean }
export interface AuthResult { user: User; token?: string }
