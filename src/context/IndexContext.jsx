import { AuthProvider } from './AuthContext.jsx';

export const IndexContext = ({ children }) => {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}