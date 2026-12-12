import AuthForm from '../components/AuthForm';

export default function RegisterPage() {
  return <AuthForm title="Register" endpoint="/auth/register" minLength={8} />;
}
