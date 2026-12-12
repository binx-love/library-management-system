import AuthForm from '../components/AuthForm';

export default function LoginPage() {
  return <AuthForm title="Log in" endpoint="/auth/login" />;
}
